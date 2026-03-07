import type { CustomerProfile, Order } from '../../types';

// ─────────────────────────────────────────────
// TechMart E-Commerce Company Database
// Full fake database: products, customers, orders,
// inventory, policies, financial records
// ─────────────────────────────────────────────

// ═══ PRODUCT CATALOG ═══
export interface Product {
  sku: string;
  name: string;
  category: string;
  unit_price: number;
  weight_kg: number;
  fragility: 'none' | 'low' | 'medium' | 'high';
  returnable: boolean;
  return_window_days: number;
  warranty_months: number;
  avg_rating: number;
  stock_level: number;
  reorder_point: number;
  supplier: string;
  dimensions_cm: { l: number; w: number; h: number };
}

export const PRODUCT_CATALOG: Record<string, Product> = {
  'SPK-PRO-400': {
    sku: 'SPK-PRO-400', name: 'ProSound Wireless Speaker', category: 'Electronics',
    unit_price: 149.99, weight_kg: 1.2, fragility: 'medium', returnable: true,
    return_window_days: 30, warranty_months: 24, avg_rating: 4.6, stock_level: 342,
    reorder_point: 50, supplier: 'AudioTech Ltd', dimensions_cm: { l: 22, w: 12, h: 12 },
  },
  'HP-ELITE-500': {
    sku: 'HP-ELITE-500', name: 'EliteSound Noise-Cancelling Headphones', category: 'Electronics',
    unit_price: 389.99, weight_kg: 0.4, fragility: 'medium', returnable: true,
    return_window_days: 30, warranty_months: 24, avg_rating: 4.8, stock_level: 128,
    reorder_point: 30, supplier: 'AudioTech Ltd', dimensions_cm: { l: 20, w: 18, h: 10 },
  },
  'CRM-MUG-SET': {
    sku: 'CRM-MUG-SET', name: 'Artisan Ceramic Mug Set (6-piece)', category: 'Home & Kitchen',
    unit_price: 79.99, weight_kg: 3.8, fragility: 'high', returnable: true,
    return_window_days: 14, warranty_months: 0, avg_rating: 4.4, stock_level: 89,
    reorder_point: 20, supplier: 'CraftPottery Co', dimensions_cm: { l: 35, w: 25, h: 15 },
  },
  'LAP-ULT-15': {
    sku: 'LAP-ULT-15', name: 'UltraBook Pro 15" Laptop', category: 'Electronics',
    unit_price: 1299.99, weight_kg: 1.8, fragility: 'high', returnable: true,
    return_window_days: 30, warranty_months: 36, avg_rating: 4.7, stock_level: 56,
    reorder_point: 15, supplier: 'CompTech Global', dimensions_cm: { l: 36, w: 25, h: 3 },
  },
  'CAM-DSLR-200': {
    sku: 'CAM-DSLR-200', name: 'ProShot DSLR Camera Kit', category: 'Electronics',
    unit_price: 849.99, weight_kg: 2.1, fragility: 'high', returnable: true,
    return_window_days: 30, warranty_months: 24, avg_rating: 4.5, stock_level: 34,
    reorder_point: 10, supplier: 'OpticsWorld', dimensions_cm: { l: 30, w: 25, h: 20 },
  },
  'FIT-WATCH-X': {
    sku: 'FIT-WATCH-X', name: 'FitTrack Pro Smartwatch', category: 'Electronics',
    unit_price: 249.99, weight_kg: 0.15, fragility: 'low', returnable: true,
    return_window_days: 30, warranty_months: 12, avg_rating: 4.3, stock_level: 521,
    reorder_point: 100, supplier: 'WearTech Inc', dimensions_cm: { l: 10, w: 10, h: 8 },
  },
  'CHAIR-ERG-1': {
    sku: 'CHAIR-ERG-1', name: 'ErgoMax Office Chair', category: 'Furniture',
    unit_price: 449.99, weight_kg: 18.5, fragility: 'low', returnable: true,
    return_window_days: 30, warranty_months: 60, avg_rating: 4.6, stock_level: 72,
    reorder_point: 15, supplier: 'OfficePro Ltd', dimensions_cm: { l: 70, w: 65, h: 40 },
  },
  'BLND-PRO-3': {
    sku: 'BLND-PRO-3', name: 'NutriBlend Pro Blender', category: 'Home & Kitchen',
    unit_price: 129.99, weight_kg: 4.2, fragility: 'medium', returnable: true,
    return_window_days: 14, warranty_months: 24, avg_rating: 4.2, stock_level: 198,
    reorder_point: 40, supplier: 'KitchenTech', dimensions_cm: { l: 20, w: 20, h: 45 },
  },
  'DRESS-SLK-M': {
    sku: 'DRESS-SLK-M', name: 'Silk Evening Dress (M)', category: 'Fashion',
    unit_price: 189.99, weight_kg: 0.4, fragility: 'none', returnable: true,
    return_window_days: 14, warranty_months: 0, avg_rating: 4.1, stock_level: 45,
    reorder_point: 10, supplier: 'LuxFabric Design', dimensions_cm: { l: 40, w: 30, h: 5 },
  },
  'TOY-ROBOT-1': {
    sku: 'TOY-ROBOT-1', name: 'RoboFriend Interactive Robot', category: 'Toys & Games',
    unit_price: 69.99, weight_kg: 1.0, fragility: 'medium', returnable: true,
    return_window_days: 30, warranty_months: 12, avg_rating: 4.0, stock_level: 310,
    reorder_point: 60, supplier: 'ToyWorld Inc', dimensions_cm: { l: 25, w: 15, h: 30 },
  },
  'BOOK-SET-CL': {
    sku: 'BOOK-SET-CL', name: 'Classic Literature Collection (12 books)', category: 'Books',
    unit_price: 59.99, weight_kg: 5.5, fragility: 'low', returnable: true,
    return_window_days: 30, warranty_months: 0, avg_rating: 4.9, stock_level: 156,
    reorder_point: 30, supplier: 'PenguinBooks UK', dimensions_cm: { l: 30, w: 25, h: 20 },
  },
  'PERFUME-LUX': {
    sku: 'PERFUME-LUX', name: 'Luxe Noir Eau de Parfum 100ml', category: 'Beauty',
    unit_price: 119.99, weight_kg: 0.5, fragility: 'high', returnable: false,
    return_window_days: 0, warranty_months: 0, avg_rating: 4.7, stock_level: 88,
    reorder_point: 20, supplier: 'FragranceHouse', dimensions_cm: { l: 12, w: 8, h: 15 },
  },
  'GUIT-ACST-1': {
    sku: 'GUIT-ACST-1', name: 'Harmony Acoustic Guitar', category: 'Musical Instruments',
    unit_price: 329.99, weight_kg: 3.2, fragility: 'high', returnable: true,
    return_window_days: 14, warranty_months: 12, avg_rating: 4.4, stock_level: 23,
    reorder_point: 5, supplier: 'MusicCraft', dimensions_cm: { l: 105, w: 40, h: 15 },
  },
  'PHONE-CASE-U': {
    sku: 'PHONE-CASE-U', name: 'Universal Premium Phone Case', category: 'Accessories',
    unit_price: 24.99, weight_kg: 0.08, fragility: 'none', returnable: true,
    return_window_days: 30, warranty_months: 6, avg_rating: 3.9, stock_level: 1200,
    reorder_point: 200, supplier: 'CaseTech', dimensions_cm: { l: 16, w: 8, h: 2 },
  },
  'WINE-SET-6': {
    sku: 'WINE-SET-6', name: 'Crystal Wine Glass Set (6-piece)', category: 'Home & Kitchen',
    unit_price: 94.99, weight_kg: 2.8, fragility: 'high', returnable: true,
    return_window_days: 14, warranty_months: 0, avg_rating: 4.5, stock_level: 67,
    reorder_point: 15, supplier: 'GlassArt Ltd', dimensions_cm: { l: 30, w: 20, h: 25 },
  },
};

