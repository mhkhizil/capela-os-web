export type exchangeSecurity={
    id: number,
    asset_code:string,
    asset_name: string,
    asset_number: string,
    issuer: string,
    unit: string,
    sub_division: string,
    currency: string,
    icon: string,
    bureau_account_id: number,
    status: string
}

export class exchangeSecurtyDto{
    exchangeSecurities:exchangeSecurity[]
    totalRecordCount?:number
    currentFilterdRecordCount?:number
    constructor(exchangeSecurities:exchangeSecurity[],totalRecordCount?:number,currentFilteredCount?:number){
        this.exchangeSecurities=exchangeSecurities
        this.totalRecordCount=totalRecordCount
        this.currentFilterdRecordCount=currentFilteredCount
    }
}