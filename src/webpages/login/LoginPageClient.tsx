"use client";
import AuthenticatedLogin from "@/app/component/Authenticated/login";
import { TerminalDetails } from "@/app/core/data/dto/terminalDto";

interface IAuthClientProps {
  terminalDetails: TerminalDetails;
}

export default function LoginPageClient(props: IAuthClientProps) {
  const { terminalDetails } = props;

  return (
    <>
      <AuthenticatedLogin terminalDetails={terminalDetails} />
    </>
  );
}
