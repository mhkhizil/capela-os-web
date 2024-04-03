import {
    TermainalProps,
    TerminalApprovalProps,
    TerminalLoginProps,
  } from "../dto/terminalDto";
  import { HttpRequestDto, HttpResponseDto } from "../dto/httpRequestDto";
  import { HttpClient } from "@/app/util/httpClient";
  import {
    AuthEndpoint,
    BaseUrl,
    SsidEndpoints,
    TerminalEndpoint,
  } from "../../constants/apiEndpoints";
  import { AxiosResponse } from "axios";
import { SsidInputProps } from "../dto/ssidDto";
  
  export class SsidRepository {
    protected httpClient: HttpClient = new HttpClient();
    public async GetSsidDetails<T>(
      props: SsidInputProps
    ): Promise<HttpResponseDto<T>> {
      const url: string = `${BaseUrl}/${SsidEndpoints.getSsidDetails}`;
      const params = {
        ssid: props.ssid,
      };
      const reqestDto = new HttpRequestDto(url, params, null);
      console.log("req DTo"+reqestDto);
      
      return this.httpClient.get(reqestDto);
    }
 
    // public async Test(): Promise<any> {
    //   // const url: string = "http://127.0.0.1:8000/test_server";
    //   const url: string = "http://localhost:3000/api/v1";
    //   const body = {
    //     phone:"1234555",
    //     password:"1234567"
    //   };
    //   const reqestDto = new HttpRequestDto(url, null, body);
    //   return this.httpClient.post(reqestDto);
    // }
  }
  