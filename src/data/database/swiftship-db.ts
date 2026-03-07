import type { TrackingData } from '../../types';

// ─────────────────────────────────────────────
// SwiftShip Courier Company Database
// Full fake database: tracking records, drivers,
// depots, routes, delivery zones, SLA data
// ─────────────────────────────────────────────

// ═══ DEPOT NETWORK ═══
export interface Depot {
  depot_id: string;
  name: string;
  location: string;
  region: string;
  capacity_daily: number;
  current_load_pct: number;
  drivers_on_shift: number;
  avg_delivery_time_mins: number;
  on_time_rate: number;
}

export const DEPOT_NETWORK: Record<string, Depot> = {
  'DEP-LDN-E14': {
    depot_id: 'DEP-LDN-E14', name: 'London East Hub', location: 'London E14',
    region: 'London', capacity_daily: 3200, current_load_pct: 82,
    drivers_on_shift: 45, avg_delivery_time_mins: 42, on_time_rate: 0.94,
  },
  'DEP-LDN-SW': {
    depot_id: 'DEP-LDN-SW', name: 'London South West', location: 'London SW19',
    region: 'London', capacity_daily: 2800, current_load_pct: 76,
    drivers_on_shift: 38, avg_delivery_time_mins: 48, on_time_rate: 0.92,
  },
  'DEP-BHM-B1': {
    depot_id: 'DEP-BHM-B1', name: 'Birmingham Central', location: 'Birmingham B1',
    region: 'Midlands', capacity_daily: 2400, current_load_pct: 68,
    drivers_on_shift: 32, avg_delivery_time_mins: 38, on_time_rate: 0.95,
  },
  'DEP-MAN-M1': {
    depot_id: 'DEP-MAN-M1', name: 'Manchester Hub', location: 'Manchester M1',
    region: 'North West', capacity_daily: 2600, current_load_pct: 71,
    drivers_on_shift: 35, avg_delivery_time_mins: 40, on_time_rate: 0.93,
  },
  'DEP-LDS-LS': {
    depot_id: 'DEP-LDS-LS', name: 'Leeds Distribution', location: 'Leeds LS10',
    region: 'Yorkshire', capacity_daily: 1800, current_load_pct: 65,
    drivers_on_shift: 24, avg_delivery_time_mins: 35, on_time_rate: 0.96,
  },
};

// ═══ DRIVER DATABASE ═══
export interface Driver {
  driver_id: string;
  name: string;
  depot_id: string;
  years_experience: number;
  total_deliveries: number;
  incident_rate: number;
  complaints_last_90d: number;
  avg_deliveries_per_day: number;
  damage_reports: number;
  customer_rating: number;
  license_type: string;
  vehicle_id: string;
  status: 'active' | 'on_leave' | 'under_review';
}

export const DRIVER_DATABASE: Record<string, Driver> = {
  'DRV-441': {
    driver_id: 'DRV-441', name: 'James Walker', depot_id: 'DEP-LDN-E14',
    years_experience: 4, total_deliveries: 18200, incident_rate: 0.3,
    complaints_last_90d: 1, avg_deliveries_per_day: 48, damage_reports: 3,
    customer_rating: 4.7, license_type: 'Category B', vehicle_id: 'VAN-1102',
    status: 'active',
  },
  'DRV-223': {
    driver_id: 'DRV-223', name: 'Mark Stevens', depot_id: 'DEP-LDN-E14',
    years_experience: 2, total_deliveries: 8400, incident_rate: 0.5,
    complaints_last_90d: 2, avg_deliveries_per_day: 52, damage_reports: 5,
    customer_rating: 4.4, license_type: 'Category B', vehicle_id: 'VAN-1108',
    status: 'active',
  },
  'DRV-189': {
    driver_id: 'DRV-189', name: 'Chris Obi', depot_id: 'DEP-BHM-B1',
    years_experience: 3, total_deliveries: 12100, incident_rate: 1.2,
    complaints_last_90d: 4, avg_deliveries_per_day: 38, damage_reports: 12,
    customer_rating: 4.1, license_type: 'Category B', vehicle_id: 'VAN-2045',
    status: 'active',
  },
  'DRV-310': {
    driver_id: 'DRV-310', name: 'Fatima Hassan', depot_id: 'DEP-MAN-M1',
    years_experience: 6, total_deliveries: 24500, incident_rate: 0.2,
    complaints_last_90d: 0, avg_deliveries_per_day: 44, damage_reports: 2,
    customer_rating: 4.9, license_type: 'Category B', vehicle_id: 'VAN-3022',
    status: 'active',
  },
  'DRV-520': {
    driver_id: 'DRV-520', name: 'Tyler Brooks', depot_id: 'DEP-LDN-SW',
    years_experience: 1, total_deliveries: 3200, incident_rate: 2.1,
    complaints_last_90d: 6, avg_deliveries_per_day: 40, damage_reports: 8,
    customer_rating: 3.8, license_type: 'Category B', vehicle_id: 'VAN-1205',
    status: 'under_review',
  },
  'DRV-115': {
    driver_id: 'DRV-115', name: 'Sarah Reynolds', depot_id: 'DEP-LDN-E14',
    years_experience: 7, total_deliveries: 31000, incident_rate: 0.1,
    complaints_last_90d: 0, avg_deliveries_per_day: 50, damage_reports: 1,
    customer_rating: 4.9, license_type: 'Category C1', vehicle_id: 'VAN-1101',
    status: 'active',
  },
};

