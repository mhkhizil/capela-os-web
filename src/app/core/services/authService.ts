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
import { AuthRepository } from "../data/repositories/authRepository";
import { LoginProps, LoginSuceesResponse } from "../data/dto/authDto";

export class AuthService {
  private repository:AuthRepository  = new AuthRepository();
  constructor() {}
  public async Login(props: LoginProps): Promise<any> {
    try {
      console.log("Login  service start");
      console.log("prop in service layer"+props?.device_uuid);
      
      const response: HttpResponseDto<LoginSuceesResponse> =
        await this.repository.Login(props);
      console.log("\n---->Login response:" + response.status);
      if (response?.status === 200) {
        console.log(JSON.stringify(response.body));
        return response;
      }else if(response?.status === 401){
        console.log('401');
        
        return null
      }
      else if(response?.status === 422){
        console.log('422');
        
        return null
      }
      return response;
    } catch (error) {
      const axiosError = error as AxiosError;
      console.log("axios error:" +JSON.stringify( axiosError.message));
      throw new Error(
        axiosError.message + "\nIs Axios Error:" + axiosError.isAxiosError
      );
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
