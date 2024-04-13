import axios, {
  AxiosError,
  AxiosHeaders,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
} from "axios";
import { BaseUrl } from "../core/constants/apiEndpoints";
import { HttpRequestDto } from "../core/data/dto/httpRequestDto";
import { getServerSession } from "next-auth";

export class AxiosCustomClient {
  protected instance: AxiosInstance | undefined;

  public createInstance() {
    this.instance = axios.create({
      baseURL: BaseUrl,
      headers: {
        "Content-Type": "application/json",
      },
    });
    this.initInterceptor();
    return this.instance;
  }

  private initInterceptor() {
    this.instance?.interceptors.response.use(
      function (response) {
        
        return response;
      },
      this.handleError
    );
    //ToDo:implement refresh token here
    this.instance?.interceptors.request.use(async(config: any) =>  {
      const userData=await getServerSession();

      const token = userData?.user.token;
      if (token) {
        config.headers = {
          Authorization: `Bearer ${token}`,
        };
      }
      return config;
    });
  }

  

  private handleResponse = ({ data }: AxiosResponse) => data;
  private handleError = (error: AxiosError) => Promise.reject(error);
}
