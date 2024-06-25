"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { TerminalService } from "../core/services/terminalService";
import { useEffect, useState } from "react";
import { Terminal } from "../core/data/dto/terminalDto";

export default function TerminalAuth() {
  const searchParams = useSearchParams();
  const terminalService = new TerminalService();
  const [terminal, setTerminal] = useState<Terminal | null>();
  const router = useRouter();

  const deviceUuid = searchParams.get("device_uuid");
  terminalService.getTerminalStatus(deviceUuid).then((data) => {
    console.log(data);
    setTerminal(data);
  });
  useEffect(() => {
    let redirectPath = "/Authentication/Unauthenticated";
    if (!deviceUuid) {
      redirectPath = "/Authentication/Unauthenticated";
      router.push(`${redirectPath}?device_uuid=${deviceUuid}`);
    }

    try {
      console.log(
        "---->data form Entry page:" + JSON.stringify(terminal) + "\n"
      );
      if (terminal?.isAuthorized) {
        redirectPath = "/Authentication/Authenticated";
      } else if (terminal?.status == "Pending") {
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
  }, [deviceUuid, router, terminal]);
}
