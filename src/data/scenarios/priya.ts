import type { CustomerProfile, Order, TrackingData, ScenarioMeta } from '../../types';

export const PRIYA_PROFILE: CustomerProfile = {
  customer_id: 'C-10055',
  name: 'Priya Sharma',
  email: 'priya.sharma@corporate.co.uk',
  tier: 'Platinum',
  account_age_months: 36,
  lifetime_value: 8750,
  purchase_frequency: 3.1,
  claims_history: [
    { claim_id: 'CLM-2210', type: 'late', date: '2024-06-20', outcome: 'approved', amount: 25.00 },
  ],
  fraud_risk_score: 3,
  preferred_language: 'en',
  channel_type: 'web',
};

export const PRIYA_ORDER: Order = {
  order_id: 'ORD-81003',
  customer_id: 'C-10055',
  items: [
    {
      sku: 'LAP-ULT-15',
      name: 'UltraBook Pro 15" Laptop',
      quantity: 1,
      unit_price: 1299.99,
      category: 'Electronics',
      fragility: 'high',
      returnable: true,
      weight_kg: 1.8,
    },
    {
      sku: 'PHONE-CASE-U',
      name: 'Universal Premium Phone Case',
      quantity: 2,
      unit_price: 24.99,
      category: 'Accessories',
      fragility: 'none',
      returnable: true,
      weight_kg: 0.08,
    },
  ],
  total_value: 1349.97,
  order_date: '2025-02-10',
  payment_method: 'Amex ending 9001',
  shipping_method: 'next_day',
  promised_delivery_date: '2025-02-11',
  status: 'delivered',
  tracking_id: 'SWF-550088',
  warehouse_origin: 'London-E14',
  carrier_handoff_timestamp: '2025-02-10T15:00:00Z',
  auto_refund_threshold: 500,
};

export const PRIYA_TRACKING: TrackingData = {
  tracking_id: 'SWF-550088',
  timeline: [
    { timestamp: '2025-02-10T15:00:00Z', status: 'Picked up', location: 'London-E14 Warehouse', details: 'Package collected (next-day priority)' },
    { timestamp: '2025-02-10T20:00:00Z', status: 'In transit', location: 'London Sort Facility', details: 'Priority sort processing' },
    { timestamp: '2025-02-11T06:00:00Z', status: 'In transit', location: 'Regional Hub', details: 'Weather delay - heavy snowfall in region' },
    { timestamp: '2025-02-11T14:00:00Z', status: 'In transit', location: 'Regional Hub', details: 'Still held - roads partially cleared' },
    { timestamp: '2025-02-12T08:30:00Z', status: 'Out for delivery', location: 'Local Depot', details: 'With driver for delivery (delayed 1 day)' },
    { timestamp: '2025-02-12T11:45:00Z', status: 'Delivered', location: 'Customer Address', details: 'Handed to recipient' },
  ],
  delivery_gps: { lat: 51.5340, lng: -0.1050 },
  geofence_match: true,
  geofence_distance_metres: 5,
  proof_of_delivery: {
    photo_url: null,
    signature: 'P. Sharma',
    safe_place_description: null,
  },
  delivery_method: 'handed',
  condition_flags: [],
  exception_history: [
    { type: 'weather_delay', timestamp: '2025-02-11T06:00:00Z', notes: 'Heavy snowfall causing regional transport disruption. Roads partially blocked.' },
  ],
  driver: { driver_id: 'DRV-310', incident_rate: 0.2, deliveries_today: 41 },
  route_risk: { area_classification: 'LOW', theft_frequency: 1.1 },
};

export const PRIYA_META: ScenarioMeta = {
  id: 'priya',
  name: 'Priya Sharma',
  label: 'Priya Sharma -- Late Delivery (SLA Breach)',
  description: 'Platinum tier, huge LTV, next-day SLA breached by weather -> Path A: Full Flex',
  defaultMessage: "I paid for next-day delivery on a laptop I needed for a critical presentation, and it arrived a full day late. I had to borrow a colleague's laptop which was extremely inconvenient. This is the second time delivery has been late on a priority order.",
  expectedPath: 'A',
};
