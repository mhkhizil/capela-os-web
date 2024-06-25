"use client";

import CapellaButton from "@/app/component/theme/Capella-Button";
import { TerminalApprovalProps } from "@/app/core/data/dto/terminalDto";

import { useRouter, useSearchParams } from "next/navigation";

import { Suspense, useRef, useState } from "react";
import { useForm } from "react-hook-form";

const AuthPage = () => {
  const searchParams = useSearchParams();
  const deviceUuid = searchParams.get('device_uuid');
  const router = useRouter();
  const [step, setStep] = useState<number>(1);
  const stepHandler = (currentStep: number) => {
    setStep(currentStep);
  };

  const organizationSsidRef = useRef<HTMLInputElement>(null);
  const branchNameRef = useRef<HTMLInputElement>(null);
  const terminalNameRef = useRef<HTMLInputElement>(null);
  const terminalRoleRef = useRef<HTMLInputElement>(null);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting, isValid },
    setFocus
  } = useForm<TerminalApprovalProps>();

  const onSubmit = handleSubmit(async (credentials) => {
    try {
      credentials.device_uuid=deviceUuid || ""
      const response = await fetch(`/api/terminal/approval`, {
        method: "post",
        body: JSON.stringify({ ...credentials }),
      });
      const data = await response.json();
      alert("response data" + JSON.stringify(data));
      router.push("/Authentication/Unauthenticated/OnboardingMessage/1");
    } catch (error) {
      const e = error as Error;
      alert("Request Fail");
    }
  });
  const organizationSsidValue = watch("organisation_ssid");
  return (
    <form 
    onSubmit={onSubmit}
    className="flex w-full items-center flex-col justify-center gap-y-[16px] mt-[32px]">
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
            {...register("organisation_ssid", {
              required: "branch name is required",
            })}
            // ref={organizationSsidRef}
            onKeyDown={(event) => {
              if (event.key === "Enter" ) {
                // branchNameRef.current?.focus();
                setFocus('branch_name')
              }
            }}
          />
          <input
            className="w-[300px] h-[48px] rounded-[6px] border-[1px] border-[#363E49] px-[10px]"
            placeholder="Branch Name"
            {...register("branch_name", {
              required: "branch name is required",
            })}
            // ref={branchNameRef}
            onKeyDown={(event) => {
              if (event.key === "Enter" ) {
                event.preventDefault(); 
                // Prevent default form submission
                stepHandler(2);
              
              
                
            
              }
            }}
          />
          <CapellaButton
            type="button"
            onClick={() => {
              stepHandler(2);
             
            }}
            className="w-[300px] h-[48px]"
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
            {...register("terminal_name", {
              required: "branch name is required",
            })}
            // ref={terminalNameRef}
            onKeyDown={(event) => {
              if (event.key === "Enter" ) {
                setFocus('terminal_role')
              }
            }}
          />
          <input
            className="w-[300px] h-[48px] rounded-[6px] border-[1px] border-[#363E49] px-[10px]"
            placeholder="Terminal Role"
            {...register("terminal_role", {
              required: "branch name is required",
            })}
            // ref={terminalRoleRef}
            onKeyDown={(event) => {
             // Prevent default form submission
              if (event.key === "Enter") {
                // onSubmit();
               
              }
            }}
          />
          <CapellaButton
            // onClick={onSubmit}
            type="submit"
            className="w-[300px] h-[48px]"
          >
            Request
          </CapellaButton>
          <span className="text-[14px]">
            Once requested, the application shall be filed for assessment.
          </span>
        </>
      )}
    </form>
  );
};


const SuspendAuthenticationPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AuthPage />
    </Suspense>
  );
};

export default SuspendAuthenticationPage;
