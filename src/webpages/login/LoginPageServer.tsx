import { Suspense } from "react";

import { TerminalService } from "@/app/core/services/terminalService";
import { TerminalDetails } from "@/app/core/data/dto/terminalDto";
import LoginPageClient from "./LoginPageClient";
import Loading from "@/webpages/shared/components/Loading";

interface IAuthServerProps {
  deviceUUID: string;
}

async function LoginPage(props: IAuthServerProps) {
  const { deviceUUID } = props;
  const terminalService = new TerminalService();
  const terminalDetails = await terminalService.getTerminalDetails(deviceUUID);

  if (terminalDetails === null) {
    return <></>;
  }

  return <LoginPageClient terminalDetails={terminalDetails} />;
}

export default function LoginPageServer(props: IAuthServerProps) {
  return (
    <Suspense fallback={<Loading />}>
      <LoginPage {...props} />
    </Suspense>
  );
}
