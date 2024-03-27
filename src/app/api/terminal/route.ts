// Imports
// ========================================================
import { TerminalApprovalProps } from "@/app/core/data/dto/terminalDto";
import { TerminalService } from "@/app/core/services/terminal.service";
import { NextResponse, type NextRequest } from "next/server";


// Endpoints
// ========================================================
/**
 * Basic GET Request to simuluate LIST in LCRUD
 * @param request
 * @returns
 */
export const GET = async (request: NextRequest) => {
  // Return Response
  const terminal = new TerminalService();
  const response = await terminal.getTerminalStatus("123-123-123");
  return NextResponse.json(
    {
      data: response,
    },
    {
      status: 200,
    }
  );
};

/**
 * Basic POST Request to simuluate CREATE in LCRUD
 * @param request
 */
export const POST = async (request: NextRequest) => {
  // Get JSON payload
 
  const approvalProps: TerminalApprovalProps = {
    device_uuid: "123-123-4345",
    organisation_ssid: "123123",
    branch_name: "North Dagon",
    terminal_name: "My Terminal",
    terminal_role: "My role",
    requested_lat: "abcd",
    requested_lon: "abcd",
  };
  const terminal = new TerminalService();
  const response:{message:string,title:string}=await terminal.TerminalApprove(approvalProps)
  // Return Response
  return NextResponse.json(
    {
      data:response ,
    },
    {
      status: 200,
    }
  );
};
