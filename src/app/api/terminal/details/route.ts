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
  // Return Response
  const terminal = new TerminalService();
  const response = await terminal.getTerminalDetails("0F630072-C6A1-EC11-80E4-088FC3520F1B");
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

