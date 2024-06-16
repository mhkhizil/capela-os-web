import { HttpClient } from "@/app/util/httpClient";
import { HttpRequestDto, HttpResponseDto } from "../dto/httpRequestDto";
import { ExchangePair, BaseUrl, ExchangeList } from "../../constants/apiEndpoints";

export class ExchangeListRepository{
    protected httpClient: HttpClient = new HttpClient();

    public async get<T>(
        
    ):Promise<HttpResponseDto<T>>{
        const url:string=`${BaseUrl}/${ExchangeList.getExchangeList}`;
        console.log(url);
        
        // const params = {
        //     timezone: props.timezone,
        //   };
        const reqestDto=new HttpRequestDto(url,null,null);
     
      
        return this.httpClient.get(reqestDto,true)
   
        
    }
    public async getSingleExchangePairList<T>(
        id:string
    ):Promise<HttpResponseDto<T>>{
        const url:string=`${BaseUrl}/${ExchangeList.getExchangeList}${id}`;
        console.log(url);
        
        // const params = {
        //     timezone: props.timezone,
        //   };
        const reqestDto=new HttpRequestDto(url,null,null);
     
      
        return this.httpClient.get(reqestDto,true)
   
        
    }
    // public async getRateUpdateList<T>(
    //     props:any
    // ):Promise<HttpResponseDto<T>>{
    //     const url:string=`${BaseUrl}/${ExchangePair.getRateUpdateList}`;
    //     // const params = {
    //     //     timezone: props.timezone,
    //     //   };
    //     const reqestDto=new HttpRequestDto(url,null,null);
     
      
    //     return this.httpClient.get(reqestDto,true)
   
        
    // }
}