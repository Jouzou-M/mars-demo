import type { CustomerProfile, Order, TrackingData, ScenarioMeta } from '../../types';

export const ELENA_PROFILE: CustomerProfile = {
  customer_id: 'C-30102',
  name: 'Elena Vasquez',
  email: 'elena.vasquez@gmail.com',
  tier: 'Standard',
  account_age_months: 4,
  lifetime_value: 320,
  purchase_frequency: 0.8,
  claims_history: [],
  fraud_risk_score: 15,
  preferred_language: 'en',
  channel_type: 'web',
};

export const ELENA_ORDER: Order = {
  order_id: 'ORD-70145',
  customer_id: 'C-30102',
  items: [{
    sku: 'DRESS-SLK-M',
    name: 'Silk Evening Dress (M)',
    quantity: 1,
    unit_price: 189.99,
    category: 'Fashion',
    fragility: 'none',
    returnable: true,
    weight_kg: 0.4,
  }],
  total_value: 189.99,
  order_date: '2025-02-12',
  payment_method: 'PayPal',
  shipping_method: 'standard',
  promised_delivery_date: '2025-02-16',
  status: 'delivered',
  tracking_id: 'SWF-330221',
  warehouse_origin: 'Manchester-M1',
  carrier_handoff_timestamp: '2025-02-12T09:00:00Z',
  auto_refund_threshold: 200,
};

export const ELENA_TRACKING: TrackingData = {
  tracking_id: 'SWF-330221',
  timeline: [
    { timestamp: '2025-02-12T09:00:00Z', status: 'Picked up', location: 'Manchester-M1 Warehouse', details: 'Package collected by courier' },
    { timestamp: '2025-02-12T18:00:00Z', status: 'In transit', location: 'Manchester Sort Facility', details: 'Processed through sort' },
    { timestamp: '2025-02-13T06:30:00Z', status: 'In transit', location: 'Midlands Hub', details: 'En route to London' },
    { timestamp: '2025-02-13T14:00:00Z', status: 'In transit', location: 'London Sort Facility', details: 'Processed through sort' },
    { timestamp: '2025-02-14T08:00:00Z', status: 'Out for delivery', location: 'Local Depot', details: 'With driver for delivery' },
    { timestamp: '2025-02-14T15:20:00Z', status: 'Delivered', location: 'Customer Address', details: 'Left with neighbour (No. 42)' },
  ],
  delivery_gps: { lat: 51.5155, lng: -0.0922 },
  geofence_match: true,
  geofence_distance_metres: 18,
  proof_of_delivery: {
    photo_url: null,
    signature: 'P. Thompson (neighbour)',
    safe_place_description: 'Left with neighbour at No. 42',
  },
  delivery_method: 'neighbour',
  condition_flags: [],
  exception_history: [],
  driver: { driver_id: 'DRV-115', incident_rate: 0.1, deliveries_today: 44 },
  route_risk: { area_classification: 'MEDIUM', theft_frequency: 3.5 },
};

export const ELENA_META: ScenarioMeta = {
  id: 'elena',
  name: 'Elena Vasquez',
  label: 'Elena Vasquez -- Wrong Item Received',
  description: 'Standard tier, zero claims, legitimate issue, low LTV -> Path C: Standard Resolution',
  defaultMessage: "I ordered a Silk Evening Dress in medium but I received a completely different item - it looks like someone else's order. I have an event this weekend and I really need the correct dress urgently.",
  expectedPath: 'C',
};
