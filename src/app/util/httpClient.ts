import axios, { AxiosInstance, AxiosResponse } from "axios";
import {
  HttpRequestDto,
  HttpResponseDto,
} from "../core/data/dto/httpRequestDto";
import { AxiosCustomClient } from "./axiosClient";

export class HttpClient {
  protected client: AxiosCustomClient = new AxiosCustomClient();

  public async get<T>(
    httpDto: HttpRequestDto,
    useBearToken: boolean = false
  ): Promise<T> {
    if (!useBearToken) {
      const axiosInstance: AxiosInstance = this.client.createInstance();
      const response: AxiosResponse = await axiosInstance.get(
        `${httpDto.url}`,
        {
          params: httpDto.parameters,
        }
      );
      const httpClientResponse = new HttpResponseDto<T>(
        response.data,
        response.status
      );
      return httpClientResponse as T;
    } else {
      const axiosInstance: AxiosInstance =
        this.client.createInstanceWithToken();
      const response: AxiosResponse = await axiosInstance.get(
        `${httpDto.url}`,
        {
          params: httpDto.parameters,
        }
      );
      const httpClientResponse = new HttpResponseDto<T>(
        response.data,
        response.status
      );
      return httpClientResponse as T;
    }

    // return new HttpResponseDto(null, 500);
  }

  public async post<T>(
    httpDto: HttpRequestDto,
    useBearToken: boolean = false
  ): Promise<T> {
    if (!useBearToken) {
      const axiosInstance: AxiosInstance = this.client.createInstance();
      const response = await axiosInstance.post<T>(
        `${httpDto.url}`,
        JSON.stringify(httpDto.body),
        {
          params: httpDto.parameters,
        }
      );
      const httpClientResponse = new HttpResponseDto<T>(
        response.data,
        response.status
      );
      return httpClientResponse as T;
    } else {
      const axiosInstance: AxiosInstance =
        this.client.createInstanceWithToken();
      const response = await axiosInstance.post<T>(
        `${httpDto.url}`,
        JSON.stringify(httpDto.body),
        {
          params: httpDto.parameters,
        }
      );
      const httpClientResponse = new HttpResponseDto<T>(
        response.data,
        response.status
      );
      return httpClientResponse as T;
    }

    // return new HttpResponseDto(null, 500);
  }

  public async put<T>(
    httpDto: HttpRequestDto,
    useBearToken: boolean = false
  ): Promise<T> {
    if (!useBearToken) {
      const axiosInstance: AxiosInstance = this.client.createInstance();
      const response = await axiosInstance.put<T>(
        `${httpDto.url}`,
        JSON.stringify(httpDto.body),
        {
          params: httpDto.parameters,
        }
      );
      const httpClientResponse = new HttpResponseDto<T>(
        response.data,
        response.status
      );
      return httpClientResponse as T;
    } else {
      const axiosInstance: AxiosInstance =
        this.client.createInstanceWithToken();
      const response = await axiosInstance.put<T>(
        `${httpDto.url}`,
        JSON.stringify(httpDto.body),
        {
          params: httpDto.parameters,
        }
      );
      const httpClientResponse = new HttpResponseDto<T>(
        response.data,
        response.status
      );
      return httpClientResponse as T;
    }
    // return new HttpResponseDto(null, 500);
  }
}
