import {  AxiosError } from "axios";


import { HttpResponseDto } from "../data/dto/httpRequestDto";
import { AuthRepository } from "../data/repositories/authRepository";
import { LoginProps, LoginSuceesResponse } from "../data/dto/authDto";

export class AuthService {
  private repository:AuthRepository  = new AuthRepository();
  constructor() {}
  public async Login(props: LoginProps): Promise<LoginSuceesResponse| null | AxiosError> {
    try {
            
      const response: HttpResponseDto<LoginSuceesResponse> =
        await this.repository.Login(props);
      
      if (response?.status === 200) {
        
        return response?.body as LoginSuceesResponse | null;
      }
      return response?.body as LoginSuceesResponse | null;
    } catch (error:unknown) {
      const axiosError = error as AxiosError;
      
      return axiosError as AxiosError;
    }
      
  }
 
}
