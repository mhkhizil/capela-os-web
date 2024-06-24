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
import { stringify } from "querystring";

export class TerminalService {
  private repository: TerminalRepository = new TerminalRepository();
  constructor() {}

  public async getTerminalStatus(uuid: string): Promise<Terminal> {
    const params: TermainalProps = {
      uuid: uuid,
    };
    const terminal = new Terminal(params, false);
    try {
      const response: HttpResponseDto<{ title: string; message: string }> =
        await this.repository.GetTerminalStatus(params);
      console.log("---->service layer data:", JSON.stringify(response.status));

      if (response.status == 200) {
        terminal.status = "Registered";
        terminal.isAuthorized = true;
        return terminal as Terminal;
      }
      if (response.status == 202) {
        terminal.status = "Pending";
        terminal.isAuthorized = false;
      }
      return terminal;
    } catch (error) {
      const axiosError = error as AxiosError;
      console.log("---->Header:" + axiosError.response?.headers);
      console.log("---->Error Code:" + axiosError.response?.status);
      return terminal as Terminal;
    }
  }

  public async Login(
    uuid: string,
    ssid: string,
    password: string
  ): Promise<Terminal> {
    const terminalProps: TermainalProps = {
      uuid: uuid,
    };
    const terminal = new Terminal(terminalProps, false);
    const terminalLoginProps: TerminalLoginProps = {
      terminalProps: terminalProps,
      ssid: ssid,
      password: password,
    };
    try {
      const response: HttpResponseDto<any> = await this.repository.Login(
        terminalLoginProps
      );
      console.log(
        "---->service layer response data:",
        JSON.stringify(response)
      );
      if (response.status == 200) {
        terminal.isAuthorized = true;
        return terminal;
      }
      return terminal;
    } catch (error) {
      const axiosError = error as AxiosError;
      console.log("\n---->Error Code:" + axiosError.response?.status);
      console.log(
        "\n---->Error Message:" + JSON.stringify(axiosError.response?.data)
      );
      throw new Error(
        axiosError.message + "\nIs Axios Error:" + axiosError.isAxiosError
      );
      // return terminal;
    }
  }
  public async TerminalApprove(props: TerminalApprovalProps): Promise<any> {
    try {
      console.log("approve service start");
      const response: HttpResponseDto<any> =
        await this.repository.TerminalApproval(props);
      console.log("\n---->Approval response:" + response.status);
      if (response?.status === 200) {
        console.log(JSON.stringify(response.body));
        return response;
      }
      return response;
    } catch (error) {
      const axiosError = error as AxiosError;
      console.log("axios error:" + axiosError.message);
      throw new Error(
        axiosError.message + "\nIs Axios Error:" + axiosError.isAxiosError
      );
    }
  }

  public async getTerminalDetails(
    uuid: string
  ): Promise<TerminalDetails | null | AxiosError> {
    const params: TermainalProps = {
      uuid: uuid,
    };
    try {
      const response: HttpResponseDto<{title:string,message:string,data:TerminalDetails}> =
        await this.repository.GetTerminalDetails(params);
        // console.log("repsonse from api"+stringify(response));
        
      if (response.status == 200) {
        const TerminalDetails: TerminalDetails | null = response.body?.data || null;
        return TerminalDetails;
      }
      if (response.status == 202) {
        const TerminalDetails: TerminalDetails | null = response.body?.data || null;
        return TerminalDetails;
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
