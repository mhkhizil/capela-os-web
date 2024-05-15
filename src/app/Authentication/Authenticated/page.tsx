"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import CapellaButton from "@/app/component/theme/Capella-Button";

import { useTerminalDetails } from "@/app/hooks/terminalHooks";
import { useSsidDetails } from "@/app/hooks/ssidHooks";
import { json } from "stream/consumers";
import { useLogIn } from "@/app/hooks/loginHooks";

const AuthenticationPage = () => {
  const [ssid, setSsid] = useState<boolean>(true);
  const [ssidValue, setSsidValue] = useState("");
  const [ssidDetailsValue, setSsidDetailValue] = useState({});
  const [password, setPassword] = useState<boolean>(false);
  const [passwordValue,setPasswordValue]=useState("");
  const [OTP, setOTP] = useState<boolean>(false);
  const [fetchEnabled, setFetchEnabled] = useState<boolean>(false);
  // const [terminalDetails, setTerminalDetails] = useState<any>();
  // console.log(ssidValue);

  const ssidDetails = useSsidDetails(ssidValue, fetchEnabled);
  
  
  const ssidHandler =  () => {
  
    if (ssidValue) {
      setSsid(false);
      setPassword(true);
      setOTP(false);
      setFetchEnabled(true);
    }
  };
  const terminalDetails = useTerminalDetails();

  const login = useLogIn();
  

  const changeAvater = () => {};
  // if (terminalDetails?.isError) {
  //   alert("error occur while fetching");
  // } else alert("terminal data:" + terminalDetails?.data);

  return (
    <div className=" h-[270px]">
      <div className=" flex-1 items-center justify-center">
        <p
          className={` ${ssid && "mb-[48px]"} ${
            OTP && "mb-[48px]"
          }  ${
            password && "mb-[6px]"
          } mt-[32px] text-center text-[14px]`}
        >
          {terminalDetails?.data?.branch?.branch_name || "---"} <br />{" "}
          {terminalDetails?.data?.terminal?.terminal_name || "---"}
        </p>
        {OTP && (
          <p className=" text-center text-normal">
            Enter your OTP we have just sent to your mobile.
          </p>
        )}
        {ssid && (
          <p className=" text-center text-normal">What is your ID number?</p>
        )}
        {password && (
          <div className="  flex items-center justify-center">
            <div className={`w-16 h-16 relative rounded-full  `}>
              <Image
                className={`  w-full h-full object-cover rounded-full`}
                width={40}
                height={40}
                src={
                  ssidDetails?.data?.avatar
                    ? ssidDetails?.data?.avatar
                    : `https://img.icons8.com/?size=512&id=108652&format=png`
                }
                alt=""
              />
            </div>
          </div>
        )}
        <input
          type={ssid ?`text`:"password"}
          className={`  placeholder-c-white bg-transparent px-2 border border-[#CAC4D0] ${!OTP ? 'mt-[8px] mb-[16px]':'my-[16px]'}   w-[300px] h-[48px] block  rounded-lg `}
         
          onChange={(e) => {
            ssid ? setSsidValue(e.target.value) : "";
            password?setPasswordValue(e.target.value):"";
            // console.log(passwordValue);
            
          }}
          value={ssid ? ssidValue : password?passwordValue:""}
          placeholder={`${
            ssid ? "SSID #" : password ? "Password" : OTP ? "OTP" : ""
          }`}
          required
        />
        {OTP && (
          <CapellaButton className=" rounded-lg text-[#FFFFFF] bg-[#363E49] w-[300px] h-[48px]">
            Request
          </CapellaButton>
        )}
        {ssid && (
          <CapellaButton
            onClick={ssidHandler}
            className=" hover:opacity-80 cursor-pointer rounded-lg text-[#FFFFFF] bg-[#363E49] w-[300px] h-[48px]"
          >
            Next
          </CapellaButton>
        )}
        {password && (
          <CapellaButton
            onClick={() => {
              login.mutate({
                device_uuid: "",
                ssid: ssidValue,
                password: passwordValue,
              });
            }}
            className=" hover:opacity-80 cursor-pointer rounded-lg text-[#FFFFFF] bg-[#363E49] w-[300px] h-[48px]"
          >
            Authenticate
          </CapellaButton>
        )}

     
      </div>
         {password && (
          <p className=" text-center text-[14px] pt-[16px]">
            <button
              onClick={() => {
                setSsid(true);
                setPassword(false);
                setPasswordValue('');
                setSsidValue('');
                setFetchEnabled(false); // Disable the data fetch
              }}
            >
              Go back &nbsp;
            </button>
            | <Link href={"#"}>&nbsp; Reset Password</Link>
          </p>
        )}
    </div>
  );
};

export default AuthenticationPage;
