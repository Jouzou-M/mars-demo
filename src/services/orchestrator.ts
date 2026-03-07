import { SCENARIOS } from '../data';
import { useSessionStore } from '../store/sessionStore';
import { useChatStore } from '../store/chatStore';
import { useAgentStore } from '../store/agentStore';
import { playDemoScript } from './demo-player';
import { classifyMessage } from './classifier';
import { calculateLegitimacy, calculateRelationshipValue, selectPath } from './resolution-engine';
import { PATHS } from '../data';
import { delay } from '../utils/delay';
import type { AIProvider } from './ai/provider';


let currentAbortController: AbortController | null = null;

export function abortOrchestrator() {
  if (currentAbortController) {
    currentAbortController.abort();
    currentAbortController = null;
  }
}

export async function runOrchestrator(
  scenarioId: string,
  message: string,
  aiProvider?: AIProvider | null,
) {
  // Abort any running session
  abortOrchestrator();
  const ac = new AbortController();
  currentAbortController = ac;
  const signal = ac.signal;

  const session = useSessionStore.getState();
  const scenario = SCENARIOS[scenarioId];
  if (!scenario) return;

  // Reset stores
  useChatStore.getState().clearMessages();
  useAgentStore.getState().clearAll();
  session.reset();
  session.selectScenario(scenarioId);
  session.startProcessing(message);

  try {
    // Phase 0: Entry
    session.setPhase(0);
    useChatStore.getState().addMessage('customer', message);
    await delay(500, signal);

    if (session.mode === 'demo') {
      // Demo mode: play scripted sequence
      await playDemoScript(scenario.script, signal);
    } else if (session.mode === 'live' && aiProvider) {
      // Live AI mode with real agent communication
      await runLiveMode(scenarioId, message, aiProvider, signal);
    } else {
      // Live mode without API key -- fall back to demo
      await playDemoScript(scenario.script, signal);
    }

    if (!signal.aborted) {
      useSessionStore.getState().finishProcessing();
    }
  } catch (err: any) {
    if (err?.name === 'AbortError') return;
    console.error('Orchestrator error:', err);
    useSessionStore.getState().finishProcessing();
    useChatStore.getState().addMessage('system', "I'm sorry, we ran into an issue while reviewing your case. Please try sending your message again, or contact our support team directly for immediate assistance.");
  }
}