// ═══ CUSTOMER DATABASE ═══
export const CUSTOMER_DATABASE: Record<string, CustomerProfile> = {
  'C-8821': {
    customer_id: 'C-8821', name: 'Sarah Mitchell', email: 'sarah.mitchell@email.com',
    tier: 'Gold', account_age_months: 18, lifetime_value: 2400, purchase_frequency: 2.3,
    claims_history: [], fraud_risk_score: 8, preferred_language: 'en', channel_type: 'web',
  },
  'C-44201': {
    customer_id: 'C-44201', name: 'JDoe_99', email: 'jdoe99@tempmail.com',
    tier: 'Standard', account_age_months: 0.75, lifetime_value: 389.99, purchase_frequency: 4.0,
    claims_history: [{ claim_id: 'CLM-8810', type: 'stolen', date: '2025-02-01', outcome: 'approved', amount: 89.99 }],
    fraud_risk_score: 72, preferred_language: 'en', channel_type: 'web',
  },
  'C-15540': {
    customer_id: 'C-15540', name: 'Marcus Chen', email: 'marcus.chen@work.com',
    tier: 'Silver', account_age_months: 8, lifetime_value: 890, purchase_frequency: 1.5,
    claims_history: [{ claim_id: 'CLM-6620', type: 'return', date: '2024-11-15', outcome: 'approved', amount: 45.00 }],
    fraud_risk_score: 22, preferred_language: 'en', channel_type: 'mobile',
  },
  'C-30102': {
    customer_id: 'C-30102', name: 'Elena Vasquez', email: 'elena.vasquez@gmail.com',
    tier: 'Standard', account_age_months: 4, lifetime_value: 320, purchase_frequency: 0.8,
    claims_history: [], fraud_risk_score: 15, preferred_language: 'en', channel_type: 'web',
  },
  'C-10055': {
    customer_id: 'C-10055', name: 'Priya Sharma', email: 'priya.sharma@corporate.co.uk',
    tier: 'Platinum', account_age_months: 36, lifetime_value: 8750, purchase_frequency: 3.1,
    claims_history: [
      { claim_id: 'CLM-2210', type: 'late', date: '2024-06-20', outcome: 'approved', amount: 25.00 },
    ],
    fraud_risk_score: 3, preferred_language: 'en', channel_type: 'web',
  },
  'C-22340': {
    customer_id: 'C-22340', name: 'Tom Griffiths', email: 'tom.g@outlook.com',
    tier: 'Silver', account_age_months: 14, lifetime_value: 1150, purchase_frequency: 1.8,
    claims_history: [
      { claim_id: 'CLM-4401', type: 'damaged', date: '2024-09-10', outcome: 'approved', amount: 89.99 },
      { claim_id: 'CLM-5502', type: 'return', date: '2024-12-01', outcome: 'approved', amount: 34.99 },
    ],
    fraud_risk_score: 18, preferred_language: 'en', channel_type: 'mobile',
  },
  'C-55010': {
    customer_id: 'C-55010', name: 'Aisha Okafor', email: 'aisha.ok@yahoo.com',
    tier: 'Gold', account_age_months: 24, lifetime_value: 3200, purchase_frequency: 2.7,
    claims_history: [], fraud_risk_score: 5, preferred_language: 'en', channel_type: 'web',
  },
  'C-60033': {
    customer_id: 'C-60033', name: 'FastBuyer_23', email: 'buyer23@protonmail.com',
    tier: 'Standard', account_age_months: 1.5, lifetime_value: 1249.97, purchase_frequency: 6.0,
    claims_history: [
      { claim_id: 'CLM-9901', type: 'stolen', date: '2025-01-15', outcome: 'approved', amount: 299.99 },
      { claim_id: 'CLM-9920', type: 'stolen', date: '2025-01-28', outcome: 'approved', amount: 449.99 },
    ],
    fraud_risk_score: 89, preferred_language: 'en', channel_type: 'web',
  },
  'C-71200': {
    customer_id: 'C-71200', name: 'Hannah Williams', email: 'hannah.w@university.ac.uk',
    tier: 'Standard', account_age_months: 6, lifetime_value: 245, purchase_frequency: 0.5,
    claims_history: [], fraud_risk_score: 10, preferred_language: 'en', channel_type: 'mobile',
  },
  'C-88445': {
    customer_id: 'C-88445', name: 'Robert Kingsley', email: 'r.kingsley@kingsley-law.co.uk',
    tier: 'Platinum', account_age_months: 48, lifetime_value: 12400, purchase_frequency: 4.2,
    claims_history: [
      { claim_id: 'CLM-1100', type: 'wrong_item', date: '2024-03-05', outcome: 'approved', amount: 189.99 },
    ],
    fraud_risk_score: 2, preferred_language: 'en', channel_type: 'web',
  },
  'C-33200': {
    customer_id: 'C-33200', name: 'Nina Petrov', email: 'nina.p@design.studio',
    tier: 'Gold', account_age_months: 20, lifetime_value: 4100, purchase_frequency: 2.0,
    claims_history: [], fraud_risk_score: 6, preferred_language: 'en', channel_type: 'web',
  },
  'C-45600': {
    customer_id: 'C-45600', name: 'David Kim', email: 'david.kim@tech.io',
    tier: 'Silver', account_age_months: 10, lifetime_value: 780, purchase_frequency: 1.2,
    claims_history: [
      { claim_id: 'CLM-7700', type: 'late', date: '2024-08-15', outcome: 'approved', amount: 15.00 },
    ],
    fraud_risk_score: 12, preferred_language: 'en', channel_type: 'web',
  },
};

