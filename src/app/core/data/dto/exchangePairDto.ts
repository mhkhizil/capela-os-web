export type exchangePair={
    id: number,
    base_security_id:number,
    quote_security_id: number,
    acom_margin: number,
    sequence: number,
    status: string,
    base_security: {
        id: number,
        asset_code: string,
        asset_name: string,
        asset_number: string,
        issuer: string,
        unit: string,
        sub_division: string,
        currency: string,
        icon: string,
        bureau_account_id: number,
        status: string
      },
      quote_security: {
        id: number,
        asset_code: string,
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
}

export class exchangePairDto{
    exchangePairs:exchangePair[]
    totalRecordCount?:number
    currentFilterdRecordCount?:number
    constructor(exchangePairs:exchangePair[],totalRecordCount?:number,currentFilteredCount?:number){
        this.exchangePairs=exchangePairs
        this.totalRecordCount=totalRecordCount
        this.currentFilterdRecordCount=currentFilteredCount
    }
}