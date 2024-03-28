// Imports
// ========================================================
import { TerminalApprovalProps } from "@/app/core/data/dto/terminalDto";
import { TerminalService } from "@/app/core/services/terminal.service";
import { NextResponse, type NextRequest } from "next/server";


// Endpoints
// ========================================================
/**
 * Basic GET Request to simuluate LIST in LCRUD
//  * @param request
//  * @returns
 */
export const GET = async (request: NextRequest) => {
  // Return Response
  const terminal = new TerminalService();
  const response = await terminal.Test();
  return NextResponse.json(
    {
      data: response,
    },
    {
      status: 200,
    }
  );
};