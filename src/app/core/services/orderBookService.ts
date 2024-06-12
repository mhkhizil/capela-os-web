import { AxiosError } from "axios";
import { exchangeSecurity } from "../data/dto/assetDto";
import { HttpResponseDto } from "../data/dto/httpRequestDto";
import { AssetRepository } from "../data/repositories/assetRepository";
import { OrderBooksRepository } from "../data/repositories/orderBooksRepository";
import { OrderBook } from "../data/dto/orderBookDto";


export class OrderBookService{
    private repository:OrderBooksRepository = new OrderBooksRepository()
    constructor(){}

    public async getAll():Promise<OrderBook[] | null | AxiosError>{
        try{
            const response:HttpResponseDto<{title:string;message:string,order_books:OrderBook[]}>=
                await this.repository.getAll()
            if(response.status == 200){
               const result:OrderBook[] | null= response.body?.order_books || null
               return result
            }
            return null
        }catch(error){
            const axiosError = error as AxiosError;
            return axiosError;
        }
    }
}