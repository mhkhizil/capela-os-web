import { BaseRepository } from "@/app/core/data/repositories/base-repository";
import {
  TermainalProps,
  TerminalApprovalProps,
  TerminalLoginProps,
} from "../dto/terminalDto";
import { HttpRequestDto } from "../dto/httpRequestDto";

export class TerminalRepository extends BaseRepository<any> {
  public async GetTerminalStatus(props: TermainalProps): Promise<any> {
    const url: string = "http://13.251.167.3:8000/v1/terminals/status";
    const params = {
      device_uuid: props.uuid,
      //   terminal_computer_name: props.deviceName,
    };
    const reqestDto = new HttpRequestDto(url, params, null);
    return super.get(reqestDto);
  }
  public async Login(props: TerminalLoginProps): Promise<any> {
    const url: string = "http://13.251.167.3:8000/v1/auth/capellaos/login";
    const params = {
      device_uuid: props.terminalProps.uuid,
      ssid: props.ssid,
      password: props.password,
    };
    const reqestDto = new HttpRequestDto(url, params, null);
    return super.post(reqestDto);
  }

  public async TerminalApproval(props: TerminalApprovalProps): Promise<any> {
    const url: string = "http://13.251.167.3:8000/v1/terminals/approval";
    const body = {
      ...props,
    };
    const reqestDto = new HttpRequestDto(url, null, body);
    return super.post(reqestDto);
  }

  public async Test(): Promise<any> {
    // const url: string = "http://127.0.0.1:8000/test_server";
    const url: string = "http://localhost:3000/api/v1";
    const body = {
      phone:"1234555",
      password:"1234567"
    };
    const reqestDto = new HttpRequestDto(url, null, body);
    return super.post(reqestDto);
  }
}
