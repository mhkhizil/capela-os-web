import { exchangeSecurity } from "@/app/core/data/dto/assetDto";
import { AssetService } from "@/app/core/services/assetService";
import { AxiosError } from "axios";
import { NextRequest, NextResponse } from "next/server";

/**
 * Basic GET Request
 * @param request
 * @returns
 */
export const PUT = async (request: NextRequest) => {
  const payLoad = await request.json();
  const assetService = new AssetService();
  const updateData: exchangeSecurity = {
    asset_code: payLoad?.asset_code,
    asset_name: payLoad?.asset_name,
    asset_number: payLoad?.asset_number,
    bureau_account_id: payLoad?.bureau_account_id,
    currency: payLoad?.currency,
    icon: payLoad?.icon,
    id: payLoad?.id,
    issuer: payLoad?.issuer,
    status: payLoad?.status,
    sub_division: payLoad?.sub_division,
    unit: payLoad?.unit,
  };
   
  const response = await assetService.updateAsset(updateData);
  

  if (response instanceof AxiosError) {
    
    return NextResponse.json(
      {
        data: {
          message: response?.response?.statusText
            ? response?.response?.statusText
            : response?.response?.data,
        },
      },
      {
        status: response.response?.status,
      }
    );
  }

  return NextResponse.json(
    {
      data: { response },
    },
    {
      status: 200,
    }
  );
};
