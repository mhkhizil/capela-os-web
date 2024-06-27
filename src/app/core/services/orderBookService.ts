import { AxiosError } from "axios";
import { exchangeSecurity } from "../data/dto/assetDto";
import { HttpResponseDto } from "../data/dto/httpRequestDto";
import { AssetRepository } from "../data/repositories/assetRepository";
import { OrderBooksRepository } from "../data/repositories/orderBooksRepository";
import { Order, OrderBooksRateUpdateResponseSchema, OrderListFilter, createExchangeRateSchema } from "../data/dto/orderBookDto";

export class OrderBookService {
  private repository: OrderBooksRepository = new OrderBooksRepository();
  constructor() {}

  public async getAll(): Promise<Order[] | null | AxiosError> {
    try {
      const response: HttpResponseDto<{
        title: string;
        message: string;
        order_books: Order[];
      }> = await this.repository.getAll();
      if (response.status == 200) {
        const result: Order[] | null = response.body?.order_books || null;
        return result;
      }
      return null;
    } catch (error) {
      const axiosError = error as AxiosError;
      return axiosError;
    }
  }

  public async getOrderListByFilter(
    filter: OrderListFilter
  ): Promise<Order[] | null | AxiosError> {
    try {
      const response: HttpResponseDto<{
        title: string;
        message: string;
        orders: Order[];
      }> = await this.repository.getByFilter(filter);
      if (response.status == 200) {
        const result: Order[] | null = response.body?.orders || null;
        return result;
      }
      return null;
    } catch (error) {
      const axiosError = error as AxiosError;
      return axiosError;
    }
  }

  public async getRateUpdateOrderListByPairId(
    id:number
  ): Promise<OrderBooksRateUpdateResponseSchema | null | AxiosError> {
    try {
    const bidFilter:OrderListFilter={
        limit:10,
        side:"bid",
        exchange_pair_id:id,
        status:"listed"
    }
    
      const bidList: HttpResponseDto<{
        title: string;
        message: string;
        orders: Order[];
      }> = await this.repository.getByFilter(bidFilter);

      const askFilter:OrderListFilter={
        limit:10,
        side:"ask",
        exchange_pair_id:id,
        status:"listed"
    }
      const askList: HttpResponseDto<{
        title: string;
        message: string;
        orders: Order[];
      }> = await this.repository.getByFilter(askFilter);

      return {askList:askList.body?.orders,bidList:bidList.body?.orders} as OrderBooksRateUpdateResponseSchema
      
    } catch (error) {
      const axiosError = error as AxiosError;
      // console.log("axios error occurs")
      return axiosError;
    }
  }

  public async createExchangeRate(data:createExchangeRateSchema): Promise<any | null | AxiosError> {
    try {
      const response: HttpResponseDto<{
        title: string;
        message: string;
        
      }> = await this.repository.createExchangeRate(data)
      
      if (response.status == 200) {
        const result: any = response.body || null;
        return result;
      }
      return null;
    } catch (error) {
      const axiosError = error as AxiosError;
      return axiosError;
    }
  }
}
