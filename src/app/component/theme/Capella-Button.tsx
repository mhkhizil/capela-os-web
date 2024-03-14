import clsx from "clsx";
import React from "react";

type ButtonProps = {
  isLoading?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const CapellaButton = ({
  children,
  className,
  isLoading = false,
  ...props
}: ButtonProps) => {
  return (
    <button
      {...props}
      className={clsx(
        "bg-[#363E49] w-[300px] h-[48px] rounded-[8px] text-[#FFFFFF] py-[14px] text-normal",
        className
      )}
    >
      {isLoading ? "Loading..." : children}
    </button>
  );
};

export default CapellaButton;
