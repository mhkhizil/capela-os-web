"use client";

import CapellaButton from "@/app/component/theme/Capella-Button";
import { TerminalApprovalProps } from "@/app/core/data/dto/terminalDto";
import { TerminalService } from "@/app/core/services/terminal.service";
import { useTerminal, useTerminalApproval } from "@/app/util/get-terminal";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

import { useRouter } from "next/navigation";
import { useState } from "react";

const AuthPage = () => {
  const router = useRouter();
  const [step, setStep] = useState<number>(1);
  const stepHandler = (currentStep: number) => {
    setStep(currentStep);
  };
  const { data, isPending, isFetching } = useTerminal();
  console.log(data?.isAuthorized);

  const approvalProps: TerminalApprovalProps = {
    device_uuid: "123-123-4345",
    organisation_ssid: "123123",
    branch_name: "North Dagon",
    terminal_name: "My Terminal",
    terminal_role: "My role",
    requested_lat: "abcd",
    requested_lon: "abcd",
  };

  const terminalapproval = useTerminalApproval();
  const requestBtnHandler = async (e: any) => {
    try {
      //  const response=  terminalapproval.mutate(approvalProps)
      const response=await axios({
        method: "get",
        url: "http://13.251.167.3:8000/v1/terminals/status",
        headers: {
          "Content-Type":"application/json"
        },
        params:{
          device_uuid:"123-123-123",
        }
      });
       alert("response data"+JSON.stringify(response))
      //router.push("/Authentication/Unauthenticated/OnboardingMessage");
    } catch (error) {
      const e = error as Error;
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
