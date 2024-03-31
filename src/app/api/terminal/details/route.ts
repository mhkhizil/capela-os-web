import { TerminalService } from "@/app/core/services/terminalService";
import { getDeviceUUID } from "@/app/util/getDeviceUUIdBasedOnSystem";
import { NextRequest, NextResponse } from "next/server";



/**
 * Basic GET Request
 * @param request
 * @returns
 */
export const GET = async (request: NextRequest) => {
    // Return Response
    const terminal = new TerminalService();
    const response = await terminal.getTerminalDetails(getDeviceUUID());
    return NextResponse.json(
      {
        data: response,
      },
      {
        status: 200,
      }
    );
  };