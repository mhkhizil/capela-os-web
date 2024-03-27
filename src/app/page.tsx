import { redirect } from "next/navigation";
import { TerminalService } from "./core/services/terminal.service";
import { getDeviceUUID } from "./util/getDeviceUUIdBasedOnSystem";
import { TerminalApprovalProps } from "./core/data/dto/terminalDto";

export default async function Home() {
  const terminalService = new TerminalService();
  const props: TerminalApprovalProps = {
    device_uuid: "123-123-4345",
    organisation_ssid: "123123",
    branch_name: "North Dagon",
    terminal_name: "My Terminal",
    terminal_role: "My role",
    requested_lat: "abcd",
    requested_lon: "abcd",
  };
  try {
    const terminal = await terminalService.getTerminalStatus(getDeviceUUID());
    console.log("---->data form main page:" + JSON.stringify(terminal) + "\n");
    if (terminal.isAuthorized) redirect("/Authentication/Authenticated");
    else redirect("/Authentication/Unauthenticated");

    // const response=await terminalService.TerminalApprove(props)
    // console.log(response?.message)
  } catch (error) {
    console.log("error occur");
    redirect("/Authentication/Unauthenticated");
  }
}
