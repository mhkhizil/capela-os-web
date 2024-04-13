import SideBar from "../component/Layout/sidebar/sidebar";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-row w-full">
      <div>
        <SideBar />
      </div>

      <div className="flex flex-col w-full items-center justify-center min-h-screen">
        {children}
      </div>
    </div>
  );
};

export default layout;
