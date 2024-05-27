import { HttpClient } from "@/app/util/httpClient";
import { HttpRequestDto, HttpResponseDto } from "../dto/httpRequestDto";
import { AssetEndpoint, BaseUrl } from "../../constants/apiEndpoints";

export class ExchangePairRepository{
    protected httpClient: HttpClient = new HttpClient();

    public async get<T>(
        props:any
    ):Promise<HttpResponseDto<T>>{
        const url:string=`${BaseUrl}/${AssetEndpoint.getAsset}`;
        const reqestDto=new HttpRequestDto(url,null,null)
        return this.httpClient.get(reqestDto,true)
    }
}