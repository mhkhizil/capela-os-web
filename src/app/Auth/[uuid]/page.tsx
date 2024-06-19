import { redirect } from "next/navigation";
import { TerminalService } from "../../core/services/terminalService";
import { getDeviceUUID } from "../../util/getDeviceUUIdBasedOnSystem";

export default async function TerminalAuth({params}:{params:{uuid:string}}) {
  const terminalService = new TerminalService();
  let redirectPath = "/Authentication/Unauthenticated";
  try {
    const terminal = await terminalService.getTerminalStatus(params.uuid);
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
