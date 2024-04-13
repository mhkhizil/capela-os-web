import React from "react";
import { sidebarRoute } from "./sidebarConfig";
import clsx from "clsx";
import CapellaButton from "../../theme/Capella-Button";
import Image from "next/image";

const SideBar = () => {
  const route = sidebarRoute;
  return (
    <div
      className={clsx(
        "flex flex-col min-h-screen bg-bg-sidebar w-[200px] items-center pt-[32px]",
        { "w-[100px]": !"sdf" }
      )}
    >
      <div className="flex flex-row items-center w-full h-full justify-center gap-x-[2px] ">
        <div className="">
          <Image
            alt="invalid image"
            width={48}
            height={48}
            className=""
            src={
              "https://tollgate-upload.s3.ap-southeast-1.amazonaws.com/capella_os_icon.png"
            }
          />
        </div>
        <div className="flex items-center ">
          <span className="flex w-full h-full items-end text-[18px]">
            <span className="font-bold text-white">{"Grumman H..."}</span>
          </span>
        </div>
      </div>
      <CapellaButton className="w-[150px] bg-[#FE6226] h-[48px] my-[16px] ">
        <div className="flex w-full flex-row items-center justify-center gap-x-[14.5px]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M3.83333 11.3325V1.33252M3.83333 1.33252L0.5 4.66585M3.83333 1.33252L7.16667 4.66585M12.1667 4.66585V14.6659M12.1667 14.6659L15.5 11.3325M12.1667 14.6659L8.83333 11.3325"
              stroke="white"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span>Exchange</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="7"
            viewBox="0 0 14 7"
            fill="none"
          >
            <path
              d="M12.8341 0.5L7.00081 6.33333L1.16748 0.5"
              stroke="white"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
      </CapellaButton>
      <div className="flex w-full flex-col items-start justify-start">
        {sidebarRoute.map((route) => (
          <>
            <div className="flex flex-row text-white w-full items-center mr-[24px] justify-center gap-x-[14.5px]">
              {route?.icon}
              {route?.label}
            </div>
          </>
        ))}
      </div>
    </div>
  );
};

export default SideBar;
