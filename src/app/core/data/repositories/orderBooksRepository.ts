import { HttpClient } from "@/app/util/httpClient";
import { HttpRequestDto, HttpResponseDto } from "../dto/httpRequestDto";
import { BaseUrl, OrderBooksEndpoint } from "../../constants/apiEndpoints";
import { OrderListFilter, createExchangeRateSchema } from "../dto/orderBookDto";

export class OrderBooksRepository {
  protected httpClient: HttpClient = new HttpClient();

  public async getAll<T>(): Promise<HttpResponseDto<T>> {
    const url: string = `${BaseUrl}/${OrderBooksEndpoint.getOrderBooks}`;
    const reqestDto = new HttpRequestDto(url, null, null);

    return this.httpClient.get(reqestDto, true);
  }
  public async getByFilter<T>(
    filter: OrderListFilter
  ): Promise<HttpResponseDto<T>> {
    const params = {
      ...filter,
    };

    const url: string = `${BaseUrl}/${OrderBooksEndpoint.getOrderBooks}/`;

    const reqestDto = new HttpRequestDto(url, params, null);

    return this.httpClient.get(reqestDto, true);
  }
  public async update<T>(id: string, data: any): Promise<HttpResponseDto<T>> {
    const url: string = `${BaseUrl}/`;
    const reqestDto = new HttpRequestDto(url, { id: id }, null);

    return this.httpClient.get(reqestDto, true);
  }

  public async createExchangeRate<T>(
    data: createExchangeRateSchema
  ): Promise<HttpResponseDto<T>> {
    const url: string = `${BaseUrl}/${OrderBooksEndpoint.updateExchangeRate}/`;
    const body = {
      ...data,
    };

    const reqestDto = new HttpRequestDto(url, null, body);

    return this.httpClient.post(reqestDto, true);
  }
}
