'use client'

import CapellaButton from "@/app/component/theme/Capella-Button";
import Link from "next/link";
import React, { useState } from "react";
interface errorStates {
  accessDenied?: boolean;
  logInFailedAttempt1?: boolean;
  logInFailedAttempt2?: boolean;
  logInFailedAttempt3?: boolean;
  logInFailedAttempt4?: boolean;
}

type attemptType={
  headerText:string;
  btnLabel:string;
  link:string;
  linkText:string;
}

const attemptData:attemptType[]=[
  {
    headerText:"ACCESS DENIED",
    btnLabel:"Understood",
    link:"/",
    linkText:"Request Access"
  },
  {
    headerText:"LOGIN FAILED",
    btnLabel:"Try Again",
    link:"/",
    linkText:"Reset Password"
  },
  {
    headerText:"LOGIN FAILED",
    btnLabel:"Try one more time",
    link:"/",
    linkText:"Reset Password"
  },
  {
    headerText:"LOGIN FAILED",
    btnLabel:"Understood",
    link:"#",
    linkText:" Appeal"
  },
  {
    headerText:"LOGIN FAILED",
    btnLabel:"Understood",
    link:"#",
    linkText:" Appeal"
  },
]

const Page = ({ params }: { params: { attempt: string } }) =>
  // {
  //   accessDenied=false,
  //   logInFailedAttempt1=false,
  //   logInFailedAttempt2=false,
  //   logInFailedAttempt3=false,
  //   logInFailedAttempt4 = true,
  // }: {
  //   accessDenied: boolean;
  //   logInFailedAttempt1: boolean;
  //   logInFailedAttempt2: boolean;
  //   logInFailedAttempt3: boolean;
  //   logInFailedAttempt4: boolean;
  // }

  {
    const currentStep = params.attempt;
    const [step, setStep] = useState<number>(parseInt(currentStep || "1"));
    const accessDenied = false;
    const logInFailedAttempt1 = false;
    const logInFailedAttempt2 = false;
    const logInFailedAttempt3 = false;
    const logInFailedAttempt4 = true;
    return (
      <div className=" flex-1 items-center justify-center text-[#FFFFFF]">
        <p className={` my-[32px] text-center text-[14px]`}>
          Bahan Branch <br /> Reception 1
        </p>
        <p className="  font-bold text-center text-[14px] mb-[48px]">
          {accessDenied && "ACCESS DENIED"}{" "}
          {logInFailedAttempt1 && "LOGIN FAILED"}
          {logInFailedAttempt2 && "LOGIN FAILED"}
          {logInFailedAttempt3 && "LOGIN FAILED"}
          {logInFailedAttempt4 && "LOGIN FAILED"}
        </p>
        {accessDenied && (
          <p className=" mb-2text-center text-[14px]">
            You are not an authorised personal at this terminal <br /> for
            access to our database and mainframe.
          </p>
        )}
        {logInFailedAttempt1 && (
          <p className=" mb-2 text-center text-[14px]">
            You attempted to login with incorrect login credentials <br />
            for the first time in order.
          </p>
        )}
        {logInFailedAttempt2 && (
          <p className=" mb-2 text-center text-[14px]">
            You attempted to login with incorrect login credentials <br />
            for the second time in order.
          </p>
        )}
        {logInFailedAttempt4 && (
          <p className=" mb-2 text-center text-[14px]">
            You attempted to login, and failed for 3 times in order, <br />
            hence your account is now banned.
          </p>
        )}
        <CapellaButton className=" rounded-lg text-[#FFFFFF] bg-[#363E49] w-[300px] h-[48px]">
          {accessDenied && " Understood"}
          {logInFailedAttempt1 && "Try Again"}
          {logInFailedAttempt2 && "Try one more time"}
          {logInFailedAttempt3 && " Understood"}
          {logInFailedAttempt4 && " Understood"}
        </CapellaButton>

        <p className=" w-[300px] h-[48px]  text-center text-[14px] pt-[16px]">
          <Link href={"#"}>
            {accessDenied && " Request Access"}
            {logInFailedAttempt1 && "Reset Password"}
            {logInFailedAttempt2 && "Reset Password"}
            {logInFailedAttempt3 && " Appeal"}
            {logInFailedAttempt4 && " Appeal"}
          </Link>
        </p>
      </div>
    );
  };

export default Page;
