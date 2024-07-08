"use client";

import { RedirectType } from "next/dist/client/components/redirect";
import { redirect } from "next/navigation";

interface IAuthClientProps {
  isAuthorised: boolean;
  deviceUUID: string;
}

export default function AuthClient(props: IAuthClientProps) {
  const { isAuthorised, deviceUUID } = props;

  if (isAuthorised) {
    redirect(
      `/login?device_uuid=${deviceUUID}`,
      RedirectType.replace
    );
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