async function runLiveMode(
  scenarioId: string,
  message: string,
  ai: AIProvider,
  signal: AbortSignal,
) {
  const scenario = SCENARIOS[scenarioId];
  // Use getState as function references so each call gets fresh Zustand state
  const session = useSessionStore.getState;
  const chat = useChatStore.getState;
  const agent = useAgentStore.getState;

  const context = {
    customer: scenario.profile,
    order: scenario.order,
    tracking: scenario.tracking,
    customerMessage: message,
  };

  // ═══════════════════════════════════════════
  // PHASE 1: BREAKING -- Classify the message
  // ═══════════════════════════════════════════
  session().setPhase(1);
  agent().setAgentStatus('ecommerce', 'thinking');
  agent().setAgentStatus('courier', 'thinking');
  agent().addAgentMessage({ phase: 1, agent: 'system', type: 'thinking', content: 'Analysing customer message with AI classifier...', delay_ms: 0 });

  let classification;
  let aiFailed = false;
  try {
    classification = await ai.classify(message, context);
  } catch (err: any) {
    const msg = err?.message ?? String(err);
    console.warn('AI classification failed, using keyword fallback:', msg);
    aiFailed = true;
    classification = classifyMessage(message);
    // If all models are exhausted, tell the user and fall back to demo
    if (msg.includes('All Gemini models failed') || msg.includes('quota') || msg.includes('429')) {
      agent().addAgentMessage({ phase: 1, agent: 'system', type: 'thinking', content: 'AI quota exceeded - falling back to demo script with keyword classification...', delay_ms: 0 });
    }
  }
  if (signal.aborted) return;

  agent().setClassification(classification);
  agent().addAgentMessage({
    phase: 1, agent: 'system', type: 'decision',
    content: `${classification.intent_type} detected \u00b7 Topic: ${classification.problem_topic} \u00b7 Confidence: ${(classification.confidence_score * 100).toFixed(0)}% \u00b7 Multi-agent: ${classification.requires_multi_agent ? 'YES' : 'No'}`,
    delay_ms: 0,
  });
  await delay(800, signal);

  if (!classification.requires_multi_agent) {
    chat().addMessage('system', "Thanks for getting in touch. I've looked into this for you and I can handle it directly. Let me pull up your details and get this sorted. A member of our team will follow up shortly with a resolution.");
    return;
  }

  // If AI already failed at classification, skip straight to demo script
  if (aiFailed) {
    agent().addAgentMessage({ phase: 1, agent: 'system', type: 'thinking', content: 'Switching to demo mode for full agent playback...', delay_ms: 0 });
    await delay(500, signal);
    await playDemoScript(scenario.script, signal);
    return;
  }

  // ═══════════════════════════════════════════
  // PHASE 2: BLENDING -- Independent retrieval
  // ═══════════════════════════════════════════
  session().setPhase(2);
  agent().setAgentStatus('ecommerce', 'retrieving');
  agent().setAgentStatus('courier', 'retrieving');
  agent().addAgentMessage({ phase: 2, agent: 'ecommerce', type: 'thinking', content: 'Querying TechMart database: customer records, order history, inventory, policies, fraud analysis...', delay_ms: 0 });
  agent().addAgentMessage({ phase: 2, agent: 'courier', type: 'thinking', content: 'Querying SwiftShip database: tracking records, driver data, delivery zones, SLA agreements, route performance...', delay_ms: 0 });
  await delay(500, signal);

  // Run both agents in parallel -- each queries their company's database via AI
  let ecomResponse, courierResponse;
  try {
    [ecomResponse, courierResponse] = await Promise.all([
      ai.runEcommerceAgent({ customer: context.customer, order: context.order, customerMessage: message }),
      ai.runCourierAgent({ tracking: context.tracking, customerMessage: message, order: context.order }),
    ]);
  } catch (err) {
    console.error('AI agent calls failed:', err);
    chat().addMessage('system', "Thank you for your patience. I'm looking into this now...");
    await playDemoScript(scenario.script, signal);
    return;
  }
  if (signal.aborted) return;

  // Display retrieval data
  agent().setRetrievalData('ecommerce', ecomResponse.retrieval);
  agent().addAgentMessage({ phase: 2, agent: 'ecommerce', type: 'retrieval', content: 'TechMart data retrieval complete.', data: ecomResponse.retrieval, delay_ms: 0 });
  agent().setRetrievalData('courier', courierResponse.retrieval);
  agent().addAgentMessage({ phase: 2, agent: 'courier', type: 'retrieval', content: 'SwiftShip data retrieval complete.', data: courierResponse.retrieval, delay_ms: 0 });
  await delay(800, signal);

  // ═══════════════════════════════════════════
  // PHASE 2: BLENDING -- Agent-to-agent exchange
  // ═══════════════════════════════════════════
  agent().setAgentStatus('ecommerce', 'exchanging');
  agent().setAgentStatus('courier', 'exchanging');

  // Show initial findings exchange
  agent().addAgentMessage({ phase: 2, agent: 'ecommerce', type: 'exchange', content: ecomResponse.findings, delay_ms: 0 });
  await delay(600, signal);
  agent().addAgentMessage({ phase: 2, agent: 'courier', type: 'exchange', content: courierResponse.findings, delay_ms: 0 });
  await delay(800, signal);

  // ═══════════════════════════════════════════
  // PHASE 2: BLENDING -- Agent negotiation round
  // Each agent sees the other's findings and responds
  // ═══════════════════════════════════════════
  let ecomNegotiation, courierNegotiation;
  try {
    [ecomNegotiation, courierNegotiation] = await Promise.all([
      ai.negotiateEcom({
        ownFindings: ecomResponse.findings,
        otherFindings: courierResponse.findings,
        customerMessage: message,
        customer: context.customer,
      }),
      ai.negotiateCourier({
        ownFindings: courierResponse.findings,
        otherFindings: ecomResponse.findings,
        customerMessage: message,
        customer: context.customer,
      }),
    ]);
  } catch (err) {
    console.warn('Negotiation failed, using initial findings only:', err);
    ecomNegotiation = {
      response: `Based on courier data, I maintain my initial assessment. ${ecomResponse.recommendation}`,
      liability_view: 'SHARED',
      claim_assessment: 'PLAUSIBLE',
      proposed_action: ecomResponse.recommendation,
      commitment: 'Standard resolution per policy',
    };
    courierNegotiation = {
      response: `Based on e-commerce data, I maintain my initial assessment. ${courierResponse.recommendation}`,
      liability_view: 'SHARED',
      claim_assessment: 'PLAUSIBLE',
      proposed_action: courierResponse.recommendation,
      commitment: 'Standard logistics support',
    };
  }
  if (signal.aborted) return;

  // Display negotiation messages
  agent().addAgentMessage({
    phase: 2, agent: 'ecommerce', type: 'exchange',
    content: `[Response to SwiftShip] ${ecomNegotiation.response}`,
    delay_ms: 0,
  });
  await delay(600, signal);
  agent().addAgentMessage({
    phase: 2, agent: 'courier', type: 'exchange',
    content: `[Response to TechMart] ${courierNegotiation.response}`,
    delay_ms: 0,
  });
  await delay(800, signal);

  // ═══════════════════════════════════════════
  // PHASE 2: BLENDING -- Cross-domain synthesis
  // ═══════════════════════════════════════════
  let blendProducts;
  try {
    blendProducts = await ai.synthesize({
      ecomFindings: ecomResponse.findings,
      ecomNegotiation: ecomNegotiation.response,
      courierFindings: courierResponse.findings,
      courierNegotiation: courierNegotiation.response,
      customerMessage: message,
    });
  } catch (err) {
    console.warn('Synthesis failed, using fallback:', err);
    blendProducts = {
      claim_validity: 'PLAUSIBLE' as const,
      liability: 'SHARED' as const,
      evidence_consistency_score: 0.7,
      urgency_weighting: 0.5,
      scenario_classification: 'STOLEN_PACKAGE' as const,
      reasoning: 'AI synthesis unavailable. Using default assessment based on available data.',
    };
  }
  if (signal.aborted) return;

  agent().setSynthesisData(blendProducts);
  agent().addAgentMessage({
    phase: 2, agent: 'system', type: 'synthesis',
    content: 'Cross-domain synthesis complete',
    data: blendProducts as any,
    delay_ms: 0,
  });
  await delay(1000, signal);

  // ═══════════════════════════════════════════
  // PHASE 3: BENDING -- Path selection
  // ═══════════════════════════════════════════
  session().setPhase(3);
  agent().setAgentStatus('ecommerce', 'deciding');
  agent().setAgentStatus('courier', 'deciding');

  const legitimacy = calculateLegitimacy(blendProducts);
  const relationship = calculateRelationshipValue(context.customer);
  const path = selectPath(legitimacy, relationship);

  agent().setDecision(path, legitimacy, relationship);
  agent().addAgentMessage({
    phase: 3, agent: 'system', type: 'decision',
    content: `Resolution path: ${legitimacy} legitimacy + ${relationship} relationship value \u2192 PATH ${path}: ${PATHS[path].name}`,
    data: { path, 'Claim Legitimacy': legitimacy, 'Relationship Value': relationship },
    delay_ms: 0,
  });
  await delay(800, signal);

  // Show each agent's commitment
  agent().addAgentMessage({
    phase: 3, agent: 'ecommerce', type: 'decision',
    content: `TechMart commitment: ${ecomNegotiation.proposed_action}. Financial: ${ecomNegotiation.commitment}`,
    delay_ms: 0,
  });
  await delay(500, signal);
  agent().addAgentMessage({
    phase: 3, agent: 'courier', type: 'decision',
    content: `SwiftShip commitment: ${courierNegotiation.proposed_action}. Logistics: ${courierNegotiation.commitment}`,
    delay_ms: 0,
  });
  await delay(800, signal);

  // ═══════════════════════════════════════════
  // PHASE 3: BENDING -- Generate resolution
  // ═══════════════════════════════════════════
  let resolutionText;
  try {
    resolutionText = await ai.generateResolution(path, {
      ...context,
      blendProducts,
      legitimacy,
      relationship,
      ecomCommitment: `${ecomNegotiation.proposed_action}. ${ecomNegotiation.commitment}`,
      courierCommitment: `${courierNegotiation.proposed_action}. ${courierNegotiation.commitment}`,
    });
  } catch (err) {
    console.warn('Resolution generation failed:', err);
    resolutionText = `Thank you for your patience, ${context.customer.name.split(' ')[0]}. We've thoroughly reviewed your case and our team is now processing the next steps. You'll receive an email shortly with the full details of your resolution, including any actions we're taking and what to expect next. If you have any questions in the meantime, please don't hesitate to reach out.`;
  }
  if (signal.aborted) return;

  const token = `RES-${context.order.order_id.split('-')[1]}-${path}`;
  agent().setResolution(resolutionText, token);

  // Consensus
  agent().addAgentMessage({ phase: 3, agent: 'ecommerce', type: 'consensus', content: `TechMart confirms: ${ecomNegotiation.commitment}`, delay_ms: 0 });
  agent().addAgentMessage({ phase: 3, agent: 'courier', type: 'consensus', content: `SwiftShip confirms: ${courierNegotiation.commitment}`, delay_ms: 0 });
  agent().addAgentMessage({ phase: 3, agent: 'system', type: 'consensus', content: `COMMITMENT TOKEN: ${token}`, delay_ms: 0 });
  await delay(800, signal);

  // ═══════════════════════════════════════════
  // PHASE 4: EXECUTION -- Deliver to customer
  // ═══════════════════════════════════════════
  session().setPhase(4);
  chat().setTyping(true);
  await delay(1500, signal);
  chat().setTyping(false);
  chat().addMessage('system', resolutionText);

  agent().setAgentStatus('ecommerce', 'complete');
  agent().setAgentStatus('courier', 'complete');
}
