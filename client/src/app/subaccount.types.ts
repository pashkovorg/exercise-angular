export type SubaccountState = 'OK' | 'CREATING' | 'CANCELED';

export interface Subaccount {
  id: string;
  displayName: string;
  region: string;
  state: SubaccountState;
  parentGlobalAccount: string;
  createdAt: string;
}

export interface Entitlement {
  service: string;
  plan: string;
  amount: number;
}

export interface SubaccountDetail extends Subaccount {
  entitlements: Entitlement[];
}

export interface ListResponse {
  items: Subaccount[];
  total: number;
}

export interface ListParams {
  state?: SubaccountState;
  region?: string;
}
