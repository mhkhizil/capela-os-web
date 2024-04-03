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
import { LoginProps } from "../dto/authDto";
  
  export class AuthRepository {
    protected httpClient: HttpClient = new HttpClient();
    public async Login<T>(
      props: LoginProps
    ): Promise<HttpResponseDto<T>> {
      const url: string = `${BaseUrl}/${AuthEndpoint.login}`;
      const body = {
        device_uuid:props.device_uuid,
        ssid: props.ssid,
        password:props.password
      };
      const reqestDto = new HttpRequestDto(url, null, body);
      console.log("req DTo"+reqestDto);
      console.log("from repo layerprop"+ body.device_uuid);
      
      
      return this.httpClient.post(reqestDto);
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
  