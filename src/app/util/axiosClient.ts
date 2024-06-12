import axios, {
  AxiosError,
  AxiosHeaders,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
} from "axios";
import {  BaseUrl } from "../core/constants/apiEndpoints";



import { getServerSession } from "next-auth";
import { authOptions } from "@/server/auth";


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

  public createInstanceWithToken() {
    this.instance = axios.create({
      baseURL: BaseUrl,
      headers: {
        "Content-Type": "application/json",
      },
    });
    this.initInterceptorWithToken();
    return this.instance;
  }

  private initInterceptor() {
    this.instance?.interceptors.response.use(
      function (response) {
        
        return response;
      },
      this.handleError
    );
    
    this.instance?.interceptors.request.use(async(config: any) =>  {
      return config;
    });
  }

  private initInterceptorWithToken() {
    this.instance?.interceptors.response.use(
      function (response) {
        
        return response;
      },
      this.handleError
    );
    //ToDo:implement refresh token here
    this.instance?.interceptors.request.use(async(config: any) =>  {
      const userData=await getServerSession( authOptions);
      // console.log("axios token:"+JSON.stringify(userData))
      const token = userData?.user.token;
      if (token) {
        config.headers = {
          Authorization: `Bearer ${token}`,
        };
      }
      return config;
    });
    
  }

  // private async refreshToken(){
  //   const userData=await getServerSession( authOptions);
  //   const response=await axios.post(`${BaseUrl}/${AuthEndpoint.refreshToken}`,{
  //     headers:{
  //       "Content-Type": "application/json",
  //       "Authorization": `Bearer ${userData?.user?.token}`
  //     }
  //   })
  //   if(response?.status == 200){
  //     userData?.user.token = response.data
  //   }
  // }

  private handleResponse = ({ data }: AxiosResponse) => data;
  private handleError = (error: AxiosError) => Promise.reject(error);
}
