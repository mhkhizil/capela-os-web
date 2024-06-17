export type Order = {
  id: number;
  document_no: string;
  date: string;
  exchange_pair_id: number;
  listed_rate: string;
  listed_rate_display: string;
  submitted_rate: string;
  submitted_rate_display: string;
  quantity: string;
  quantity_display: string;
  traded_quantity: string;
  traded_quantity_display: string;
  hold_quantity: any;
  hold_quantity_display: any;
  available_quantity: string;
  available_quantity_display: string;
  side: number;
  side_display: string;
  from_source: number;
  from_source_display: string;
  status: string;
  version: string;
};

export type OrderListFilter={
    limit?:number,
    start?:number,
    precise?:boolean,
    exchange_pair_id?:number,
    order_book_number?:string,
    side?:"--" | "bid" | "ask" | null,
    quantity?:number,
    min_listed_rate?:number,
    max_list_rated?:number,
    max_quantity?:number,
    available_quantity?:number,
    status?:"--" | "listed" | "on_hold" | "traded" | "cancel" | null
}

export type OrderBooksRateUpdateResponseSchema={
    bidList:Order[],
    askList:Order[],
}

export type createExchangeRateSchema={
  exchange_pair_id:number,
  side:"bid" | "ask",
  rate:number
}