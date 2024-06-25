"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { TerminalService } from "../core/services/terminalService";

export default function TerminalAuth() {
  const searchParams = useSearchParams();
  const terminalService = new TerminalService();
  const router = useRouter();
  const deviceUuid = searchParams.get("device_uuid");

  terminalService
    .getTerminalStatus(deviceUuid)
    .then((data) => {
      let redirectPath = "/Authentication/Unauthenticated";
      if (!deviceUuid) {
        redirectPath = "/Authentication/Unauthenticated";
        router.push(`${redirectPath}?device_uuid=${deviceUuid}`);
      }

      try {
        console.log("---->data form Entry page:" + JSON.stringify(data) + "\n");
        if (data?.isAuthorized) {
          redirectPath = "/Authentication/Authenticated";
        } else if (data?.status == "Pending") {
          redirectPath = "/Authentication/Unauthenticated/OnboardingMessage/2";
        } else {
          redirectPath = "/Authentication/Unauthenticated";
        }
      } catch (error) {
        const e = error as Error;
        console.log("error:" + e.message + "\n" + e.cause);
        redirectPath = "/Authentication/Unauthenticated";
      } finally {
        router.push(`${redirectPath}?device_uuid=${deviceUuid}`);
      }

    });
}
