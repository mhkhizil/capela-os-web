"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import CapellaButton from "@/app/component/theme/Capella-Button";

import { useTerminalDetails } from "@/app/hooks/terminalHooks";
import { useSsidDetails } from "@/app/hooks/ssidHooks";
import { json } from "stream/consumers";
import { useLogIn } from "@/app/hooks/loginHooks";
import {  useRouter } from "next/navigation";

const AuthenticatedLogin = ({uuid}:{uuid:string}) => {
  const [ssid, setSsid] = useState<boolean>(true);
  const [ssidValue, setSsidValue] = useState("");
  const [ssidDetailsValue, setSsidDetailValue] = useState({});
  const [password, setPassword] = useState<boolean>(false);
  const [passwordValue, setPasswordValue] = useState("");
  const [OTP, setOTP] = useState<boolean>(false);
  const [fetchEnabled, setFetchEnabled] = useState<boolean>(false);
  const [homePage, setHomePage] = useState<boolean>(false);
  const router = useRouter();

  // const [terminalDetails, setTerminalDetails] = useState<any>();
  // console.log(ssidValue);

  const ssidDetails = useSsidDetails(ssidValue, fetchEnabled);

  const ssidHandler = () => {
    if (ssidValue) {
      setSsid(false);
      setPassword(true);
      setOTP(false);
      setFetchEnabled(true);
      setHomePage(false);
    }
  };
  const authenticateHandler = () => {
    login.mutate({
      device_uuid: uuid,
      ssid: ssidValue,
      password: passwordValue,
    });
    setHomePage(true);
    setSsid(false);
    setPassword(false);
    setOTP(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      if (ssid) {
        ssidHandler();
      } else if (password) {
        authenticateHandler();
      }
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
          className={`${homePage && "mb-[8px]"}  ${ssid && "mb-[48px]"} ${
            OTP && "mb-[48px]"
          }  ${password && "mb-[6px]"} mt-[32px] text-center text-[14px]`}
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
        {homePage && (
          <div className="flex  items-center justify-center">
            <div className=" hover:opacity-70 cursor-pointer flex items-center justify-center rounded-lg  bg-[#032169] w-[300px] h-[150px]  ">
            <p className="text-white text-[14px]">Identity</p>
            </div>
            <div className=" hover:opacity-70  cursor-pointer flex items-center justify-center rounded-lg  mx-5 bg-[#FFC102] w-[300px] h-[150px] ">
            <p className="text-white text-[14px]">Banking</p>
            </div>
            <div onClick={()=>{
            router.push("/Dashboard");
            }} className=" hover:opacity-70  cursor-pointer flex items-center justify-center  rounded-lg  bg-[#FC6621] w-[300px] h-[150px] ">
            <p className="text-white text-[14px]">Exchange</p>
            </div>
          </div>
        )}
        {!homePage && (
          <input
            type={ssid ? `text` : "password"}
            className={`  placeholder-c-white bg-transparent px-2 border border-[#CAC4D0] focus:outline-none ${
              !OTP ? "mt-[8px] mb-[16px]" : "my-[16px]"
            }   w-[300px] h-[48px] block  rounded-lg `}
            onChange={(e) => {
              ssid ? setSsidValue(e.target.value) : "";
              password ? setPasswordValue(e.target.value) : "";
              // console.log(passwordValue);
            }}
            onKeyDown={handleKeyDown}
            value={ssid ? ssidValue : password ? passwordValue : ""}
            placeholder={`${
              ssid ? "SSID #" : password ? "Password" : OTP ? "OTP" : ""
            }`}
            required
          />
        )}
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
          onClick={authenticateHandler}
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
              setPasswordValue("");
              setSsidValue("");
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

export default AuthenticatedLogin;
