export type exchangeSecurity = {
  id: number;
  asset_code: string;
  asset_name: string;
  asset_number: string;
  issuer: string;
  unit: string;
  sub_division: string;
  currency: string;
  icon: string;
  bureau_account_id: number;
  status: string;
  asset_category?: asset_category;
  asset_class?: asset_class;
  asset_type?: asset_type;
};
export type exchangeSecurityCreateSchema = {
  asset_type_id: number;
  security_code: string;
  security_name: string;
  security_number: string;
  issuer: string;
  unit: string;
  sub_division: string;
  currency: string | null;
  bureau_account_id: number | null;
};
export type asset_category = {
  id: number;
  name: string;
  description: null;
  status: string;
  created_at: null;
  updated_at: null;
};
export type asset_class = {
  id: number;
  name: string;
  description: null;
  status: string;
  created_at: null;
  updated_at: null;
};
export type asset_type = {
  id: number;
  name: string;
  description: null;
  status?: string;
  created_at?: null;
  updated_at?: null;
};

export class exchangeSecurtyDto {
  exchangeSecurities: exchangeSecurity[];
  totalRecordCount?: number;
  currentFilterdRecordCount?: number;
  constructor(
    exchangeSecurities: exchangeSecurity[],
    totalRecordCount?: number,
    currentFilteredCount?: number
  ) {
    this.exchangeSecurities = exchangeSecurities;
    this.totalRecordCount = totalRecordCount;
    this.currentFilterdRecordCount = currentFilteredCount;
  }
}
