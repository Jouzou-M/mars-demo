import type { AgentStep } from '../../types';

export const ELENA_SCRIPT: AgentStep[] = [
  // Phase 1 - Breaking
  { phase: 1, agent: 'system', type: 'thinking', content: 'Classifying message...', delay_ms: 500 },
  { phase: 1, agent: 'system', type: 'decision', content: 'COMPLAINT detected - Topic: PRODUCT (wrong item) - Multi-agent activation required (fulfilment/logistics crossover)', delay_ms: 1000 },

  // Phase 2 - Retrieval
  { phase: 2, agent: 'ecommerce', type: 'retrieval', content: 'Pulling order, customer, and inventory data from TechMart database...', delay_ms: 800,
    data: {
      'Order Value': '\u00a3189.99',
      'Item Ordered': 'Silk Evening Dress (M) - SKU: DRESS-SLK-M',
      'Customer Tier': 'Standard',
      'Account Age': '4 months',
      'Lifetime Value': '\u00a3320',
      'Prior Claims': '0',
      'Fraud Score': '15/100 (Low)',
      'Warehouse': 'Manchester-M1',
      'Replacement Stock': '22 units available',
    }},
  { phase: 2, agent: 'courier', type: 'retrieval', content: 'Pulling tracking, delivery, and route data from SwiftShip database...', delay_ms: 800,
    data: {
      'Delivery Status': 'Delivered (Feb 14)',
      'Delivery Method': 'Left with neighbour (No. 42)',
      'GPS Distance': '18m from address',
      'Geofence': 'MATCH (within threshold)',
      'Signature': 'P. Thompson (neighbour)',
      'Driver': 'DRV-115 (Sarah Reynolds) - 0.1% incident rate',
      'Package Condition': 'No flags - intact',
      'Transit Route': 'Manchester -> Midlands -> London',
      'Area Risk': 'MEDIUM',
    }},

  // Phase 2 - Exchange
  { phase: 2, agent: 'ecommerce', type: 'exchange', content: 'Sharing with SwiftShip: Order is \u00a3189.99 for a Silk Evening Dress (M), standard tier customer with \u00a3320 LTV. Zero prior claims, fraud score 15/100. Item shipped from Manchester-M1. This is a wrong-item complaint - need to check if a mislabel or pick error occurred at warehouse. Replacement stock available (22 units).', delay_ms: 1500 },
  { phase: 2, agent: 'courier', type: 'exchange', content: 'Sharing with TechMart: Package delivered successfully via neighbour. No condition flags or weight anomalies detected during transit. Driver DRV-115 has an excellent track record (0.1% incident rate, 4.9 rating). The package went through Manchester Sort and London Sort - no handling issues logged. Transit was clean, so the wrong item was likely packed at source, not a courier swap.', delay_ms: 1500 },

  // Phase 2 - Synthesis
  { phase: 2, agent: 'system', type: 'synthesis', content: 'Cross-domain synthesis complete', delay_ms: 1200,
    data: {
      claim_validity: 'CONFIRMED',
      liability: 'RETAILER',
      evidence_consistency_score: 0.88,
      scenario_classification: 'WRONG_ITEM',
      reasoning: 'Courier data shows clean transit with no condition flags. Driver has excellent record. Wrong item is a warehouse fulfilment error (retailer liability). Customer is legitimate with zero claims history.',
    }},

  // Phase 3 - Path Selection
  { phase: 3, agent: 'system', type: 'decision', content: 'Resolution path: HIGH legitimacy + LOW relationship value -> PATH C: STANDARD RESOLUTION', delay_ms: 1000,
    data: { path: 'C', 'Claim Legitimacy': 'HIGH', 'Relationship Value': 'LOW' }},

  // Phase 3 - Calibration
  { phase: 3, agent: 'ecommerce', type: 'decision', content: 'Recommending: Ship correct Silk Evening Dress (M) via express delivery (arrives tomorrow). Generate return label for wrong item. No additional compensation per standard policy for wrong-item claims under \u00a3200 threshold.', delay_ms: 1200 },
  { phase: 3, agent: 'courier', type: 'decision', content: 'Recommending: Express redelivery slot available tomorrow 09:00-13:00. Return collection can be scheduled for same day. Original delivery was clean on our end - flagging fulfilment team at Manchester-M1 for pick accuracy audit.', delay_ms: 1200 },

  // Phase 3 - Consensus
  { phase: 3, agent: 'ecommerce', type: 'consensus', content: 'Inventory confirmed - Replacement dispatched from Manchester-M1 - Return label generated', delay_ms: 800 },
  { phase: 3, agent: 'courier', type: 'consensus', content: 'Logistics confirmed - Express delivery slot reserved - Return pickup scheduled', delay_ms: 800 },
  { phase: 3, agent: 'system', type: 'consensus', content: 'COMMITMENT TOKEN: RES-70145-C', delay_ms: 600 },

  // Phase 4 - Resolution
  { phase: 4, agent: 'system', type: 'resolution', content: "Hi Elena, I'm sorry about the mix-up with your order. I can confirm this was a fulfilment error on our end.\n\nHere's what we've arranged:\n- Your correct Silk Evening Dress (M) is being dispatched today via express delivery and will arrive tomorrow morning (09:00-13:00)\n- A return label has been emailed to you for the wrong item - you can drop it off at any ParcelPoint, or we can collect it when we deliver the correct dress\n- Full shipping refund for the inconvenience\n\nYou'll receive a tracking number for the replacement shortly. I hope you enjoy the event this weekend!", delay_ms: 0 },
];
