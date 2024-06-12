"use client";

import CapellaButton from "@/app/component/theme/Capella-Button";

import { useState } from "react";

function closeApp() {
  close();
}

const OnboardingMessage = ({ params }: { params: { step: string } }) => {
  const currentStep = params.step;
  const [step, setStep] = useState<number>(parseInt(currentStep || "1"));

  return (
    <div className="flex w-full flex-col items-center justify-center mt-[80px]">
      {step == 1 && (
        <>
          <span className="text-[14px] font-normal text-[#212123]">
            Thank you for taking time to request an access. the application has
            now been filed.
          </span>
          <span className="text-[14px] font-normal text-[#212123]">
            Please wait until the assessment concludes.
          </span>
          <span className="text-[14px] font-normal text-[#212123]">
            Meanwhile, should you have any query please feel free to contact us.
          </span>
          <CapellaButton
            type="button"
            onClick={() => {
              closeApp();
            }}
            className="mt-[80px] w-[300px] h-[48px]"
          >
            Close
          </CapellaButton>
        </>
      )}
      {step == 2 && (
        <>
          <span className="text-[14px] font-normal text-[#212123]">
            This device is currently under review for a Terminal Registration
            for an access to our database and marinframe.
          </span>
          <span className="text-[14px] font-normal text-[#212123]">
            Please wait until the assessment concludes.
          </span>
          <span className="text-[14px] font-normal text-[#212123]">
            Meanwhile, should you have any query please feel free to contact us.
          </span>
          <CapellaButton
            type="button"
            onClick={() => {
              closeApp();
            }}
            className="mt-[80px] w-[300px] h-[48px]"
          >
            Close
          </CapellaButton>
        </>
      )}
    </div>
  );
};

export default OnboardingMessage;
