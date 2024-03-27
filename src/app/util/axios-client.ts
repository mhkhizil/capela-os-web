import axios, { AxiosError, AxiosHeaders, AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";

export abstract class AxiosCustomClient {
  protected instance: AxiosInstance | undefined;

  protected createInstance() {
    this.instance = axios.create({
      baseURL: "http://13.251.167.3:8000/",
      headers: {
        "Content-Type": "application/json",
        
      },
      
    });
    this.initInterceptor();
    return this.instance;
  }

  private initInterceptor() {
    this.instance?.interceptors.response.use(this.handleResponse,this.handleError);
    //ToDo:implement refresh token here
    this.instance?.interceptors.request.use((config: any) => {
      // const token = localStorage.getItem("capellaToken");
      // if (token) {
      //   config.headers = {
      //     Authorization: `Bearer ${token}`,
      //   };
      // }
      
      
      return config;
    });
  }

  private handleResponse = ({ data }: AxiosResponse) => data;
  private handleError = (error: AxiosError) => Promise.reject(error);
}
