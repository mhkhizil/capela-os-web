"use client";

import clsx from "clsx";
import CapellaButton from "../../theme/Capella-Button";
import Image from "next/image";

import { useSideBar } from "@/app/context/sidebarContext";
import Link from "next/link";
import { Tab, useNavTab } from "@/app/context/navTabCcontext";
import React from "react";

const SideBar = () => {
  const sideBar = useSideBar();
  const navTab = useNavTab();
  const onMainMenuClick = (id: string) => {
    sideBar.routes.map((route) => {
      if (route.route.id == id) {
        route.setSelected(!route.isSelected);
      }
    });
  };

  const addTab = (id: string, label: string, path: string) => {
    const newTab: Tab = {
      id: id + Date.now().toString(),
      isSelected: true,
      label: label,
      path: path,
    };
    navTab.onAdd(newTab);
    // navTab.onSelect(newTab.id)
  };

  return (
    <div
      className={clsx(
        "flex flex-col relative h-screen bg-bg-sidebar items-center pt-[32px] transition-all duration-700 ease-in-out",
        {
          "w-[80px]": sideBar.isCollpase,
          "w-[200px]": !sideBar.isCollpase,
        }
      )}
    >
      <div className="flex flex-row items-center w-full justify-center gap-x-[2px] ">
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
        {!sideBar.isCollpase && (
          <div className="flex items-center ">
            <span className="flex w-full h-full items-end text-[18px]">
              <span className="font-bold text-white">{"Grumman H..."}</span>
            </span>
          </div>
        )}
      </div>
      <div className="flex w-full justify-center">
        <CapellaButton
          className={clsx(
            " bg-[#FE6226] text-[14px] h-[48px] mt-[16px] transition-all duration-700 ease-in-out",
            {
              "w-[48px]": sideBar.isCollpase,
              "w-[150px]": !sideBar.isCollpase,
            }
          )}
        >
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
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {!sideBar.isCollpase && (
              <>
                <span className="text-[14px] transition-all duration-700 ease-in-out">
                  Exchange
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="7"
                  viewBox="0 0 14 7"
                  fill="none"
                  className="transition-all duration-700 ease-in-out"
                >
                  <path
                    d="M12.8341 0.5L7.00081 6.33333L1.16748 0.5"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </>
            )}
          </div>
        </CapellaButton>
      </div>
      <div className=" w-full flex-grow h-[60vh] flex-shrink-0 flex-col overflow-x-hidden mt-10 overflow-y-scroll  custom-scrollbar-sidebar items-center justify-center  px-[16px]">
        {sideBar.routes.map((route) => (
          <React.Fragment key={`frag-${route?.route.id}}`}>
            <div
              className="w-full  mt-[16px] flex-shrink-0"
              key={`route-${route?.route.id}}`}
            >
              <div className=" flex-col text-white w-full items-center justify-center">
                <div
                  key={`click-${route?.route.id}}`}
                  onClick={() => {
                    onMainMenuClick(route.route.id);
                  }}
                  className={clsx(
                    "flex flex-row w-full items-center text-[14px] p-[11px] gap-x-[14.5px] hover:bg-[#35465E] rounded-[8px]",
                    {
                      " ": !sideBar.isCollpase,
                      "ml-[0px] place-content-center": sideBar.isCollpase,
                    }
                  )}
                >
                  <div>{route?.route.icon}</div>
                  {!sideBar.isCollpase && (
                    <>
                      <div
                        className={clsx(
                          "transition-opacity duration-[800ms] flex items-center w-full justify-center",
                          {
                            "opacity-100": !sideBar.isCollpase,
                            "opacity-0": sideBar.isCollpase,
                          }
                        )}
                      >
                        <span>{route?.route.label}</span>
                        <div className="flex w-full justify-end place-content-end pr-[5px]">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="9"
                            height="14"
                            viewBox="0 0 9 14"
                            fill="none"
                            className={clsx(
                              "transition-all duration-200 ease-in-out",
                              {
                                "rotate-90": route?.isSelected,
                                "rotate-0": !route?.isSelected,
                              }
                            )}
                          >
                            <path
                              d="M1.5 1.16669L7.33333 7.00002L1.5 12.8334"
                              stroke="white"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <div
                  className={clsx(
                    " text-[14px] flex-col items-center transition-all duration-200 ease-in-out",
                    {
                      flex: route?.isSelected,
                      hidden: !route?.isSelected,
                    }
                  )}
                >
                  <ul className="flex  place-content-center flex-col gap-y-2 w-full animate-dropdown pl-[28px]">
                    {route?.route.subMenu?.map((sm) => (
                      <li
                        className=" rounded-[8px] border-[2px] border-[#1D2127] hover:border-[#363E49]  py-[11px]  pl-[8px] items-center active:bg-[#363E49]"
                        key={sm.id}
                      >
                        <Link
                          href={sm.path === "" ? "#" : sm.path}
                          className=""
                          onClick={() => addTab(sm.id, sm.label, sm.path)}
                          key={sm.id}
                        >
                          <div className="flex w-full items-center   ">
                            {/* {!sideBar.isCollpase && <div className="h-[10px] flex-shrink-0 w-[10px] rounded-full bg-white"></div>} */}
                            <div className="line-clamp-1 list-disc mr-[8px] w-3/4">
                              {sm.label}
                            </div>
                            <div className="flex w-1/4">
                              {!sideBar.isCollpase && (
                                <div className="h-[20px] flex flex-shrink-0 w-[20px] rounded-[2px] bg-[#186ADE] items-center justify-center">
                                  0
                                </div>
                              )}
                            </div>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {route?.route.underline && (
                  <>
                    {!sideBar.isCollpase && (
                      <div
                        className={clsx(
                          "text-white flex w-full transition-all duration-1000 ",
                          {
                            "opacity-100": !sideBar.isCollpase,
                            "opacity-0": sideBar.isCollpase,
                          }
                        )}
                      >
                        ------------------------
                      </div>
                    )}
                    {sideBar.isCollpase && (
                      <div
                        className={clsx(
                          "text-white flex w-full transition-all duration-1000 cursor-none",
                          {
                            "opacity-100": sideBar.isCollpase,
                            "opacity-0": !sideBar.isCollpase,
                          }
                        )}
                      >
                        ------
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>
      <div
        onClick={() => sideBar.toggleCollapse(!sideBar.isCollpase)}
        className={clsx(
          "flex-shrink-0 mt-[35px]  hover:cursor-pointer items-center justify-center w-full  mb-[40px] px-[16px]",
          {
            "": !sideBar.isCollpase,
            "": sideBar.isCollpase,
          }
        )}
      >
        <div className="flex w-full items-center justify-start p-[11px] gap-x-[10.4px] hover:bg-[#252930] rounded-[8px]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="14"
            viewBox="0 0 16 14"
            fill="none"
            className={clsx("transition-all duration-700 ease-in-out", {
              "rotate-180": sideBar.isCollpase,
              "rotate-0": !sideBar.isCollpase,
            })}
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M1.00049 0.000488281C1.26571 0.000488281 1.52006 0.105845 1.70759 0.293381C1.89513 0.480918 2.00049 0.735272 2.00049 1.00049L2.00049 13.0005C2.00049 13.2657 1.89513 13.5201 1.70759 13.7076C1.52006 13.8951 1.26571 14.0005 1.00049 14.0005C0.735272 14.0005 0.480917 13.8951 0.293381 13.7076C0.105844 13.5201 0.000488281 13.2657 0.000488281 13.0005L0.000488281 1.00049C0.000488281 0.735272 0.105844 0.480918 0.293381 0.293381C0.480917 0.105845 0.735272 0.000488281 1.00049 0.000488281ZM8.70749 3.29349C8.89496 3.48102 9.00027 3.73532 9.00027 4.00049C9.00027 4.26565 8.89496 4.51996 8.70749 4.70749L7.41449 6.00049L15.0005 6.00049C15.2657 6.00049 15.5201 6.10585 15.7076 6.29338C15.8951 6.48092 16.0005 6.73527 16.0005 7.00049C16.0005 7.2657 15.8951 7.52006 15.7076 7.70759C15.5201 7.89513 15.2657 8.00049 15.0005 8.00049L7.41449 8.00049L8.70749 9.29349C8.803 9.38574 8.87918 9.49608 8.93159 9.61808C8.984 9.74009 9.01158 9.87131 9.01274 10.0041C9.01389 10.1369 8.98859 10.2685 8.93831 10.3914C8.88803 10.5143 8.81378 10.626 8.71988 10.7199C8.62599 10.8138 8.51434 10.888 8.39144 10.9383C8.26855 10.9886 8.13687 11.0139 8.00409 11.0127C7.87131 11.0116 7.74009 10.984 7.61808 10.9316C7.49608 10.8792 7.38573 10.803 7.29349 10.7075L4.29349 7.70749C4.10602 7.51996 4.0007 7.26565 4.0007 7.00049C4.0007 6.73532 4.10602 6.48102 4.29349 6.29349L7.29349 3.29349C7.48102 3.10602 7.73532 3.0007 8.00049 3.0007C8.26565 3.0007 8.51996 3.10602 8.70749 3.29349Z"
              fill="white"
            />
          </svg>
          {!sideBar.isCollpase && (
            <span
              className={clsx(
                "text-white text-[14px] transition-all duration-1000",
                {
                  "": !sideBar.isCollpase,
                  "": sideBar.isCollpase,
                }
              )}
            >
              Collpase
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default SideBar;