// ═══ ORDER DATABASE ═══
export const ORDER_DATABASE: Record<string, Order> = {
  'ORD-55412': {
    order_id: 'ORD-55412', customer_id: 'C-8821',
    items: [{ sku: 'SPK-PRO-400', name: 'ProSound Wireless Speaker', quantity: 1, unit_price: 149.99, category: 'Electronics', fragility: 'medium', returnable: true, weight_kg: 1.2 }],
    total_value: 149.99, order_date: '2025-02-08', payment_method: 'Visa ending 4821',
    shipping_method: 'express', promised_delivery_date: '2025-02-10', status: 'delivered',
    tracking_id: 'SWF-998871', warehouse_origin: 'London-E14',
    carrier_handoff_timestamp: '2025-02-08T16:30:00Z', auto_refund_threshold: 200,
  },
  'ORD-62201': {
    order_id: 'ORD-62201', customer_id: 'C-44201',
    items: [{ sku: 'HP-ELITE-500', name: 'EliteSound Noise-Cancelling Headphones', quantity: 1, unit_price: 389.99, category: 'Electronics', fragility: 'medium', returnable: true, weight_kg: 0.4 }],
    total_value: 389.99, order_date: '2025-02-09', payment_method: 'Prepaid Visa ending 1002',
    shipping_method: 'next_day', promised_delivery_date: '2025-02-10', status: 'delivered',
    tracking_id: 'SWF-001129', warehouse_origin: 'London-E14',
    carrier_handoff_timestamp: '2025-02-09T14:00:00Z', auto_refund_threshold: 200,
  },
  'ORD-58330': {
    order_id: 'ORD-58330', customer_id: 'C-15540',
    items: [{ sku: 'CRM-MUG-SET', name: 'Artisan Ceramic Mug Set (6-piece)', quantity: 1, unit_price: 79.99, category: 'Home & Kitchen', fragility: 'high', returnable: true, weight_kg: 3.8 }],
    total_value: 79.99, order_date: '2025-02-07', payment_method: 'Mastercard ending 7712',
    shipping_method: 'standard', promised_delivery_date: '2025-02-11', status: 'delivered',
    tracking_id: 'SWF-771204', warehouse_origin: 'Birmingham-B1',
    carrier_handoff_timestamp: '2025-02-07T11:00:00Z', auto_refund_threshold: 200,
  },
  'ORD-70145': {
    order_id: 'ORD-70145', customer_id: 'C-30102',
    items: [{ sku: 'DRESS-SLK-M', name: 'Silk Evening Dress (M)', quantity: 1, unit_price: 189.99, category: 'Fashion', fragility: 'none', returnable: true, weight_kg: 0.4 }],
    total_value: 189.99, order_date: '2025-02-12', payment_method: 'PayPal',
    shipping_method: 'standard', promised_delivery_date: '2025-02-16', status: 'delivered',
    tracking_id: 'SWF-330221', warehouse_origin: 'Manchester-M1',
    carrier_handoff_timestamp: '2025-02-12T09:00:00Z', auto_refund_threshold: 200,
  },
  'ORD-81003': {
    order_id: 'ORD-81003', customer_id: 'C-10055',
    items: [
      { sku: 'LAP-ULT-15', name: 'UltraBook Pro 15" Laptop', quantity: 1, unit_price: 1299.99, category: 'Electronics', fragility: 'high', returnable: true, weight_kg: 1.8 },
      { sku: 'PHONE-CASE-U', name: 'Universal Premium Phone Case', quantity: 2, unit_price: 24.99, category: 'Accessories', fragility: 'none', returnable: true, weight_kg: 0.08 },
    ],
    total_value: 1349.97, order_date: '2025-02-10', payment_method: 'Amex ending 9001',
    shipping_method: 'next_day', promised_delivery_date: '2025-02-11', status: 'delivered',
    tracking_id: 'SWF-550088', warehouse_origin: 'London-E14',
    carrier_handoff_timestamp: '2025-02-10T15:00:00Z', auto_refund_threshold: 500,
  },
  // Additional order history for richer database
  'ORD-41220': {
    order_id: 'ORD-41220', customer_id: 'C-8821',
    items: [{ sku: 'BLND-PRO-3', name: 'NutriBlend Pro Blender', quantity: 1, unit_price: 129.99, category: 'Home & Kitchen', fragility: 'medium', returnable: true, weight_kg: 4.2 }],
    total_value: 129.99, order_date: '2024-11-15', payment_method: 'Visa ending 4821',
    shipping_method: 'standard', promised_delivery_date: '2024-11-19', status: 'delivered',
    tracking_id: 'SWF-772100', warehouse_origin: 'London-E14',
    carrier_handoff_timestamp: '2024-11-15T10:00:00Z', auto_refund_threshold: 200,
  },
  'ORD-43310': {
    order_id: 'ORD-43310', customer_id: 'C-10055',
    items: [{ sku: 'WINE-SET-6', name: 'Crystal Wine Glass Set (6-piece)', quantity: 1, unit_price: 94.99, category: 'Home & Kitchen', fragility: 'high', returnable: true, weight_kg: 2.8 }],
    total_value: 94.99, order_date: '2024-12-20', payment_method: 'Amex ending 9001',
    shipping_method: 'express', promised_delivery_date: '2024-12-22', status: 'delivered',
    tracking_id: 'SWF-445501', warehouse_origin: 'London-E14',
    carrier_handoff_timestamp: '2024-12-20T14:00:00Z', auto_refund_threshold: 500,
  },
  'ORD-50112': {
    order_id: 'ORD-50112', customer_id: 'C-55010',
    items: [{ sku: 'CAM-DSLR-200', name: 'ProShot DSLR Camera Kit', quantity: 1, unit_price: 849.99, category: 'Electronics', fragility: 'high', returnable: true, weight_kg: 2.1 }],
    total_value: 849.99, order_date: '2025-01-22', payment_method: 'Visa ending 3344',
    shipping_method: 'express', promised_delivery_date: '2025-01-24', status: 'delivered',
    tracking_id: 'SWF-660102', warehouse_origin: 'London-E14',
    carrier_handoff_timestamp: '2025-01-22T13:00:00Z', auto_refund_threshold: 300,
  },
};

