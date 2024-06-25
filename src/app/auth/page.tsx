"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { TerminalService } from "../core/services/terminalService";
import { Suspense, useEffect } from "react";

const TerminalAuth = () => {
  const searchParams = useSearchParams();
  
  const router = useRouter();
  const deviceUuid = searchParams.get("device_uuid");

  useEffect(()=>{
    const terminalService = new TerminalService();
    terminalService.getTerminalStatus(deviceUuid).then((data) => {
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
  },[deviceUuid, router])

  return <></>;
};

const SuspendTerminalAuth = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <TerminalAuth />
    </Suspense>
  );
};
export default SuspendTerminalAuth;
