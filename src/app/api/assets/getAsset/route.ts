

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
  const response = await assetService.getAsset(payLoad?.id);
  // console.log(payLoad?.id);
  

  
  
  if (response instanceof AxiosError) {

    
    return NextResponse.json(
      {
        data: { message: response?.response?.statusText ? response?.response?.statusText: response?.response?.data },
      },
      {
        status: response.response?.status,
      }
    );
  }
  // console.log("next error  vvvvvv ");
  return NextResponse.json(
    {
      data: { response },
    },
    {
      status: 200,
    }
  );
};

