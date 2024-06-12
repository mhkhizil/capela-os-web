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
  TerminalEndpoint,
} from "../../constants/apiEndpoints";
import { AxiosResponse } from "axios";

export class TerminalRepository {
  protected httpClient: HttpClient = new HttpClient();
  public async GetTerminalStatus<T>(
    props: TermainalProps
  ): Promise<HttpResponseDto<T>> {
    const url: string = `${BaseUrl}/${TerminalEndpoint.getTerminalStatus}`;
    const params = {
      device_uuid: props.uuid,
    };
    const reqestDto = new HttpRequestDto(url, params, null);
    return this.httpClient.get(reqestDto);
  }
  public async Login<T>(
    props: TerminalLoginProps
  ): Promise<HttpResponseDto<T>> {
    const url: string = `${BaseUrl}/${AuthEndpoint.login}`;
    const params = {
      device_uuid: props.terminalProps.uuid,
      ssid: props.ssid,
      password: props.password,
    };
    const reqestDto = new HttpRequestDto(url, params, null);
    return this.httpClient.post(reqestDto);
  }

  public async TerminalApproval<T>(
    props: TerminalApprovalProps
  ): Promise<HttpResponseDto<T>> {
    const url: string = `${BaseUrl}/${TerminalEndpoint.createTerminalApproval}`;
    const body = {
      ...props,
    };
    const reqestDto = new HttpRequestDto(url, null, body);
    return this.httpClient.post(reqestDto);
  }

  public async GetTerminalDetails<T>(props: TermainalProps): Promise<HttpResponseDto<T>> {
    const url: string = `${BaseUrl}/${TerminalEndpoint.getTerminalDetails}`;
    const params = {
      terminal_uuid: props.uuid,
    };
    const reqestDto = new HttpRequestDto(url, params, null);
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