// ═══ COMPANY POLICIES ═══
export interface PolicyRule {
  id: string;
  category: string;
  rule: string;
  threshold?: number;
  auto_approve: boolean;
}

export const TECHMART_POLICIES: PolicyRule[] = [
  { id: 'POL-001', category: 'Returns', rule: 'Standard return window is 30 days for electronics, 14 days for other categories', auto_approve: true },
  { id: 'POL-002', category: 'Returns', rule: 'Items must be unopened for full refund; opened items receive 85% refund', auto_approve: true },
  { id: 'POL-003', category: 'Returns', rule: 'Non-returnable items (perfume, personalised) cannot be returned unless defective', auto_approve: false },
  { id: 'POL-004', category: 'Refunds', rule: 'Orders under auto_refund_threshold are auto-approved without manager review', auto_approve: true },
  { id: 'POL-005', category: 'Refunds', rule: 'Orders over auto_refund_threshold require manager approval (max 48h)', auto_approve: false },
  { id: 'POL-006', category: 'Replacement', rule: 'Replacement shipped same day if in stock, otherwise refund offered', auto_approve: true },
  { id: 'POL-007', category: 'Compensation', rule: 'Goodwill credit capped at 10% of order value for standard customers', auto_approve: true },
  { id: 'POL-008', category: 'Compensation', rule: 'Gold/Platinum customers may receive up to 15% goodwill credit', auto_approve: true },
  { id: 'POL-009', category: 'Fraud', rule: 'Accounts with fraud_risk_score > 60 require additional verification for claims', auto_approve: false },
  { id: 'POL-010', category: 'Fraud', rule: 'Multiple stolen-package claims within 60 days triggers mandatory police report', auto_approve: false },
  { id: 'POL-011', category: 'Stolen', rule: 'First-time stolen claims from low-risk customers: instant replacement if under threshold', auto_approve: true },
  { id: 'POL-012', category: 'Stolen', rule: 'Repeat stolen claims: refund held pending investigation (7 business days)', auto_approve: false },
  { id: 'POL-013', category: 'Damaged', rule: 'Transit damage on fragile items: automatic replacement + carrier damage claim', auto_approve: true },
  { id: 'POL-014', category: 'Damaged', rule: 'Customer must provide photos of damage for claims over £100', auto_approve: false },
  { id: 'POL-015', category: 'Wrong Item', rule: 'Wrong item: ship correct item immediately, return label for wrong item', auto_approve: true },
  { id: 'POL-016', category: 'Late', rule: 'Delivery >2 days past promised date: automatic £10 credit for standard, £25 for premium', auto_approve: true },
  { id: 'POL-017', category: 'Late', rule: 'SLA breach on next-day delivery: full shipping cost refund + £15 credit', auto_approve: true },
  { id: 'POL-018', category: 'Escalation', rule: 'Claims over £1000 always escalated to senior resolution team', auto_approve: false },
];

