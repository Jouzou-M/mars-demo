import { GoogleGenAI } from '@google/genai';
import type {
  ClassificationResult,
  BlendProducts,
  ResolutionPath,
  AgentResponse,
} from '../../types';
import type {
  AIProvider,
  SessionContext,
  EcomAgentPayload,
  CourierAgentPayload,
  NegotiationPayload,
  NegotiationResponse,
  SynthesisPayload,
  ResolutionContext,
} from './provider';
import {
  CLASSIFIER_SYSTEM_PROMPT,
  buildEcomPrompt,
  buildCourierPrompt,
  buildEcomNegotiationPrompt,
  buildCourierNegotiationPrompt,
  buildSynthesisPrompt,
  buildResolutionPrompt,
} from './prompts';
import { PATHS } from '../../data';
import { formatCurrency } from '../../utils/formatCurrency';
import {
  getCustomerOrders,
  getProduct,
  checkInventory,
  getApplicablePolicies,
  calculateFraudIndicators,
  getDriver,
  getSLA,
  assessDeliveryRisk,
  DELIVERY_ZONES,
  ROUTE_PERFORMANCE,
} from '../../data/database';

// Models to try in order of preference (separate free-tier quotas)
const MODELS = [
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-2.5-flash-lite',
  'gemini-2.0-flash-lite',
];

const CALL_TIMEOUT_MS = 20_000;

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms);
    promise.then(
      (val) => { clearTimeout(timer); resolve(val); },
      (err) => { clearTimeout(timer); reject(err); },
    );
  });
}

export class GeminiProvider implements AIProvider {
  private client: GoogleGenAI;
  private activeModel: string = MODELS[0];
  private modelLocked = false;

  constructor(apiKey: string) {
    this.client = new GoogleGenAI({ apiKey });
  }

  private async callJSON<T>(systemPrompt: string, userMessage: string): Promise<T> {
    const text = await this.tryCall(systemPrompt, userMessage, true);
    return JSON.parse(text) as T;
  }

  private async callText(systemPrompt: string, userMessage: string): Promise<string> {
    return this.tryCall(systemPrompt, userMessage, false);
  }

  private async tryCall(systemPrompt: string, userMessage: string, json: boolean): Promise<string> {
    const modelsToTry = this.modelLocked ? [this.activeModel] : MODELS;
    let lastError: any;

    for (const model of modelsToTry) {
      try {
        const response = await withTimeout(
          this.client.models.generateContent({
            model,
            contents: userMessage,
            config: {
              systemInstruction: systemPrompt,
              ...(json ? { responseMimeType: 'application/json' } : {}),
            },
          }),
          CALL_TIMEOUT_MS,
          `Gemini ${model}`,
        );
        // Success - lock to this model for the rest of the session
        if (!this.modelLocked) {
          this.activeModel = model;
          this.modelLocked = true;
          console.log(`[MARS AI] Using model: ${model}`);
        }
        return response.text ?? (json ? '{}' : '');
      } catch (err: any) {
        lastError = err;
        const msg = err?.message ?? String(err);
        console.warn(`[MARS AI] ${model} failed: ${msg}`);
        // If it's a quota/rate error, try next model
        if (msg.includes('429') || msg.includes('quota') || msg.includes('RESOURCE_EXHAUSTED') || msg.includes('timed out')) {
          continue;
        }
        // For other errors (bad key, network), don't bother trying other models
        throw err;
      }
    }
    throw lastError ?? new Error('All Gemini models failed');
  }

  async classify(message: string, _context: SessionContext): Promise<ClassificationResult> {
    return this.callJSON<ClassificationResult>(
      CLASSIFIER_SYSTEM_PROMPT,
      `Customer message: "${message}"`,
    );
  }

  async runEcommerceAgent(payload: EcomAgentPayload): Promise<AgentResponse> {
    const customerData = JSON.stringify(payload.customer, null, 2);
    const orderData = JSON.stringify(payload.order, null, 2);

    const sku = payload.order.items[0]?.sku;
    const product = sku ? getProduct(sku) : null;
    const inventory = sku ? checkInventory(sku) : [];
    const inventoryData = product
      ? `Product: ${product.name} (${product.sku})\nStock: ${inventory.map(i => `${i.warehouse}: ${i.quantity_available} available`).join(', ')}\nReturn window: ${product.return_window_days} days\nWarranty: ${product.warranty_months} months`
      : 'No product data available';

    const fraudIndicators = calculateFraudIndicators(payload.customer);
    const fraudData = `Risk level: ${fraudIndicators.risk_level}\nFlags: ${fraudIndicators.flags.length > 0 ? fraudIndicators.flags.join('; ') : 'None'}`;

    const allPolicies = [
      ...getApplicablePolicies('Stolen'),
      ...getApplicablePolicies('Damaged'),
      ...getApplicablePolicies('Wrong Item'),
      ...getApplicablePolicies('Late'),
      ...getApplicablePolicies('Refunds'),
      ...getApplicablePolicies('Compensation'),
      ...getApplicablePolicies('Fraud'),
    ];
    const policyData = allPolicies.map(p => `[${p.id}] ${p.rule}`).join('\n');

    const priorOrders = getCustomerOrders(payload.customer.customer_id);
    const orderHistory = priorOrders.length > 1
      ? `\nOrder history: ${priorOrders.length} total orders`
      : '';

    const systemPrompt = buildEcomPrompt(
      customerData + orderHistory,
      orderData,
      inventoryData,
      policyData,
      fraudData,
    );

    return this.callJSON<AgentResponse>(
      systemPrompt,
      `Customer complaint: "${payload.customerMessage}"`,
    );
  }

