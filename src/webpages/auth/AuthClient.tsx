"use client";

import { RedirectType } from "next/dist/client/components/redirect";
import { redirect } from "next/navigation";
import { useSearchParams } from "next/navigation";

import { TerminalService } from "@/app/core/services/terminalService";
import AuthorisedPageClient from "./authorised-page/AuthorisedPageClient";

interface IAuthClientProps {
  isAuthorised: boolean;
  deviceUUID: string;
}

export default function AuthClient(props: IAuthClientProps) {
  const { isAuthorised, deviceUUID } = props;

  if (isAuthorised) {
    redirect(
        `/Authentication/Authenticated?device_uuid=${deviceUUID}`,
        RedirectType.replace
      );
    // return <AuthorisedPageClient deviceUUID={deviceUUID} />;
  }
  // TODO: has to handel the pending case
  else {
    // TODO: return the React Component instead of redirect
    redirect(
      `/Authentication/Unauthenticated?device_uuid=${deviceUUID}`,
      RedirectType.replace
    );
  }

  return <></>;
}
