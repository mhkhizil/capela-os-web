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
      return this.httpClient.post(reqestDto);
    }
 
   
  }
  