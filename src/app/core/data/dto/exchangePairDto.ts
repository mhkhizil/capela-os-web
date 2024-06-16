export type exchangePair = {
  id: number;
  base_security_id: number;
  quote_security_id: number;
  acom_margin: number;
  sequence: number;
  status: string;
  created_at: string | null;
  updated_at: string;
  base_security: {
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
    asset_category: {
          id: number,
          name: string,
          description: string,
          status: string,
          created_at: string,
          updated_at: string
        },
        asset_class: {
          id: number,
          name: string,
          description: string,
          status: string,
          created_at: string,
          updated_at: string
        },
        asset_type: {
          id: number,
          name: string,
          description: string,
          status: string,
          created_at: string,
          updated_at: string
        }
  };
  quote_security: {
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
    asset_category: {
          id: number,
          name: string,
          description: string,
          status: string,
          created_at: string,
          updated_at: string
        },
        asset_class: {
          id: number,
          name: string,
          description: string,
          status: string,
          created_at: string,
          updated_at: string
        },
        asset_type: {
          id: number,
          name: string,
          description: string,
          status: string,
          created_at: string,
          updated_at: string
        }
  };
};
export type exchangeUpdateData={
  acom_margin?: number ,
  sequence?: number
};
export type exchangeCreateData={
  base_security_id: number,
  quote_security_id: number,
  acom_margin: number ,
  sequence: number,
}
export type exchangeRateUpdate = {
  id: number;
  base_security_id: number;
  quote_security_id: number;
  acom_margin: number;
  sequence: number;
  status: string;
  created_at: string | null;
  updated_at: string;
  base_security: {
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
    asset_category: null;
    asset_class: string | null;
    asset_type: string | null;
  };
  quote_security: {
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
    asset_category: null;
    asset_class: string | null;
    asset_type: string | null;
  };
  trade_data: {
    title: string;
    message: string;
    previous_average: string | null;
    price_change_indicator: string;
    order_books: {
      ask_order: {
        exchange_rate: string;
        exchange_rate_display: string;
        quantity: string;
        quantity_display: string;
      };
      bid_order: {
        exchange_rate: string;
        exchange_rate_display: string;
        quantity: string;
        quantity_display: string;
      };
    };
    ohlc: {
      open: string;
      high: string;
      low: string;
      close: string;
      average: string;
    };
    trade_histories: [
      {
        id: 60568;
        transaction_number: string;
        traded_timestamp: string;
        traded_date: string;
        traded_time: string;
        exchange_pair_id: string;
        quantity: string;
        quantity_display: string;
        exchange_rate: string;
        exchange_rate_display: string;
      }
    ];
  };
};

export class exchangePairDto {
  exchangePairs: exchangePair[];
  totalRecordCount?: number;
  currentFilterdRecordCount?: number;
  constructor(
    exchangePairs: exchangePair[],
    totalRecordCount?: number,
    currentFilteredCount?: number
  ) {
    this.exchangePairs = exchangePairs;
    this.totalRecordCount = totalRecordCount;
    this.currentFilterdRecordCount = currentFilteredCount;
  }
}