// ═══ INVENTORY STATUS ═══
export interface InventoryRecord {
  sku: string;
  warehouse: string;
  quantity_available: number;
  quantity_reserved: number;
  next_restock_date: string | null;
  last_audit_date: string;
}

export const INVENTORY: InventoryRecord[] = [
  { sku: 'SPK-PRO-400', warehouse: 'London-E14', quantity_available: 198, quantity_reserved: 12, next_restock_date: null, last_audit_date: '2025-02-15' },
  { sku: 'SPK-PRO-400', warehouse: 'Birmingham-B1', quantity_available: 144, quantity_reserved: 8, next_restock_date: null, last_audit_date: '2025-02-15' },
  { sku: 'HP-ELITE-500', warehouse: 'London-E14', quantity_available: 78, quantity_reserved: 5, next_restock_date: null, last_audit_date: '2025-02-15' },
  { sku: 'HP-ELITE-500', warehouse: 'Manchester-M1', quantity_available: 50, quantity_reserved: 3, next_restock_date: null, last_audit_date: '2025-02-15' },
  { sku: 'CRM-MUG-SET', warehouse: 'Birmingham-B1', quantity_available: 42, quantity_reserved: 2, next_restock_date: '2025-03-01', last_audit_date: '2025-02-15' },
  { sku: 'LAP-ULT-15', warehouse: 'London-E14', quantity_available: 31, quantity_reserved: 4, next_restock_date: null, last_audit_date: '2025-02-15' },
  { sku: 'LAP-ULT-15', warehouse: 'Manchester-M1', quantity_available: 25, quantity_reserved: 2, next_restock_date: null, last_audit_date: '2025-02-15' },
  { sku: 'CAM-DSLR-200', warehouse: 'London-E14', quantity_available: 18, quantity_reserved: 1, next_restock_date: '2025-03-10', last_audit_date: '2025-02-15' },
  { sku: 'DRESS-SLK-M', warehouse: 'Manchester-M1', quantity_available: 22, quantity_reserved: 0, next_restock_date: null, last_audit_date: '2025-02-15' },
  { sku: 'FIT-WATCH-X', warehouse: 'London-E14', quantity_available: 310, quantity_reserved: 15, next_restock_date: null, last_audit_date: '2025-02-15' },
  { sku: 'WINE-SET-6', warehouse: 'London-E14', quantity_available: 35, quantity_reserved: 2, next_restock_date: null, last_audit_date: '2025-02-15' },
  { sku: 'GUIT-ACST-1', warehouse: 'Birmingham-B1', quantity_available: 12, quantity_reserved: 1, next_restock_date: '2025-03-15', last_audit_date: '2025-02-15' },
];

