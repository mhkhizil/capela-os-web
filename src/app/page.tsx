'use client'
import { redirect } from "next/navigation";
import { TerminalService } from "./core/services/terminalService";
import { getDeviceUUID } from "./util/getDeviceUUIdBasedOnSystem";
import { TerminalApprovalProps } from "./core/data/dto/terminalDto";
import { useEffect, useState } from "react";

export default function Home() {
  

  const [uuid, setUuid] = useState<any>(null);

  useEffect(() => {
    if (window?.machineId) {
      console.log(window?.machineId)
      setUuid(window?.machineId || "");
    }
    else{
      console.log("can't get uuid")
    }
  }, []);
  // redirect(`/Auth/${getDeviceUUID()}`);
  return (<></>)
}
