import { HttpClient } from "@/app/util/httpClient";
import { HttpRequestDto, HttpResponseDto } from "../dto/httpRequestDto";
import { ExchangePair, BaseUrl } from "../../constants/apiEndpoints";
import { exchangeCreateData, exchangeUpdateData } from "../dto/exchangePairDto";

export class ExchangePairRepository{
    protected httpClient: HttpClient = new HttpClient();

    public async get<T>(
        props:any
    ):Promise<HttpResponseDto<T>>{
        const url:string=`${BaseUrl}/${ExchangePair.getExchangePair}`;
        const params = {
            timezone: props.timezone,
          };
        const reqestDto=new HttpRequestDto(url,params,null);
  
     
      
        return this.httpClient.get(reqestDto,true)
   
        
    }
    public async getSingleExchangePair<T>(
        id:string
    ):Promise<HttpResponseDto<T>>{
        const url:string=`${BaseUrl}/${ExchangePair.getExchangePair}${id}`;
        // const params = {
        //     timezone: props.timezone,
        //   };
        const reqestDto=new HttpRequestDto(url,null,null);
        // console.log("from repo"+this.httpClient.get(reqestDto,true));
      
        return this.httpClient.get(reqestDto,true)
   
        
    }
    public async updateExchangePair<T>(
        id:string,
        data:exchangeUpdateData
    ):Promise<HttpResponseDto<T>>{
        const url:string=`${BaseUrl}/${ExchangePair.getExchangePair}${id}`;
        // const params = {
        //     timezone: props.timezone,
        //   };
        const reqestDto=new HttpRequestDto(url,null,data);
        console.log("from repo"+this.httpClient.put(reqestDto,true));
      
        return this.httpClient.put(reqestDto,true)
   
        
    }
    public async createExchangePair<T>(
       
        data:exchangeCreateData
    ):Promise<HttpResponseDto<T>>{
        const url:string=`${BaseUrl}/${ExchangePair.getExchangePair}`;
        // const params = {
        //     timezone: props.timezone,
        //   };
        const reqestDto=new HttpRequestDto(url,null,data);
        // console.log("from repo"+this.httpClient.post(reqestDto,true));
      
        return this.httpClient.post(reqestDto,true)
   
        
    }
    public async getRateUpdateList<T>(
        props:any
    ):Promise<HttpResponseDto<T>>{
        const url:string=`${BaseUrl}/${ExchangePair.getRateUpdateList}`;
        // const params = {
        //     timezone: props.timezone,
        //   };
        const reqestDto=new HttpRequestDto(url,null,null);
     
      
        return this.httpClient.get(reqestDto,true)
   
        
    }
}