// ═══ FINANCIAL LEDGER ═══
export interface FinancialRecord {
  transaction_id: string;
  order_id: string;
  type: 'sale' | 'refund' | 'credit' | 'chargeback' | 'carrier_claim';
  amount: number;
  date: string;
  status: 'completed' | 'pending' | 'disputed';
  notes: string;
}

export const FINANCIAL_LEDGER: FinancialRecord[] = [
  { transaction_id: 'TXN-100201', order_id: 'ORD-55412', type: 'sale', amount: 149.99, date: '2025-02-08', status: 'completed', notes: 'Standard sale' },
  { transaction_id: 'TXN-100305', order_id: 'ORD-62201', type: 'sale', amount: 389.99, date: '2025-02-09', status: 'completed', notes: 'Standard sale' },
  { transaction_id: 'TXN-100112', order_id: 'ORD-58330', type: 'sale', amount: 79.99, date: '2025-02-07', status: 'completed', notes: 'Standard sale' },
  { transaction_id: 'TXN-100410', order_id: 'ORD-70145', type: 'sale', amount: 189.99, date: '2025-02-12', status: 'completed', notes: 'Standard sale' },
  { transaction_id: 'TXN-100520', order_id: 'ORD-81003', type: 'sale', amount: 1349.97, date: '2025-02-10', status: 'completed', notes: 'Multi-item order' },
  // Previous refund for JDoe
  { transaction_id: 'TXN-098810', order_id: 'ORD-59100', type: 'refund', amount: 89.99, date: '2025-02-03', status: 'completed', notes: 'Stolen package claim - approved (first claim)' },
];