// ═══ DELIVERY ZONES ═══
export interface DeliveryZone {
  zone_id: string;
  postcode_prefix: string;
  area_name: string;
  classification: 'LOW' | 'MEDIUM' | 'HIGH';
  theft_frequency: number; // per 1000 deliveries
  avg_delivery_issues_pct: number;
  requires_signature_above: number; // GBP threshold
  safe_place_allowed: boolean;
  notes: string;
}

export const DELIVERY_ZONES: DeliveryZone[] = [
  { zone_id: 'ZN-E1', postcode_prefix: 'E1-E3', area_name: 'Tower Hamlets / Shoreditch', classification: 'HIGH', theft_frequency: 6.8, avg_delivery_issues_pct: 4.2, requires_signature_above: 50, safe_place_allowed: false, notes: 'High-density area, frequent parcel theft. Recommend locker or signature.' },
  { zone_id: 'ZN-E14', postcode_prefix: 'E14', area_name: 'Canary Wharf / Isle of Dogs', classification: 'MEDIUM', theft_frequency: 4.2, avg_delivery_issues_pct: 2.8, requires_signature_above: 100, safe_place_allowed: true, notes: 'Mixed commercial/residential. Concierge available in many buildings.' },
  { zone_id: 'ZN-SE1', postcode_prefix: 'SE1-SE5', area_name: 'Southwark / Bermondsey', classification: 'MEDIUM', theft_frequency: 3.5, avg_delivery_issues_pct: 2.1, requires_signature_above: 150, safe_place_allowed: true, notes: 'Generally reliable. Some estate blocks have access issues.' },
  { zone_id: 'ZN-SW1', postcode_prefix: 'SW1-SW3', area_name: 'Westminster / Chelsea', classification: 'LOW', theft_frequency: 1.1, avg_delivery_issues_pct: 1.0, requires_signature_above: 500, safe_place_allowed: true, notes: 'Low risk. High-value properties with good security.' },
  { zone_id: 'ZN-N1', postcode_prefix: 'N1-N4', area_name: 'Islington / Finsbury', classification: 'MEDIUM', theft_frequency: 3.8, avg_delivery_issues_pct: 2.5, requires_signature_above: 100, safe_place_allowed: true, notes: 'Mixed area. Victorian conversions make access varied.' },
  { zone_id: 'ZN-B1', postcode_prefix: 'B1-B5', area_name: 'Birmingham Central', classification: 'MEDIUM', theft_frequency: 3.0, avg_delivery_issues_pct: 2.0, requires_signature_above: 100, safe_place_allowed: true, notes: 'City centre. Mixture of flats and houses.' },
  { zone_id: 'ZN-M1', postcode_prefix: 'M1-M4', area_name: 'Manchester City Centre', classification: 'MEDIUM', theft_frequency: 3.2, avg_delivery_issues_pct: 2.3, requires_signature_above: 100, safe_place_allowed: true, notes: 'High-rise apartments, use locker where possible.' },
  { zone_id: 'ZN-LS', postcode_prefix: 'LS1-LS10', area_name: 'Leeds Central', classification: 'LOW', theft_frequency: 1.5, avg_delivery_issues_pct: 1.2, requires_signature_above: 200, safe_place_allowed: true, notes: 'Generally low risk suburban areas.' },
];

