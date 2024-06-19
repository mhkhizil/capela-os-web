import { redirect } from "next/navigation";
import { TerminalService } from "./core/services/terminalService";
import { getDeviceUUID } from "./util/getDeviceUUIdBasedOnSystem";
import { TerminalApprovalProps } from "./core/data/dto/terminalDto";

export default async function Home() {
  redirect(`/Auth/${getDeviceUUID()}`);
}
