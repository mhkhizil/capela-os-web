import { TerminalService } from "@/app/core/services/terminalService";
import { getDeviceUUID } from "@/app/util/getDeviceUUIdBasedOnSystem";
import { authOptions } from "@/server/auth";
import { AxiosError } from "axios";
import { getServerSession } from "next-auth";

import { NextRequest, NextResponse } from "next/server";

/**
 * Basic GET Request
 * @param request
 * @returns
 */
export const GET = async (request: NextRequest) => {
  // Return Response
  const userData=await getServerSession( authOptions);
  const terminal = new TerminalService();
  const response = await terminal.getTerminalDetails(userData?.user?.uuid || "");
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
      data: { ...response },
    },
    {
      status: 200,
    }
  );
};