// ═══ TRACKING DATABASE ═══
export const TRACKING_DATABASE: Record<string, TrackingData> = {
  'SWF-998871': {
    tracking_id: 'SWF-998871',
    timeline: [
      { timestamp: '2025-02-08T16:30:00Z', status: 'Picked up', location: 'London-E14 Warehouse', details: 'Package collected by courier' },
      { timestamp: '2025-02-08T22:15:00Z', status: 'In transit', location: 'London Sort Facility', details: 'Processed through sort' },
      { timestamp: '2025-02-09T06:00:00Z', status: 'In transit', location: 'Regional Hub - South', details: 'En route to local depot' },
      { timestamp: '2025-02-09T08:30:00Z', status: 'Out for delivery', location: 'Local Depot', details: 'With driver for delivery' },
      { timestamp: '2025-02-09T14:32:00Z', status: 'Delivered', location: 'Customer Address', details: 'Left at front door' },
    ],
    delivery_gps: { lat: 51.5074, lng: -0.1278 },
    geofence_match: true, geofence_distance_metres: 12,
    proof_of_delivery: { photo_url: '/mock/pod_sarah_doorstep.jpg', signature: null, safe_place_description: 'Left at front door' },
    delivery_method: 'door', condition_flags: [], exception_history: [],
    driver: { driver_id: 'DRV-441', incident_rate: 0.3, deliveries_today: 47 },
    route_risk: { area_classification: 'MEDIUM', theft_frequency: 4.2 },
  },
  'SWF-001129': {
    tracking_id: 'SWF-001129',
    timeline: [
      { timestamp: '2025-02-09T14:00:00Z', status: 'Picked up', location: 'London-E14 Warehouse', details: 'Package collected' },
      { timestamp: '2025-02-09T20:30:00Z', status: 'In transit', location: 'London Sort Facility', details: 'Processed' },
      { timestamp: '2025-02-10T07:15:00Z', status: 'Out for delivery', location: 'Local Depot', details: 'With driver' },
      { timestamp: '2025-02-10T11:47:00Z', status: 'Delivered', location: 'Customer Address', details: 'Left at door' },
    ],
    delivery_gps: { lat: 51.4816, lng: -0.0094 },
    geofence_match: true, geofence_distance_metres: 6,
    proof_of_delivery: { photo_url: '/mock/pod_jdoe_doorstep.jpg', signature: null, safe_place_description: 'Left at front door' },
    delivery_method: 'door', condition_flags: [], exception_history: [],
    driver: { driver_id: 'DRV-223', incident_rate: 0.5, deliveries_today: 52 },
    route_risk: { area_classification: 'LOW', theft_frequency: 1.1 },
  },
  'SWF-771204': {
    tracking_id: 'SWF-771204',
    timeline: [
      { timestamp: '2025-02-07T11:00:00Z', status: 'Picked up', location: 'Birmingham-B1', details: 'Package collected' },
      { timestamp: '2025-02-07T23:00:00Z', status: 'In transit', location: 'Birmingham Sort', details: 'Processed' },
      { timestamp: '2025-02-08T14:30:00Z', status: 'In transit', location: 'London Sort Facility', details: 'Processed -- FLAG: weight discrepancy (-0.3kg)' },
      { timestamp: '2025-02-09T09:00:00Z', status: 'Out for delivery', location: 'Local Depot', details: 'With driver' },
      { timestamp: '2025-02-09T13:15:00Z', status: 'Delivered', location: 'Customer Address', details: 'Handed to recipient' },
    ],
    delivery_gps: { lat: 51.5225, lng: -0.0712 },
    geofence_match: true, geofence_distance_metres: 3,
    proof_of_delivery: { photo_url: null, signature: 'M. Chen', safe_place_description: null },
    delivery_method: 'handed', condition_flags: ['weight_discrepancy'], exception_history: [],
    driver: { driver_id: 'DRV-189', incident_rate: 1.2, deliveries_today: 38 },
    route_risk: { area_classification: 'LOW', theft_frequency: 0.8 },
  },
  'SWF-330221': {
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
    geofence_match: true, geofence_distance_metres: 18,
    proof_of_delivery: { photo_url: null, signature: 'P. Thompson (neighbour)', safe_place_description: 'Left with neighbour at No. 42' },
    delivery_method: 'neighbour', condition_flags: [], exception_history: [],
    driver: { driver_id: 'DRV-115', incident_rate: 0.1, deliveries_today: 44 },
    route_risk: { area_classification: 'MEDIUM', theft_frequency: 3.5 },
  },
  'SWF-550088': {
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
    geofence_match: true, geofence_distance_metres: 5,
    proof_of_delivery: { photo_url: null, signature: 'P. Sharma', safe_place_description: null },
    delivery_method: 'handed',
    condition_flags: [],
    exception_history: [
      { type: 'weather_delay', timestamp: '2025-02-11T06:00:00Z', notes: 'Heavy snowfall causing regional transport disruption. Roads partially blocked.' },
    ],
    driver: { driver_id: 'DRV-310', incident_rate: 0.2, deliveries_today: 41 },
    route_risk: { area_classification: 'LOW', theft_frequency: 1.1 },
  },
};

