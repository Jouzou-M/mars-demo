import type { AgentStep } from '../../types';

export const PRIYA_SCRIPT: AgentStep[] = [
  // Phase 1 - Breaking
  { phase: 1, agent: 'system', type: 'thinking', content: 'Classifying message...', delay_ms: 500 },
  { phase: 1, agent: 'system', type: 'decision', content: 'COMPLAINT detected - Topic: DELIVERY (late delivery / SLA breach) - Multi-agent activation required', delay_ms: 1000 },

  // Phase 2 - Retrieval
  { phase: 2, agent: 'ecommerce', type: 'retrieval', content: 'Pulling order, customer, and financial data from TechMart database...', delay_ms: 800,
    data: {
      'Order Value': '\u00a31,349.97',
      'Items': 'UltraBook Pro 15" Laptop + 2x Phone Cases',
      'Customer Tier': 'Platinum',
      'Account Age': '36 months (3 years)',
      'Lifetime Value': '\u00a38,750',
      'Purchase Frequency': '3.1 orders/month',
      'Prior Claims': '1 (late delivery, June 2024 - approved)',
      'Fraud Score': '3/100 (Very Low)',
      'Shipping Paid': 'Next-day (\u00a312.99)',
      'Auto-Refund Threshold': '\u00a3500 (order exceeds - needs escalation)',
    }},
  { phase: 2, agent: 'courier', type: 'retrieval', content: 'Pulling tracking, SLA, and weather data from SwiftShip database...', delay_ms: 800,
    data: {
      'Delivery Status': 'Delivered (Feb 12 - 1 day late)',
      'Promised Date': 'Feb 11 (next-day)',
      'Actual Delivery': 'Feb 12 at 11:45',
      'SLA Breached': 'YES - 1 day late',
      'Delay Cause': 'Weather: heavy snowfall, regional roads blocked',
      'Signature': 'P. Sharma (recipient)',
      'Package Condition': 'No flags - intact',
      'Driver': 'DRV-310 (Fatima Hassan) - 0.2% incident rate, 4.9 rating',
      'Exceptions': '1 (weather_delay at Regional Hub)',
      'Force Majeure': 'Applicable - Met Office amber warning active',
    }},

  // Phase 2 - Exchange
  { phase: 2, agent: 'ecommerce', type: 'exchange', content: 'Sharing with SwiftShip: This is a \u00a31,349.97 multi-item order from our highest-tier Platinum customer (3 years, \u00a38,750 LTV, 3.1 orders/month). She paid for next-day delivery and this is her second late delivery complaint. Fraud score is 3/100 - extremely trustworthy. The order exceeds our auto-refund threshold, but given customer value, we have senior authorisation protocols for Platinum accounts.', delay_ms: 1500 },
  { phase: 2, agent: 'courier', type: 'exchange', content: 'Sharing with TechMart: Delivery was confirmed 1 day late due to severe weather (Met Office amber warning for snow). Package was held at Regional Hub for 20 hours while roads were cleared. Our driver Fatima Hassan has a near-perfect record (0.2% incidents, 4.9 rating). Package was delivered intact with signature. This is a force majeure event, but the SLA was technically breached. Next-day SLA penalty is \u00a325 per our carrier agreement, plus \u00a310/day late compensation to customer.', delay_ms: 1500 },

  // Phase 2 - Synthesis
  { phase: 2, agent: 'system', type: 'synthesis', content: 'Cross-domain synthesis complete', delay_ms: 1200,
    data: {
      claim_validity: 'CONFIRMED',
      liability: 'SHARED',
      evidence_consistency_score: 0.92,
      scenario_classification: 'LATE',
      reasoning: 'SLA breach confirmed (1 day late). Weather was the root cause (force majeure), which partially mitigates carrier liability. However, the customer paid premium for next-day and has a prior late-delivery complaint. Extremely high-value Platinum customer with impeccable history.',
    }},

  // Phase 3 - Path Selection
  { phase: 3, agent: 'system', type: 'decision', content: 'Resolution path: HIGH legitimacy + HIGH relationship value -> PATH A: FULL FLEX', delay_ms: 1000,
    data: { path: 'A', 'Claim Legitimacy': 'HIGH', 'Relationship Value': 'HIGH' }},

  // Phase 3 - Calibration
  { phase: 3, agent: 'ecommerce', type: 'decision', content: 'Recommending: Full shipping refund (\u00a312.99) + \u00a350 store credit (goodwill for Platinum customer experiencing repeat issue). Priority flag added to all future orders from this customer. Proactive: offer complimentary upgrade to priority handling on next 3 orders.', delay_ms: 1200 },
  { phase: 3, agent: 'courier', type: 'decision', content: 'Recommending: SLA penalty applied (\u00a325 carrier credit to TechMart). Customer address flagged for priority routing on next-day orders. Weather resilience note: this customer\'s region now has backup routing via southern corridor to avoid Regional Hub bottleneck.', delay_ms: 1200 },

  // Phase 3 - Consensus
  { phase: 3, agent: 'ecommerce', type: 'consensus', content: 'Financial authorised (Platinum account protocol) - \u00a312.99 refund + \u00a350 credit applied - Priority flag set', delay_ms: 800 },
  { phase: 3, agent: 'courier', type: 'consensus', content: 'Logistics confirmed - SLA penalty processed - Priority routing enabled - Backup route configured', delay_ms: 800 },
  { phase: 3, agent: 'system', type: 'consensus', content: 'COMMITMENT TOKEN: RES-81003-A', delay_ms: 600 },

  // Phase 4 - Resolution
  { phase: 4, agent: 'system', type: 'resolution', content: "Priya, I sincerely apologise for the late delivery of your laptop. I completely understand how frustrating this must have been, especially when you needed it for a critical presentation.\n\nHere's what we've done:\n\u2022 Full next-day shipping refund of \u00a312.99 has been processed back to your Amex\n\u2022 \u00a350 store credit has been added to your account as a goodwill gesture\n\u2022 Your future orders have been flagged for priority handling\n\u2022 Your next 3 orders will receive a complimentary express routing upgrade\n\u2022 A backup delivery route has been set up for your area to prevent weather-related delays going forward\n\nThe delay was caused by severe snowfall that disrupted regional transport, but that doesn't change the fact that you paid for next-day and we didn't deliver on that promise. I'm sorry, and we want to make sure this doesn't happen again.\n\nIs there anything else I can help with?", delay_ms: 0 },
];
