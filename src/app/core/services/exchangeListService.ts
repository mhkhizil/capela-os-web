import { AxiosError } from "axios";
import { exchangeSecurity } from "../data/dto/assetDto";
import { HttpResponseDto } from "../data/dto/httpRequestDto";
import { AssetRepository } from "../data/repositories/assetRepository";
import { ExchangePairRepository } from "../data/repositories/exchangePairRepository";
import { exchangePair, exchangeRateUpdate } from "../data/dto/exchangePairDto";
import { ExchangeListRepository } from "../data/repositories/exchangeListRepository";
import { exchangeList, exchangePairListUpdateData } from "../data/dto/exchangeListDto";

export class ExchangeListService {
  private repository: ExchangeListRepository = new ExchangeListRepository();
  constructor() {}

  public async getAll(): Promise<exchangeList[] | null | AxiosError> {
    // const params = {
    //   timezone: timezone,
    // };

    try {
      const response: HttpResponseDto<{
        title: string;
        message: string;
        exchange_pair_listings: exchangeList[];
      }> = await this.repository.get();
      if (response.status == 200) {
        const result: exchangeList[] | null =
          response.body?.exchange_pair_listings || null;
        return result;
      }
      return null;
    } catch (error) {
      const axiosError = error as AxiosError;
      return axiosError;
    }
  }
  public async getSingleExchangePairList(
    id: string
  ): Promise<exchangeList | null | AxiosError> {
    // const params = {
    //   timezone: timezone,
    // };

    try {
      const response: HttpResponseDto<{
        title: string;
        message: string;
        exchange_pair_listing: exchangeList;
      }> = await this.repository.getSingleExchangePairList(id);
      if (response.status == 200) {
        const result: exchangeList | null =
          response.body?.exchange_pair_listing || null;
        return result;
      }
      return null;
    } catch (error) {
      const axiosError = error as AxiosError;
      return axiosError;
    }
  }
  public async updateExchangeList(
    id: string,
    data:exchangePairListUpdateData
    // timezone: string
  ): Promise<exchangePairListUpdateData | null | AxiosError> {
    // const params = {
    //   timezone: timezone,
    // };
    // console.log("from service----" + id +data?.sequence);
    try {
      const response: HttpResponseDto<{
        title: string;
        message: string;
        exchange_pair: exchangePairListUpdateData;
      }> = await this.repository.updateExchangeList(id,data);
     console.log("from service"+response.body?.message);
     
      if (response.status == 200) {
  

        const result: exchangePairListUpdateData | null =
          response.body?.exchange_pair || null;
        return result;
      }
      return null;
    } catch (error) {
      const axiosError = error as AxiosError;
      return axiosError;
    }
  }
  // public async getAllRateUpdateList(

  // ): Promise<exchangePair[] | null | AxiosError> {
  //   // const params = {
  //   //   timezone: timezone,
  //   // };

  //   try {
  //     const response: HttpResponseDto<{
  //       title: string;
  //       message: string;
  //       exchange_pairs: exchangeRateUpdate[];
  //     }> = await this.repository.getRateUpdateList(null);
  //     if (response.status == 200) {
  //       const result: exchangePair[] | null =
  //         response.body?.exchange_pairs || null;
  //       return result;
  //     }
  //     return null;
  //   } catch (error) {
  //     const axiosError = error as AxiosError;
  //     return axiosError;
  //   }
  // }
}
