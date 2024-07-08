import { createExchangeRateSchema } from "@/app/core/data/dto/orderBookDto";
import { AssetService } from "@/app/core/services/assetService";
import { OrderBookService } from "@/app/core/services/orderBookService";
import { AxiosError } from "axios";
import { NextRequest, NextResponse } from "next/server";

/**
 * Basic GET Request
 * @param request
 * @returns
 */
export const POST = async (request: NextRequest) => {
  const payLoad = await request.json();
  const orderBookService = new OrderBookService();
  const createData: createExchangeRateSchema = {
    exchange_pair_id:payLoad?.exchange_pair_id,
    rate: payLoad?.rate,
    side: payLoad?.side,
  };
  // console.log("at api:",createData)
  const response = await orderBookService.createExchangeRate(createData);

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
