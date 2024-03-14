"use client";
import Link from "next/link";
import React, { useState } from "react";
import Image from "next/image";
import CapellaButton from "@/app/component/theme/Capella-Button";

const AuthenticationPage = () => {
  const [ssid, setSsid] = useState<boolean>(true);
  const [password, setPassword] = useState<boolean>(false);
  const changePage = () => {
    setSsid(false);
    setPassword(true);
  };
  return (
    <>
      <div className=" flex-1 items-center justify-center">
        <p
          className={` ${ssid && "mb-[48px]"
            } mt-[32px] text-center text-[14px]`}
        >
          Bahan Branch <br /> Reception 1
        </p>

        {ssid && (
          <p className=" text-center text-normal">What is your ID number?</p>
        )}
        {password && (
          <div className="  flex items-center justify-center">
            <div className={`w-20 h-20 relative rounded-full  `}>
              <Image
                className={`  w-full h-full object-cover rounded-full`}
                width={48}
                height={48}
                src={`https://img.icons8.com/?size=512&id=108652&format=png`}
                alt=""
              />
            </div>
          </div>
        )}
        <input
          type="text"
          className="  placeholder-c-white bg-transparent px-2 border border-[#CAC4D0] my-[16px] w-[300px] h-[48px] block  rounded-lg "
          placeholder={`${ssid ? "SSID #" : password ? "Password" : ""}`}
          required
        />
        {ssid && (
          <button
            onClick={changePage}
            className=" rounded-lg text-[#FFFFFF] bg-[#363E49] w-[300px] h-[48px]"
          >
            Next
          </button>
        )}
        {password && (
          <button className=" rounded-lg text-[#FFFFFF] bg-[#363E49] w-[300px] h-[48px]">
            Authenticate
          </button>
        )}

        {password && (
          <p className=" text-center text-[14px] pt-[16px]">
            <button
              onClick={() => {
                setSsid(true);
                setPassword(false);
              }}
            >
              Go back &nbsp;
            </button>
            | <Link href={"#"}>&nbsp; Reset Password</Link>
          </p>
        )}
      </div>
    </>
  );
};

export default AuthenticationPage;
