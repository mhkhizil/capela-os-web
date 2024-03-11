"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const AuthPage = () => {
<<<<<<< HEAD
  return <div>
    
    </div>;
=======
  const router = useRouter();
  const [step, setStep] = useState<number>(1);
  const stepHandler = (currentStep: number) => {
    setStep(currentStep);
  };
  const requestBtnHandler = (e: any) => {
    router.push("/Authentication/Unauthenticated/OnboardingMessage");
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
          <button
            type="button"
            onClick={() => {
              stepHandler(2);
            }}
            className="bg-[#363E49] w-[300px] h-[48px] rounded-[8px] text-[#FFFFFF] py-[14px] text-[14px]"
          >
            Next
          </button>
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
              Tell us what you would lik top name this terminal, and how you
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
          <button
            onClick={requestBtnHandler}
            type="button"
            className="bg-[#363E49] w-[300px] h-[48px] rounded-[8px] text-[#FFFFFF] py-[14px] text-[14px]"
          >
            Request
          </button>
          <span className="text-[14px]">
            Once requested, the application shall be field for assessment.
          </span>
        </>
      )}
    </div>
  );
>>>>>>> 957496338e2ba638a9d0454e724437e863cf0e62
};

export default AuthPage;
