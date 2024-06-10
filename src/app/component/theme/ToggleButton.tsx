"use client";

import clsx from "clsx";
import { useState } from "react";

type ButtonProps = {
  otherProps?: any;
  exchangeSecurityInput?: boolean;
  exchangeListInput?:boolean,
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const ToggleButton = ({
  exchangeSecurityInput=false,
  exchangeListInput=false,
  otherProps,
  className,
  ...props
}: ButtonProps) => {
  const [currentState, setCurrentState] = useState<boolean>(false);
  return (
    <button
      {...props}
      className={clsx(
        `relative flex translate-x-0 items-center   p-[10px] ${className}`,
        {
          "": !currentState,
          "": currentState,
        }
      )}
      onClick={() => setCurrentState(!currentState)}
    >
      {exchangeSecurityInput && (
        <div
          className={clsx(
            "absolute inset-0 flex items-center justify-center",
            "pointer-events-none" // Ensure the text doesn't interfere with button clicks
          )}
        >
          <p
            className={`text-center ${
              !currentState ? "text-white" : "text-[#34C85A]"
            }`}
          >
            {!currentState ? "Controlled" : "Free Float"}
          </p>
        </div>
      )}
      {
        exchangeListInput && (
          <div
          className={clsx(
            "absolute inset-0 flex items-center justify-center",
            "pointer-events-none" // Ensure the text doesn't interfere with button clicks
          )}
        >
          <p
            className={`text-center text-white
            `}
          >
           List
          </p>
        </div>
        )
      }

      <div
        className={clsx(
          "h-full flex-shrink bg-transparent transition-all duration-300 ease-linear ",
          currentState ? "w-full" : "w-0"
        )}
      ></div>
      <div
        className={clsx(
          " h-[28px] w-[28px] flex-shrink-0 rounded-full  bg-[#FFFFFF]"
          // currentState ? "animate-spring-slide translate-x-full" : "translate-x-0",
        )}
      ></div>
    </button>
  );
};

export default ToggleButton;
