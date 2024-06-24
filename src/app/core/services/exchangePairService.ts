import { AxiosError } from "axios";
import { exchangeSecurity } from "../data/dto/assetDto";
import { HttpResponseDto } from "../data/dto/httpRequestDto";
import { AssetRepository } from "../data/repositories/assetRepository";
import { ExchangePairRepository } from "../data/repositories/exchangePairRepository";
import { exchangeCreateData, exchangePair, exchangeRateUpdate, exchangeUpdateData } from "../data/dto/exchangePairDto";

export class ExchangePairService {
  private repository: ExchangePairRepository = new ExchangePairRepository();
  constructor() {}

  public async getAll(
    timezone: string
  ): Promise<exchangePair[] | null | AxiosError> {
    const params = {
      timezone: timezone,
    };

    try {
      const response: HttpResponseDto<{
        title: string;
        message: string;
        exchange_pairs: exchangePair[];
      }> = await this.repository.get(params);
      if (response.status == 200) {
        const result: exchangePair[] | null =
          response.body?.exchange_pairs || null;
        return result;
      }
      return null;
    } catch (error) {
      const axiosError = error as AxiosError;
      return axiosError;
    }
  }
  public async getSingleExchangePair(
    id: string
    // timezone: string
  ): Promise<exchangePair | null | AxiosError> {
    // const params = {
    //   timezone: timezone,
    // };

    try {
      const response: HttpResponseDto<{
        title: string;
        message: string;
        exchange_pair: exchangePair;
      }> = await this.repository.getSingleExchangePair(id);
      if (response.status == 200) {
        // console.log("from service" + id + response?.body?.exchange_pair);

        const result: exchangePair | null =
          response.body?.exchange_pair || null;
        return result;
      }
      return null;
    } catch (error) {
      const axiosError = error as AxiosError;
      return axiosError;
    }
  }
  public async updateExchangePair(
    id: string,
    data:exchangeUpdateData
    // timezone: string
  ): Promise<exchangePair | null | AxiosError> {
    // const params = {
    //   timezone: timezone,
    // };
    console.log("from service----" + id +data?.sequence);
    try {
      const response: HttpResponseDto<{
        title: string;
        message: string;
        exchange_pair: exchangePair;
      }> = await this.repository.updateExchangePair(id,data);
     
      if (response.status == 200) {
  

        const result: exchangePair | null =
          response.body?.exchange_pair || null;
        return result;
      }
      return null;
    } catch (error) {
      const axiosError = error as AxiosError;
      return axiosError;
    }
  }
  public async createExchangePair(

    data:exchangeCreateData
    // timezone: string
  ): Promise<exchangePair | null | AxiosError> {
    // const params = {
    //   timezone: timezone,
    // };
    console.log("from service"+data?.sequence);
    try {
      const response: HttpResponseDto<{
        title: string;
        message: string;
        exchange_pair: exchangePair;
      }> = await this.repository.createExchangePair(data);
     
      if (response.status == 200) {
  

        const result: exchangePair | null =
          response.body?.exchange_pair || null;
        return result;
      }
      return null;
    } catch (error) {
      const axiosError = error as AxiosError;
      return axiosError;
    }
  }
  public async getAllRateUpdateList(): Promise<
  exchangeRateUpdate[] | null | AxiosError
  > {
    // const params = {
    //   timezone: timezone,
    // };

    try {
      const response: HttpResponseDto<{
        title: string;
        message: string;
        exchange_pairs: exchangeRateUpdate[];
      }> = await this.repository.getRateUpdateList(null);
      if (response.status == 200) {
        const result: exchangeRateUpdate[] | null =
          response.body?.exchange_pairs || null;
        return result;
      }
      return null;
    } catch (error) {
      const axiosError = error as AxiosError;
      return axiosError;
    }
  }
}
