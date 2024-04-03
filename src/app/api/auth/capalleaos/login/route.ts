import { LoginProps } from "@/app/core/data/dto/authDto";
import { AuthService } from "@/app/core/services/authService";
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
export const POST = async (request: NextRequest) => {
  const payLoad = await request.json();

  const loginProps: LoginProps = {
    device_uuid: getDeviceUUID(),
    ssid: payLoad?.ssid,
    password: payLoad?.password,
  };

  // Return Response
  const login = new AuthService();
  const response = await login.Login(loginProps);
  const res=response as AxiosError
  if (response instanceof AxiosError) {
    
    return NextResponse.json(
      {
        data: { message: "Error occur" },
      },

      {
        status: res?.response?.status,  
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
