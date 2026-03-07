import type {
  BlendProducts,
  CustomerProfile,
  Order,
  ClaimLegitimacy,
  RelationshipValue,
  ResolutionPath,
} from '../types';
import { formatCurrency } from '../utils/formatCurrency';

export function calculateLegitimacy(blend: BlendProducts): ClaimLegitimacy {
  if (blend.evidence_consistency_score > 0.6 && blend.claim_validity !== 'SUSPICIOUS') {
    return 'HIGH';
  }
  return 'LOW';
}

export function calculateRelationshipValue(customer: CustomerProfile): RelationshipValue {
  if (customer.tier === 'Gold' || customer.tier === 'Platinum') return 'HIGH';
  if (customer.lifetime_value > 500 && customer.fraud_risk_score < 30) return 'HIGH';
  return 'LOW';
}

export function selectPath(legitimacy: ClaimLegitimacy, value: RelationshipValue): ResolutionPath {
  if (legitimacy === 'HIGH' && value === 'HIGH') return 'A';
  if (legitimacy === 'LOW' && value === 'HIGH') return 'B';
  if (legitimacy === 'HIGH' && value === 'LOW') return 'C';
  return 'D';
}

export function composeFallbackResolution(
  path: ResolutionPath,
  customer: CustomerProfile,
  order: Order,
  blend: BlendProducts,
  ecomCommitment: string,
  courierCommitment: string,
): string {
  const firstName = customer.name.split(' ')[0];
  const productName = order.items[0]?.name ?? 'your order';
  const orderValue = formatCurrency(order.total_value);
  const scenario = blend.scenario_classification;

  switch (path) {
    case 'A':
      return composePathA(firstName, productName, orderValue, scenario, ecomCommitment, courierCommitment);
    case 'B':
      return composePathB(firstName, productName, orderValue, scenario, ecomCommitment, courierCommitment);
    case 'C':
      return composePathC(firstName, productName, orderValue, scenario, ecomCommitment, courierCommitment);
    case 'D':
      return composePathD(firstName, productName, orderValue, scenario);
  }
}

function composePathA(
  name: string, product: string, value: string,
  scenario: string, ecom: string, courier: string,
): string {
  const actions = buildActionList(scenario, product, value, ecom, courier, 'generous');

  return `I'm really sorry about this, ${name}. I've thoroughly looked into your case and I want to get this sorted for you right away.\n\nHere's what I've arranged:\n${actions}\n\nIs there anything else I can help you with?`;
}

function composePathB(
  name: string, product: string, value: string,
  scenario: string, ecom: string, courier: string,
): string {
  const actions = buildActionList(scenario, product, value, ecom, courier, 'supportive');

  return `Hi ${name}, I'm sorry about what happened with your ${product}. I've looked into this and I want to make it right.\n\nHere's what we're doing:\n${actions}\n\nIs there anything else I can help with?`;
}

function composePathC(
  name: string, product: string, value: string,
  scenario: string, ecom: string, courier: string,
): string {
  const actions = buildActionList(scenario, product, value, ecom, courier, 'standard');

  return `Hi ${name}, thank you for letting us know about this. I've reviewed your case and here's what we've arranged:\n\n${actions}\n\nYou'll receive a confirmation with the details shortly.`;
}

function composePathD(
  name: string, product: string, _value: string,
  scenario: string,
): string {
  if (scenario === 'STOLEN_PACKAGE' || scenario === 'SUSPECTED_FRAUD') {
    return `Thank you for contacting us, ${name}. I've looked into your delivery and our records show the package was delivered to your address.\n\nTo proceed with your claim, we'll need:\n\u2022 A police report filed for the missing package (this can be done online and usually takes a few minutes)\n\u2022 Once we receive your police report reference number, your refund will be reviewed within 2-3 business days\n\nFor your security, we've also updated your delivery preferences to require verification for all future deliveries.\n\nPlease reply with your police report reference number once it's available, and we'll get this moving for you.`;
  }
  return `Thank you for reaching out, ${name}. I've reviewed your case regarding your ${product}.\n\nTo proceed, we need a bit more information from you:\n\u2022 Please provide photos of the issue so we can assess the next steps\n\u2022 Once received, our team will review and get back to you within 2-3 business days\n\nWe want to make sure we resolve this properly for you. Please reply with the requested details and we'll take it from there.`;
}

function buildActionList(
  scenario: string, product: string, value: string,
  ecom: string, courier: string, tone: 'generous' | 'supportive' | 'standard',
): string {
  const lines: string[] = [];

  if (scenario === 'STOLEN_PACKAGE') {
    lines.push(`\u2022 A replacement ${product} is being dispatched now`);
    lines.push(`\u2022 It will be delivered with signature required so this doesn't happen again`);
    if (tone === 'generous') {
      lines.push(`\u2022 I've added a \u00a315 credit to your account for the inconvenience`);
    }
    lines.push(`\u2022 All future deliveries to your address will require a signature`);
  } else if (scenario === 'DAMAGED') {
    lines.push(`\u2022 A replacement ${product} is being sent out with enhanced protective packaging`);
    lines.push(`\u2022 You don't need to return the damaged item \u2014 please dispose of any broken pieces safely`);
    if (tone === 'generous') {
      lines.push(`\u2022 I've added a \u00a315 credit to your account for the trouble`);
    } else if (tone === 'supportive') {
      lines.push(`\u2022 I've added a \u00a310 credit to your account as a goodwill gesture`);
    }
  } else if (scenario === 'WRONG_ITEM') {
    lines.push(`\u2022 The correct ${product} is being dispatched today via express delivery`);
    lines.push(`\u2022 A return label has been sent for the wrong item \u2014 you can drop it off at any local collection point, or we can collect it when we deliver the correct one`);
    if (tone === 'generous') {
      lines.push(`\u2022 Full shipping refund of ${value} is being processed`);
    }
  } else if (scenario === 'LATE') {
    lines.push(`\u2022 Full shipping cost refund is being processed back to your payment method`);
    if (tone === 'generous') {
      lines.push(`\u2022 A \u00a350 store credit has been added to your account`);
      lines.push(`\u2022 Your future orders have been flagged for priority handling`);
    } else if (tone === 'supportive') {
      lines.push(`\u2022 A \u00a320 store credit has been added to your account`);
    }
  } else {
    // Generic fallback for other scenarios
    if (ecom && ecom.length > 10) {
      lines.push(`\u2022 ${ecom}`);
    }
    if (courier && courier.length > 10) {
      lines.push(`\u2022 ${courier}`);
    }
    if (lines.length === 0) {
      lines.push(`\u2022 Your case has been reviewed and the appropriate actions are being taken`);
      lines.push(`\u2022 A full resolution has been processed for your ${product} (${value})`);
    }
  }

  return lines.join('\n');
}
