import { SsidService } from "@/app/core/services/ssidService";
import { TerminalService } from "@/app/core/services/terminalService";
import { getDeviceUUID } from "@/app/util/getDeviceUUIdBasedOnSystem";
import { AxiosError } from "axios";
import { NextRequest, NextResponse } from "next/server";

/**
 * Basic GET Request
 * @param request
 * @returns
 */
export const GET = async (request: NextRequest) => {
    const payLoad = await request.json();
  // Return Response
  const ssid = new SsidService();
  const response = await ssid.getSsidDetails(payLoad?.ssid);
  if (response instanceof AxiosError) {
    return NextResponse.json(
      {
        data: { message: "Error occur" },
      },
      {
        status: 404,
      }
    );
  }
  return NextResponse.json(
    {
      data: { ...response },
    },
    {
      status: 200,
    }
  );
};

