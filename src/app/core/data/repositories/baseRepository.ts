import { AxiosRequestConfig } from "axios";
import { AxiosCustomClient } from "../../../util/axiosClient";
import { HttpRequestDto } from "../dto/httpRequestDto";

export abstract class BaseRepository<T> extends AxiosCustomClient {
  protected API_URL: string | undefined;

  public async get<T>(requestDto: HttpRequestDto): Promise<T> {
    const axiosInstance = this.createInstance();
    const response = await axiosInstance.get<T>(`${requestDto.url}`, {
      params: requestDto.parameters,
     
    },);
    console.log("httclient layer:"+JSON.stringify(response))
    return response as T;
  }

  public async post<T>(requestDto: HttpRequestDto): Promise<T> {
    const axiosInstance = this.createInstance();
    
    const response = await axiosInstance.post<T>(
      `${requestDto.url}`,
      JSON.stringify(requestDto.body),
      {
        params: requestDto.parameters,
      }
    );
    return response as T;
  }
}
