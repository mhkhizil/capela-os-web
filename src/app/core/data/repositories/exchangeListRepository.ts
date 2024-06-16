import { HttpClient } from "@/app/util/httpClient";
import { HttpRequestDto, HttpResponseDto } from "../dto/httpRequestDto";
import { ExchangePair, BaseUrl, ExchangeList } from "../../constants/apiEndpoints";

export class ExchangeListRepository{
    protected httpClient: HttpClient = new HttpClient();

    public async get<T>(
        
    ):Promise<HttpResponseDto<T>>{
        const url:string=`${BaseUrl}/${ExchangeList.getExchangePair}`;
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