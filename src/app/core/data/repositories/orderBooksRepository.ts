import { HttpClient } from "@/app/util/httpClient";
import { HttpRequestDto, HttpResponseDto } from "../dto/httpRequestDto";
import {  BaseUrl } from "../../constants/apiEndpoints";



export class OrderBooksRepository{
    protected httpClient: HttpClient = new HttpClient();

    public async getAll<T>(
        
    ):Promise<HttpResponseDto<T>>{
        const url:string=`${BaseUrl}/`;
        const reqestDto=new HttpRequestDto(url,null,null)
        console.log(reqestDto.body)
        return this.httpClient.get(reqestDto,true)
    }
    public async getById<T>(
        id:string
    ):Promise<HttpResponseDto<T>>{
        const url:string=`${BaseUrl}/`;
        const reqestDto=new HttpRequestDto(url,{id:id},null)
        console.log(reqestDto.body)
        return this.httpClient.get(reqestDto,true)
    }
    public async update<T>(
        id:string,
        data:any
    ):Promise<HttpResponseDto<T>>{
        const url:string=`${BaseUrl}/`;
        const reqestDto=new HttpRequestDto(url,{id:id},null)
        console.log(reqestDto.body)
        return this.httpClient.get(reqestDto,true)
    }

}