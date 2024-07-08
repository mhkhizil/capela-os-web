

import { ExchangePairService } from "@/app/core/services/exchangePairService";
import { AxiosError } from "axios";
import { NextRequest, NextResponse } from "next/server";
import { stringify } from "querystring";

/**
 * Basic GET Request
 * @param request
 * @returns
 */
export const POST = async (request: NextRequest) => {
  const payLoad = await request.json();
  const exchangePair = new ExchangePairService();
  const response = await exchangePair.createExchangePair(payLoad)
  // console.log("from api " +stringify(payLoad)+response);
  
  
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
  return NextResponse.json(
    {
      data: { response },
    },
    {
      status: 200,
    }
  );
};