// ═══ QUERY FUNCTIONS ═══
export function lookupCustomer(customerId: string): CustomerProfile | null {
  return CUSTOMER_DATABASE[customerId] ?? null;
}

export function lookupOrder(orderId: string): Order | null {
  return ORDER_DATABASE[orderId] ?? null;
}

export function getCustomerOrders(customerId: string): Order[] {
  return Object.values(ORDER_DATABASE).filter(o => o.customer_id === customerId);
}

export function getProduct(sku: string): Product | null {
  return PRODUCT_CATALOG[sku] ?? null;
}

export function checkInventory(sku: string, warehouse?: string): InventoryRecord[] {
  return INVENTORY.filter(r => r.sku === sku && (!warehouse || r.warehouse === warehouse));
}

export function getApplicablePolicies(category: string): PolicyRule[] {
  return TECHMART_POLICIES.filter(p => p.category === category);
}

export function getCustomerFinancials(orderId: string): FinancialRecord[] {
  return FINANCIAL_LEDGER.filter(f => f.order_id === orderId);
}

export function calculateFraudIndicators(customer: CustomerProfile): {
  risk_level: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  flags: string[];
} {
  const flags: string[] = [];
  if (customer.fraud_risk_score > 60) flags.push('High fraud risk score');
  if (customer.account_age_months < 2) flags.push('Very new account');
  if (customer.purchase_frequency > 3 && customer.account_age_months < 3) flags.push('Unusual purchase velocity for new account');
  if (customer.claims_history.filter(c => c.type === 'stolen').length >= 2) flags.push('Multiple stolen-package claims');
  if (customer.claims_history.length > 0 && customer.account_age_months < 2) flags.push('Claims on very new account');

  const score = customer.fraud_risk_score;
  const risk_level = score > 75 ? 'CRITICAL' : score > 50 ? 'HIGH' : score > 25 ? 'MEDIUM' : 'LOW';

  return { risk_level, flags };
}