// ═══ SLA AGREEMENTS ═══
export interface SLAAgreement {
  service_level: 'standard' | 'express' | 'next_day';
  max_transit_days: number;
  guaranteed: boolean;
  compensation_per_day_late: number;
  carrier_penalty_per_breach: number;
  description: string;
}

export const SLA_AGREEMENTS: SLAAgreement[] = [
  { service_level: 'standard', max_transit_days: 5, guaranteed: false, compensation_per_day_late: 0, carrier_penalty_per_breach: 0, description: 'Standard delivery: 3-5 business days, no guarantee' },
  { service_level: 'express', max_transit_days: 2, guaranteed: true, compensation_per_day_late: 5, carrier_penalty_per_breach: 15, description: 'Express delivery: 1-2 business days, guaranteed' },
  { service_level: 'next_day', max_transit_days: 1, guaranteed: true, compensation_per_day_late: 10, carrier_penalty_per_breach: 25, description: 'Next-day delivery: guaranteed by end of next business day' },
];

// ═══ PACKAGE HANDLING PROCEDURES ═══
export interface HandlingProcedure {
  fragility: 'none' | 'low' | 'medium' | 'high';
  required_label: string;
  stacking_allowed: boolean;
  max_stack_weight_kg: number;
  special_instructions: string;
  insurance_included_up_to: number;
}

export const HANDLING_PROCEDURES: HandlingProcedure[] = [
  { fragility: 'none', required_label: 'STANDARD', stacking_allowed: true, max_stack_weight_kg: 50, special_instructions: 'Standard handling', insurance_included_up_to: 50 },
  { fragility: 'low', required_label: 'HANDLE WITH CARE', stacking_allowed: true, max_stack_weight_kg: 20, special_instructions: 'Do not throw. Stack gently.', insurance_included_up_to: 100 },
  { fragility: 'medium', required_label: 'FRAGILE', stacking_allowed: false, max_stack_weight_kg: 0, special_instructions: 'Do not stack. Keep upright. Avoid impact.', insurance_included_up_to: 200 },
  { fragility: 'high', required_label: 'FRAGILE - EXTREMELY DELICATE', stacking_allowed: false, max_stack_weight_kg: 0, special_instructions: 'Do not stack. Dedicated cage required in sort. Hand-load only.', insurance_included_up_to: 500 },
];

// ═══ HISTORICAL PERFORMANCE ═══
export interface RoutePerformance {
  route: string;
  total_deliveries_30d: number;
  on_time_pct: number;
  damage_pct: number;
  theft_claims_pct: number;
  avg_customer_satisfaction: number;
  top_issue: string;
}

export const ROUTE_PERFORMANCE: RoutePerformance[] = [
  { route: 'London-E14 to SE1-SE5', total_deliveries_30d: 4200, on_time_pct: 94.1, damage_pct: 0.8, theft_claims_pct: 0.3, avg_customer_satisfaction: 4.5, top_issue: 'Access code issues at estate blocks' },
  { route: 'London-E14 to E1-E3', total_deliveries_30d: 3800, on_time_pct: 91.2, damage_pct: 1.1, theft_claims_pct: 0.7, avg_customer_satisfaction: 4.2, top_issue: 'Parcel theft from doorsteps' },
  { route: 'London-E14 to N1-N4', total_deliveries_30d: 3100, on_time_pct: 93.5, damage_pct: 0.6, theft_claims_pct: 0.4, avg_customer_satisfaction: 4.4, top_issue: 'Parking restrictions delay deliveries' },
  { route: 'Birmingham-B1 to London', total_deliveries_30d: 2800, on_time_pct: 89.5, damage_pct: 1.4, theft_claims_pct: 0.2, avg_customer_satisfaction: 4.3, top_issue: 'Transit damage during long-haul sort' },
  { route: 'Manchester-M1 to London', total_deliveries_30d: 2200, on_time_pct: 88.0, damage_pct: 1.6, theft_claims_pct: 0.1, avg_customer_satisfaction: 4.2, top_issue: 'Weather delays on M6 corridor' },
  { route: 'London-E14 to SW1-SW3', total_deliveries_30d: 1500, on_time_pct: 96.8, damage_pct: 0.3, theft_claims_pct: 0.1, avg_customer_satisfaction: 4.8, top_issue: 'Building concierge availability' },
];

