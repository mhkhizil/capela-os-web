"use client";

import { useState } from "react";

const OnboardingMessage = () => {
  const [step, setStep] = useState<number>(1);
  const stepHandler = (currentStep: number) => {
    setStep(currentStep);
  };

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
          <button
            type="button"
            onClick={() => {
              stepHandler(2);
            }}
            className="bg-[#363E49] w-[300px] h-[48px] rounded-[8px] text-[#FFFFFF] py-[14px] text-[14px] mt-[80px]"
          >
            Close
          </button>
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
          <button
            type="button"
            onClick={() => {
              stepHandler(1);
            }}
            className="bg-[#363E49] w-[300px] h-[48px] rounded-[8px] text-[#FFFFFF] py-[14px] text-[14px] mt-[80px]"
          >
            Close
          </button>
        </>
      )}
    </div>
  );
};

export default OnboardingMessage;
