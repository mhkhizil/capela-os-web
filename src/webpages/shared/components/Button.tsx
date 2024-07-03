import clsx from "clsx";
import React from "react";

type IButtonProps = {
  onClick: CallableFunction;
  textSize?: number;
  textColor?: string;
  bgColor?: string;
  width?: number;
  height?: number;
  opacity?: number;
  borderRound?: number;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button = ({
  children,
  onClick,
  textSize = 14,
  textColor = "#FFFFFF",
  bgColor = "#363E49",
  width = 300,
  height = 48,
  opacity = 80,
  borderRound = 8,
}: IButtonProps) => {
  return (
    <button
      className={clsx(
        `bg-[${bgColor}] rounded-[${borderRound}px] text-[${textColor}] text-[${textSize}px] hover:opacity-${opacity} cursor-pointer w-[${width}px] h-[${height}px]`
      )}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