// ═══ QUERY FUNCTIONS ═══
export function lookupTracking(trackingId: string): TrackingData | null {
  return TRACKING_DATABASE[trackingId] ?? null;
}

export function getDriver(driverId: string): Driver | null {
  return DRIVER_DATABASE[driverId] ?? null;
}

export function getDepot(depotId: string): Depot | null {
  return DEPOT_NETWORK[depotId] ?? null;
}

export function getZoneByClassification(classification: 'LOW' | 'MEDIUM' | 'HIGH'): DeliveryZone[] {
  return DELIVERY_ZONES.filter(z => z.classification === classification);
}

export function getSLA(serviceLevel: 'standard' | 'express' | 'next_day'): SLAAgreement | null {
  return SLA_AGREEMENTS.find(s => s.service_level === serviceLevel) ?? null;
}

export function getHandlingProcedure(fragility: string): HandlingProcedure | null {
  return HANDLING_PROCEDURES.find(h => h.fragility === fragility) ?? null;
}

export function checkSLABreach(tracking: TrackingData, serviceLevel: 'standard' | 'express' | 'next_day', promisedDate: string): {
  breached: boolean;
  days_late: number;
  reason: string;
} {
  const sla = getSLA(serviceLevel);
  if (!sla) return { breached: false, days_late: 0, reason: 'Unknown SLA' };

  const delivered = tracking.timeline.find(e => e.status === 'Delivered');
  if (!delivered) return { breached: false, days_late: 0, reason: 'Not yet delivered' };

  const deliveredDate = new Date(delivered.timestamp);
  const promisedDelivery = new Date(promisedDate + 'T23:59:59Z');
  const diffMs = deliveredDate.getTime() - promisedDelivery.getTime();
  const daysLate = Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));

  const hasWeatherDelay = tracking.exception_history.some(e => e.type === 'weather_delay');
  const reason = daysLate > 0
    ? hasWeatherDelay ? 'Weather-related delay (force majeure)' : 'Operational delay'
    : 'Delivered on time';

  return { breached: daysLate > 0, days_late: daysLate, reason };
}

export function assessDeliveryRisk(tracking: TrackingData): {
  overall_risk: 'LOW' | 'MEDIUM' | 'HIGH';
  factors: string[];
} {
  const factors: string[] = [];
  const driver = getDriver(tracking.driver.driver_id);

  if (tracking.route_risk.theft_frequency > 5) factors.push('High theft area');
  else if (tracking.route_risk.theft_frequency > 3) factors.push('Moderate theft area');

  if (tracking.driver.incident_rate > 1.5) factors.push('Driver has elevated incident rate');
  if (driver && driver.status === 'under_review') factors.push('Driver currently under review');
  if (driver && driver.complaints_last_90d > 3) factors.push('Driver has multiple recent complaints');

  if (!tracking.geofence_match) factors.push('GPS does not match delivery address geofence');
  if (tracking.geofence_distance_metres > 50) factors.push('GPS significantly far from address');

  if (tracking.condition_flags.length > 0) factors.push(`Package condition flags: ${tracking.condition_flags.join(', ')}`);
  if (tracking.exception_history.length > 0) factors.push(`${tracking.exception_history.length} delivery exception(s) logged`);

  if (tracking.delivery_method === 'door' && !tracking.proof_of_delivery.signature) {
    factors.push('Left at door without signature');
  }

  const risk = factors.length >= 3 ? 'HIGH' : factors.length >= 1 ? 'MEDIUM' : 'LOW';
  return { overall_risk: risk, factors };
}
