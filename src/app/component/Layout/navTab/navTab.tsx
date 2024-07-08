"use client";

import React, { useState } from "react";

import clsx from "clsx";
import { useNavTab } from "@/app/context/navTabCcontext";
import { useRouter } from "next/navigation";

const NavTab = () => {
  const navTab = useNavTab();
  const router = useRouter();
  const tabSelect = (id: string, path: string) => {
    navTab.onSelect(id);
    router.push(path);
  };
  const getTruncatedText = (
    text: string,
    maxWidth: number,
    fontSize: number
  ) => {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (context) {
      context.font = `${fontSize}px sans-serif`;

      if (context.measureText(text).width <= maxWidth) {
        return text;
      }

      let truncated = text;
      while (context.measureText(truncated + "...").width > maxWidth) {
        truncated = truncated.slice(0, -1);
      }

      return truncated + "...";
    }
    return text;
  };

  return (
    <div className="flex w-full  overflow-x-auto bg-[#1D2127]">
      {navTab.tabs.map((tab, i) => (
        <div
          className={clsx(
            " w-full sm:w-[120px] flex h-auto flex-shrink-0 flex-row relative  items-center  backdrop-blur rounded-t-[5px] group hover:cursor-pointer",
            {
              "bg-bg-sidebar text-white ": tab.isSelected,
              "bg-bg-sidebar text-gray-400": !tab.isSelected,
            }
          )}
          key={tab.id}
          onClick={() => tabSelect(tab.id, tab.path || "#")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 112 26"
            fill="none"
            className={clsx("w-full",{
              "":tab.isSelected,
              "border-r-[2.5px]  border-[#252930]":!tab.isSelected,
            })}
          >
            <path
              d={tab.isSelected ? "M0.5 8C0.5 3.85786 3.85786 0.5 8 0.5H98.3825C101.712 0.5 104.642 2.6944 105.579 5.8888L111.332 25.5H0.5V8Z" :"M0.5 0.5 H111.5 V25.5 H0.5 Z"}
              fill={tab.isSelected ? "#252930" : "#1D2127"}
              stroke={tab.isSelected ? "white" : "none"}
              
              className={clsx("",{
                "group-hover:fill-[#252930]":!tab.isSelected,
              })}
            />
            <text
              x="30%"
              y="55%"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="white"
              className="text-sm font-medium"
            >
              {getTruncatedText(tab.label, 60, 14)}
            </text>
            <g
              transform="translate(80, 3.8)"
              onClick={(e) => {
                e.stopPropagation();
                // console.log("removed");
                navTab.onRemove(tab.id);
              }}
              className="cursor-pointer"
            >
              <rect x="-4" y="-4" width="24" height="24" fill="transparent" />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="white"
                height={18}
                width={18}
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </g>
          </svg>
        </div>
      ))}
    </div>
  );
};

export default NavTab;
