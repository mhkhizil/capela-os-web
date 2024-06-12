import Image from "next/image";


const AuthLayout = ({
  isAuthenticated = false,
  children,
}: {
  isAuthenticated: boolean;
  children: React.ReactNode;
}) => {
  return (
    // className={clsx("flex w-full items-center justify-center flex-col", {
    //     "bg-white": !isAuthenticated,
    //     "bg-[#1D2127]": isAuthenticated,
    //   })}
    <div
      className={` flex w-full min-h-screen  flex-col items-center justify-center  ${!isAuthenticated ? "bg-authenticated text-c-black" : "bg-bg-authenticated text-c-white"
        }`}
    >
      <div className="flex flex-row items-end w-full h-full justify-center gap-x-[2px] ">
        <div className="flex items-center ">
          <span className="flex w-full h-full items-end text-[18px]">
            <span className="font-bold">
              {"Grumman"} <span className="font-normal"> {"Holdings"}</span>
            </span>
          </span>
        </div>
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
      </div>
      <div className="">{children}</div>

      <footer className={"flex w-full absolute text-normal bottom-0 justify-end mb-[40px] mr-[50px]"}>
        All rights reserved by Grumman Investment Holdings Limited.
      </footer>
    </div>
  );
};

export default AuthLayout;