  async runCourierAgent(payload: CourierAgentPayload): Promise<AgentResponse> {
    const trackingData = JSON.stringify(payload.tracking, null, 2);

    const driver = getDriver(payload.tracking.driver.driver_id);
    const driverData = driver
      ? `Driver: ${driver.name} (${driver.driver_id})\nExperience: ${driver.years_experience} years\nTotal deliveries: ${driver.total_deliveries}\nIncident rate: ${driver.incident_rate}%\nComplaints (90d): ${driver.complaints_last_90d}\nDamage reports: ${driver.damage_reports}\nCustomer rating: ${driver.customer_rating}/5\nStatus: ${driver.status}`
      : `Driver: ${payload.tracking.driver.driver_id}\nIncident rate: ${payload.tracking.driver.incident_rate}%`;

    const sla = getSLA(payload.order.shipping_method);
    const slaData = sla
      ? `Service: ${sla.service_level}\nMax transit: ${sla.max_transit_days} day(s)\nGuaranteed: ${sla.guaranteed}\nPenalty per breach: ${formatCurrency(sla.carrier_penalty_per_breach)}\nDescription: ${sla.description}`
      : 'No SLA data';

    const risk = assessDeliveryRisk(payload.tracking);
    const riskData = `Overall risk: ${risk.overall_risk}\nFactors: ${risk.factors.length > 0 ? risk.factors.join('; ') : 'None identified'}`;

    const zone = DELIVERY_ZONES.find(z =>
      payload.tracking.route_risk.area_classification === z.classification
    );
    const zoneData = zone
      ? `Zone: ${zone.area_name}\nClassification: ${zone.classification}\nTheft rate: ${zone.theft_frequency}/1000\nSignature required above: ${formatCurrency(zone.requires_signature_above)}\nSafe place allowed: ${zone.safe_place_allowed}\nNotes: ${zone.notes}`
      : `Area classification: ${payload.tracking.route_risk.area_classification}\nTheft frequency: ${payload.tracking.route_risk.theft_frequency}/1000`;

    const routePerf = ROUTE_PERFORMANCE.find(r =>
      r.route.includes(payload.order.warehouse_origin.split('-')[0])
    );
    const routeData = routePerf
      ? `Route: ${routePerf.route}\nDeliveries (30d): ${routePerf.total_deliveries_30d}\nOn-time: ${routePerf.on_time_pct}%\nDamage rate: ${routePerf.damage_pct}%\nTheft claims: ${routePerf.theft_claims_pct}%\nTop issue: ${routePerf.top_issue}`
      : 'No route performance data available';

    const systemPrompt = buildCourierPrompt(
      trackingData,
      driverData,
      zoneData,
      slaData,
      routeData,
      riskData,
    );

    return this.callJSON<AgentResponse>(
      systemPrompt,
      `Customer complaint: "${payload.customerMessage}"`,
    );
  }

  async negotiateEcom(payload: NegotiationPayload): Promise<NegotiationResponse> {
    const systemPrompt = buildEcomNegotiationPrompt(
      payload.ownFindings,
      payload.otherFindings,
      payload.customerMessage,
      payload.customer.name,
      payload.customer.tier,
      formatCurrency(payload.customer.lifetime_value),
    );

    const result = await this.callJSON<any>(
      systemPrompt,
      'Respond to the courier agent\'s findings and provide your updated assessment.',
    );

    return {
      response: result.response_to_courier || result.response || '',
      liability_view: result.liability_view || 'SHARED',
      claim_assessment: result.claim_assessment || 'PLAUSIBLE',
      proposed_action: result.proposed_action || '',
      commitment: result.financial_commitment || result.commitment || '',
    };
  }

  async negotiateCourier(payload: NegotiationPayload): Promise<NegotiationResponse> {
    const systemPrompt = buildCourierNegotiationPrompt(
      payload.ownFindings,
      payload.otherFindings,
      payload.customerMessage,
    );

    const result = await this.callJSON<any>(
      systemPrompt,
      'Respond to the e-commerce agent\'s findings and provide your updated assessment.',
    );

    return {
      response: result.response_to_ecom || result.response || '',
      liability_view: result.liability_view || 'SHARED',
      claim_assessment: result.claim_assessment || 'PLAUSIBLE',
      proposed_action: result.proposed_action || '',
      commitment: result.logistics_commitment || result.commitment || '',
    };
  }

  async synthesize(payload: SynthesisPayload): Promise<BlendProducts> {
    const systemPrompt = buildSynthesisPrompt(
      payload.ecomFindings,
      payload.ecomNegotiation,
      payload.courierFindings,
      payload.courierNegotiation,
      payload.customerMessage,
    );

    return this.callJSON<BlendProducts>(
      systemPrompt,
      'Synthesize both agents\' findings and negotiation into a unified assessment.',
    );
  }

  async generateResolution(path: ResolutionPath, context: ResolutionContext): Promise<string> {
    const pathConfig = PATHS[path];
    const orderItems = context.order.items.map(i => `${i.name} (${formatCurrency(i.unit_price)})`).join(', ');
    const blendSummary = `Validity: ${context.blendProducts.claim_validity}, Liability: ${context.blendProducts.liability}, Evidence consistency: ${context.blendProducts.evidence_consistency_score}, Scenario: ${context.blendProducts.scenario_classification}`;

    const systemPrompt = buildResolutionPrompt(
      path,
      pathConfig.name,
      context.customer.name.split(' ')[0],
      orderItems,
      blendSummary,
      context.ecomCommitment || 'Standard resolution per policy',
      context.courierCommitment || 'Standard logistics support',
    );

    return this.callText(
      systemPrompt,
      'Generate the customer-facing resolution message.',
    );
  }
}
