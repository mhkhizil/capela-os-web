"use client";

import CapellaButton from "@/app/component/theme/Capella-Button";
import { TerminalApprovalProps } from "@/app/core/data/dto/terminalDto";
import { TerminalService } from "@/app/core/services/terminal.service";
import { useRouter } from "next/navigation";
import { useState } from "react";

const AuthPage = () => {
  const router = useRouter();
  const [step, setStep] = useState<number>(1);
  const stepHandler = (currentStep: number) => {
    setStep(currentStep);
  };
  const requestBtnHandler = async (e: any) => {
    const terminalService = new TerminalService();
    try {
      alert("request start");
      const props: TerminalApprovalProps = {
        device_uuid: "123-123-4345",
        organisation_ssid: "123123",
        branch_name: "North Dagon",
        terminal_name: "My Terminal",
        terminal_role: "My role",
        requested_lat: "abcd",
        requested_lon: "abcd",
      };
      const reponse = await terminalService.TerminalApprove(props);
      router.push("/Authentication/Unauthenticated/OnboardingMessage");
    } catch (error) {
      const currentError=error as Error
      alert("approval fail\nError Message:"+currentError.message);
    }
  };
  return (
    <div className="flex w-full items-center flex-col justify-center gap-y-[16px] mt-[32px]">
      {step == 1 && (
        <>
          <div className="flex flex-col items-center text-[14px] font-normal">
            <span>
              This device has not been authorised to access our database and
              mainframe.
            </span>
            <span>
              Tell us about your business entity to register this terminal.
            </span>
          </div>

          <input
            className="w-[300px] h-[48px] rounded-[6px] border-[1px] border-[#363E49] px-[10px]"
            placeholder="Organization SSID"
          />
          <input
            className="w-[300px] h-[48px] rounded-[6px] border-[1px] border-[#363E49] px-[10px]"
            placeholder="Branch Name"
          />
          <CapellaButton
            type="button"
            onClick={() => {
              stepHandler(2);
            }}
          >
            Next
          </CapellaButton>
          <span className="text-[14px]">
            Sending the above information shall include identity of this device.
          </span>
        </>
      )}
      {step == 2 && (
        <>
          <div className="flex flex-col items-center text-[14px]">
            <span>
              This device has not been authorised to access our database and
              mainframe.
            </span>
            <span>
              Tell us what you would like to name this terminal, and how you
              would like to use it
            </span>
          </div>

          <input
            className="w-[300px] h-[48px] rounded-[6px] border-[1px] border-[#363E49] px-[10px]"
            placeholder="Terminal Name"
          />
          <input
            className="w-[300px] h-[48px] rounded-[6px] border-[1px] border-[#363E49] px-[10px]"
            placeholder="Terminal Role"
          />
          <CapellaButton onClick={requestBtnHandler} type="button">
            Request
          </CapellaButton>
          <span className="text-[14px]">
            Once requested, the application shall be field for assessment.
          </span>
        </>
      )}
    </div>
  );
};

export default AuthPage;
