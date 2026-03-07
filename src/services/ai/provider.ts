import type {
  ClassificationResult,
  BlendProducts,
  ResolutionPath,
  ClaimLegitimacy,
  RelationshipValue,
  CustomerProfile,
  Order,
  TrackingData,
  AgentResponse,
} from '../../types';

export interface SessionContext {
  customer: CustomerProfile;
  order: Order;
  tracking: TrackingData;
  customerMessage: string;
}

export interface EcomAgentPayload {
  customer: CustomerProfile;
  order: Order;
  customerMessage: string;
}

export interface CourierAgentPayload {
  tracking: TrackingData;
  customerMessage: string;
  order: Order;
}

export interface NegotiationPayload {
  ownFindings: string;
  otherFindings: string;
  customerMessage: string;
  customer: CustomerProfile;
}

export interface NegotiationResponse {
  response: string;
  liability_view: string;
  claim_assessment: string;
  proposed_action: string;
  commitment: string;
}

export interface SynthesisPayload {
  ecomFindings: string;
  ecomNegotiation: string;
  courierFindings: string;
  courierNegotiation: string;
  customerMessage: string;
}

export interface ResolutionContext extends SessionContext {
  blendProducts: BlendProducts;
  legitimacy: ClaimLegitimacy;
  relationship: RelationshipValue;
  ecomCommitment: string;
  courierCommitment: string;
}

export interface AIProvider {
  classify(message: string, context: SessionContext): Promise<ClassificationResult>;
  runEcommerceAgent(payload: EcomAgentPayload): Promise<AgentResponse>;
  runCourierAgent(payload: CourierAgentPayload): Promise<AgentResponse>;
  negotiateEcom(payload: NegotiationPayload): Promise<NegotiationResponse>;
  negotiateCourier(payload: NegotiationPayload): Promise<NegotiationResponse>;
  synthesize(payload: SynthesisPayload): Promise<BlendProducts>;
  generateResolution(path: ResolutionPath, context: ResolutionContext): Promise<string>;
}
