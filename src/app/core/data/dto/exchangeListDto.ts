import { exchangePair } from "./exchangePairDto";

export type exchangeList = {
  id: number;
  ssid_id: number;
  exchange_pair_id: number;
  asom_margin: number;
  abom_margin: number;
  exchange_pair: exchangePair;
  base_account: {
    id: number;
    account_number: string;
    account_number_display: string;
    account_description: string;
    branch_id: number;
    account_type_id: number;
    asset_id: number;
    status: string;
    balance: string;
    balance_display: string;
    available_balance: string;
    available_balance_display: string;
    hold_balance: string;
    hold_balance_display: string;
    bank_id: number;
    bank_account_type_id: number;
    bank_account_asset_id: number;
    bank_account_number: string;
  };
  quote_account: {
    id: number;
    account_number: string;
    account_number_display: string;
    account_description: string;
    branch_id: number;
    account_type_id: number;
    asset_id: number;
    status: string;
    balance: string;
    balance_display: string;
    available_balance: string;
    available_balance_display: string;
    hold_balance: string;
    hold_balance_display: string;
    bank_id: number;
    bank_account_type_id: number;
    bank_account_asset_id: number;
    bank_account_number: string;
  };
  lot_settings: [];
};
export type Setting= {
    id: number;
    cash_balance_amount_display: string|null;
    update_rate_amount_display: string|null;
  }
  export type exchangePairListUpdateData ={
    asom_margin?: number,
    abom_margin?: number,
    base_account_id?: number,
    quote_account_id?: number ,
    lot_settings?: lot_settings[]
  }
  export type lot_settings={
    id:number,
    cash_balance_amount: string |number,
    update_rate_amount: string |number
  }