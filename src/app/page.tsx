import { redirect } from "next/navigation";
import { TerminalService } from "./core/services/terminalService";
import { getDeviceUUID } from "./util/getDeviceUUIdBasedOnSystem";
import { TerminalApprovalProps } from "./core/data/dto/terminalDto";

export default async function Home() {
  const terminalService = new TerminalService();
  let redirectPath = "/Authentication/Unauthenticated";
  try {
    const terminal = await terminalService.getTerminalStatus(getDeviceUUID());
// console.log(getDeviceUUID());

    console.log("---->data form Entry page:" + JSON.stringify(terminal) + "\n");
    if (terminal.isAuthorized) {
      redirectPath = "/Authentication/Authenticated";
    } else if (terminal.status == "Pending") {
      redirectPath = "/Authentication/Unauthenticated/OnboardingMessage/2";
    } else {
      redirectPath = "/Authentication/Unauthenticated";
    }
  } catch (error) {
    const e = error as Error;
    console.log("error:" + e.message + "\n" + e.cause);
    redirectPath = "/Authentication/Unauthenticated";
  } finally {
    redirect(redirectPath);
  }
}
