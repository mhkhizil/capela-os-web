import { redirect } from "next/navigation";
import { TerminalService } from "./core/services/terminal.service";
import { getDeviceUUID } from "./util/getDeviceUUIdBasedOnSystem";

export default async function Home() {
  const terminalService = new TerminalService();
  try {
    const terminal = await terminalService.getTerminalStatus(getDeviceUUID());
    console.log("---->data form main page:" + JSON.stringify(terminal) + "\n");
    if (terminal.isAuthorized) redirect("/Authentication/Authenticated");
    else redirect("/Authentication/Unauthenticated");
  } catch (error) {
    console.log("error occur");
    redirect("/Authentication/Unauthenticated");
  }
}
