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
      className={` flex w-full min-h-screen items-center justify-center flex-col  ${
        !isAuthenticated ? "bg-white" : "bg-black"
      }`}
    >
      <div>
        <span className="font-normal">
          <span className="font-bold">Grumman</span> Holdings
        </span>
      </div>
      <div>{children}</div>
    </div>
  );
};

export default AuthLayout;
