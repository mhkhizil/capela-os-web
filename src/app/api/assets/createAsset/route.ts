import {
  exchangeSecurity,
  exchangeSecurityCreateSchema,
} from "@/app/core/data/dto/assetDto";
import { AssetService } from "@/app/core/services/assetService";
import { AxiosError } from "axios";
import { NextRequest, NextResponse } from "next/server";

/**
 * Basic GET Request
 * @param request
 * @returns
 */
export const POST = async (request: NextRequest) => {
  const payLoad = await request.json();
  const assetService = new AssetService();
  const updateData: exchangeSecurityCreateSchema = {
    security_code: payLoad?.security_code,
    security_name: payLoad?.security_name,
    security_number: payLoad?.security_number,
    bureau_account_id: payLoad?.bureau_account_id,
    currency: payLoad?.currency,
    asset_type_id: payLoad?.asset_type_id,
    issuer: payLoad?.issuer,
    sub_division: payLoad?.sub_division,
    unit: payLoad?.unit,
  };

  const response = await assetService.createAsset(updateData);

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
