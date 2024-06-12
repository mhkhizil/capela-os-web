import { AxiosError } from "axios";
import { exchangeSecurity } from "../data/dto/assetDto";
import { HttpResponseDto } from "../data/dto/httpRequestDto";
import { AssetRepository } from "../data/repositories/assetRepository";


export class AssetService{
    private repository:AssetRepository = new AssetRepository()
    constructor(){}

    public async getAll():Promise<exchangeSecurity[] | null | AxiosError>{
        try{
            const response:HttpResponseDto<{title:string;message:string,exchange_securities:exchangeSecurity[]}>=
                await this.repository.get(null)
            if(response.status == 200){
               const result:exchangeSecurity[] | null= response.body?.exchange_securities || null
               return result
            }
            return null
        }catch(error){
            const axiosError = error as AxiosError;
            return axiosError;
        }
    }
    public async getAsset(id:string):Promise<exchangeSecurity | null | AxiosError>{
     
        try{
            const response:HttpResponseDto<{title:string;message:string,exchange_security:exchangeSecurity}>=
                await this.repository.getAsset(id)
            if(response.status == 200){
               const result:exchangeSecurity | null= response.body?.exchange_security || null
             
            //    console.log('from service layer '+response?.body?.exchange_security);
               return result
            }
            return null
        }catch(error){
            const axiosError = error as AxiosError;
          
            return axiosError;
          
        }
    }
}