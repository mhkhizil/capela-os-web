import { HttpClient } from "@/app/util/httpClient";
import { HttpRequestDto, HttpResponseDto } from "../dto/httpRequestDto";
import {
  AssetCategoryEndpoint,
  AssetClassEndpoint,
  AssetEndpoint,
  AssetTypeEndpoint,
  BaseUrl,
} from "../../constants/apiEndpoints";
import {
  exchangeSecurity,
  exchangeSecurityCreateSchema,
} from "../dto/assetDto";

export class AssetRepository {
  protected httpClient: HttpClient = new HttpClient();

  public async get<T>(props: any): Promise<HttpResponseDto<T>> {
    const url: string = `${BaseUrl}/${AssetEndpoint.getAsset}`;
    const reqestDto = new HttpRequestDto(url, null, null);
    console.log(reqestDto.body);
    return this.httpClient.get(reqestDto, true);
  }
  public async getAsset<T>(props: any): Promise<HttpResponseDto<T>> {
    // console.log('repo layer '+props);

    const url: string = `${BaseUrl}/${AssetEndpoint.getAsset}/${props}`;
    const reqestDto = new HttpRequestDto(url, null, null);

    return this.httpClient.get(reqestDto, true);
  }
  public async updateAsset<T>(
    props: exchangeSecurity
  ): Promise<HttpResponseDto<T>> {
    // console.log('repo layer '+props);

    const url: string = `${BaseUrl}/${AssetEndpoint.updateAsset}/${props.id}`;
    const body = {
      asset_code: props.asset_code,
      asset_name: props.asset_name,
      asset_number: props.asset_number,
      issuer: props.issuer,
      unit: props.unit,
      sub_division: props.sub_division,
      currency: props.currency,
      bureau_account_id: props.bureau_account_id,
    };
    console.log(url);
    console.log(props.id);
    console.log(body);
    const reqestDto = new HttpRequestDto(url, { id: props.id }, body);

    return this.httpClient.put(reqestDto, true);
  }
  public async createAsset<T>(
    props: exchangeSecurityCreateSchema
  ): Promise<HttpResponseDto<T>> {
    // console.log('repo layer '+props);

    const url: string = `${BaseUrl}/${AssetEndpoint.createAsset}`;
    //   const body= {
    //     asset_type_id:props.asset_type_id,
    //     asset_code:props.asset_code,
    //     asset_name: props.asset_name,
    //     asset_number: props.asset_number,
    //     issuer: props.issuer,
    //     unit: props.unit,
    //     sub_division: props.sub_division,
    //     currency: props.currency,
    //     bureau_account_id: props.bureau_account_id
    // }
    // console.log(props)
    const body = {
      ...props,
    };

    const reqestDto = new HttpRequestDto(url, null, body);

    return this.httpClient.post(reqestDto, true);
  }

  public async getExchangeSecurityClassesByCategoryId<T>(
    id: string
  ): Promise<HttpResponseDto<T>> {
    // console.log('repo layer '+props);

    const url: string = `${BaseUrl}/${AssetCategoryEndpoint.getCategory}/${id}/asset-classes`;
    const reqestDto = new HttpRequestDto(url, null, null);

    return this.httpClient.get(reqestDto, true);
  }
  public async getExchangeSecurityTypesByClassesId<T>(
    id: string
  ): Promise<HttpResponseDto<T>> {
    // console.log('repo layer '+props);

    const url: string = `${BaseUrl}/${AssetClassEndpoint.getClass}/${id}/types`;
    const reqestDto = new HttpRequestDto(url, null, null);

    return this.httpClient.get(reqestDto, true);
  }
  

  public async getAllAssetCategories<T>(): Promise<HttpResponseDto<T>> {
    // console.log('repo layer '+props);

    const url: string = `${BaseUrl}/${AssetCategoryEndpoint.getCategory}`;
    const reqestDto = new HttpRequestDto(url, null, null);
    console.log(reqestDto.body)
    return this.httpClient.get(reqestDto, true);
  }

  public async getAllAssetClasses<T>(): Promise<HttpResponseDto<T>> {
    // console.log('repo layer '+props);

    const url: string = `${BaseUrl}/${AssetClassEndpoint.getClass}`;
    const reqestDto = new HttpRequestDto(url, null, null);

    return this.httpClient.get(reqestDto, true);
  }

  public async getAllAssetTypes<T>(): Promise<HttpResponseDto<T>> {
    // console.log('repo layer '+props);

    const url: string = `${BaseUrl}/${AssetTypeEndpoint.getAssetTypes}`;
    const reqestDto = new HttpRequestDto(url, null, null);

    return this.httpClient.get(reqestDto, true);
  }
}
