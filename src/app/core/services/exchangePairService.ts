import { AxiosError } from "axios";
import { exchangeSecurity } from "../data/dto/assetDto";
import { HttpResponseDto } from "../data/dto/httpRequestDto";
import { AssetRepository } from "../data/repositories/assetRepository";
import { ExchangePairRepository } from "../data/repositories/exchangePairRepository";
import { exchangePair } from "../data/dto/exchangePairDto";


export class ExchangePairService{
    private repository:ExchangePairRepository = new ExchangePairRepository()
    constructor(){}

    public async getAll():Promise<exchangePair[] | null | AxiosError>{
        try{
            const response:HttpResponseDto<{title:string;message:string,exchange_pairs:exchangePair[]}>=
                await this.repository.get(null)
            if(response.status == 200){
               const result:exchangePair[] | null= response.body?.exchange_pairs || null
               return result
            }
            return null
        }catch(error){
            const axiosError = error as AxiosError;
            return axiosError;
        }
    }
}