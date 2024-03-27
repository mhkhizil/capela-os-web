import { AxiosError, AxiosResponse } from "axios";

import { TerminalRepository } from "../data/repositories/terminalRepositories";
import {
  TermainalProps,
  Terminal,
  TerminalApprovalProps,
  TerminalLoginProps,
} from "../data/dto/terminalDto";

export class TerminalService {
  private repository: TerminalRepository = new TerminalRepository();
  constructor() {}

  public async getTerminalStatus(uuid: string): Promise<Terminal> {
    const params: TermainalProps = {
      uuid: uuid,
    };
    const terminal = new Terminal(params, false);
    try {
      const response: { title: string; message: any } =
        await this.repository.GetTerminalStatus(params);
      console.log("---->service layer data:", response.message);
      if (response.message == "Successful") {
        terminal.isAuthorized = true;
        return terminal as Terminal;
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
    const deviceName = "mypc"; //TODO:create helper function to get device name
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
      const response: { title: string; message: any } =
        await this.repository.Login(terminalLoginProps);
      console.log(
        "---->service layer response data:",
        JSON.stringify(response)
      );
      if (response.message == "Successful") {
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
      const response: { message: string; title: string } =
        await this.repository.TerminalApproval(props);
      console.log("\n---->Approval response:" + response.message);
      if (response?.title === "Success") {
        return response;
      }
      return response;
    } catch (error) {
      const axiosError = error as AxiosError;
      console.log("axios error:" + axiosError.response?.data);
      throw new Error(
        axiosError.message + "\nIs Axios Error:" + axiosError.isAxiosError
      );
    }
  }
}
