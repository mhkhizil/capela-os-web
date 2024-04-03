import { AxiosError, AxiosResponse } from "axios";

import { TerminalRepository } from "../data/repositories/terminalRepositories";
import {
  TermainalProps,
  Terminal,
  TerminalApprovalProps,
  TerminalDetails,
  TerminalLoginProps,
} from "../data/dto/terminalDto";
import { HttpResponseDto } from "../data/dto/httpRequestDto";
import { SsidRepository } from "../data/repositories/ssidRepository";
import { SsidDetails, SsidInputProps } from "../data/dto/ssidDto";

export class SsidService {
  private repository:SsidRepository  = new SsidRepository();
  constructor() {}
  public async getSsidDetails(
    ssid: string
  ): Promise<SsidDetails|AxiosError |null> {
    const params: SsidInputProps= {
      ssid: ssid,
    };
    try {
      const response: HttpResponseDto<{title:string,message:string,ssid:SsidDetails}> =
        await this.repository.GetSsidDetails(params);
        console.log("from ssid service layer"+JSON.stringify(response?.body?.ssid));
      if (response.status == 200) {
        const SsidDetails: SsidDetails | null = response.body?.ssid || null;
        
        
        return SsidDetails;
      }
      if (response.status == 202) {
        const SsidDetails: SsidDetails | null = response.body?.ssid || null;
        return SsidDetails;
      }
      return null;
    } catch (error) {
      const axiosError = error as AxiosError;
      console.log("---->Error Header:" + axiosError.response?.headers);
      console.log("---->Error Code:" + axiosError.response?.status + "\n");
      return axiosError;
    }
  }
  // public async Test(): Promise<any> {
  //   try {
  //     const reponse: { message: string; data: string } =
  //       await this.repository.Test();
  //     return reponse;
  //   } catch (error) {
  //     const e = error as AxiosError;
  //     return e.response;
  //   }
  // }
}
