// Imports
// ========================================================
import { TerminalApprovalProps } from "@/app/core/data/dto/terminalDto";
import { TerminalService } from "@/app/core/services/terminalService";
import { getDeviceUUID } from "@/app/util/getDeviceUUIdBasedOnSystem";
import { NextResponse, type NextRequest } from "next/server";

// Endpoints
// ========================================================
/**
 * Basic GET Request
 * @param request
 * @returns
 */
export const GET = async (request: NextRequest) => {
  // Return Response
  const payLoad = await request.json();
  const terminal = new TerminalService();
  const response = await terminal.getTerminalStatus(payLoad?.device_uuid);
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
 * Basic POST Request
 * @param request
 */
export const POST = async (request: NextRequest) => {
  // Get JSON payload
  const payLoad = await request.json();
  const approvalProps: TerminalApprovalProps = {
    device_uuid:  payLoad?.device_uuid || "",
    organisation_ssid: payLoad?.organisation_ssid || "",
    branch_name: payLoad?.branch_name,
    terminal_name: payLoad?.terminal_name || "",
    terminal_role: payLoad?.terminal_role || "",
    requested_lat: "sample requested_lat",
    requested_lon: "sample requested_lon",
  };
  const terminal = new TerminalService();
  const response: { message: string; title: string } =
    await terminal.TerminalApprove(approvalProps);
  // Return Response
  return NextResponse.json(
    {
      data: response,
    },
    {
      status: 200,
    }
  );
};
