import SideBar from "../component/Layout/sidebar/sidebar";
import { SideBarProvider } from "../context/sidebarContext";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-row w-full bg-bg-sidebar">
      <SideBarProvider>
        <div>
          <SideBar />
        </div>

        <div className="flex flex-col w-full items-center overflow-x-auto bg-[#252930]">
          <div className="flex w-full h-[64px] overflow-x-auto bg-bg-sidebar"></div>
          {children}
        </div>
      </SideBarProvider>
    </div>
  );
};

export default layout;
