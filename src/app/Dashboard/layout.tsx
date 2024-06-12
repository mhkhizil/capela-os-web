import NavTab from "../component/Layout/navTab/navTab";
import SideBar from "../component/Layout/sidebar/sidebar";
import { NavTabProvider } from "../context/navTabCcontext";
import { SideBarProvider } from "../context/sidebarContext";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-row w-full bg-bg-sidebar">
      <NavTabProvider>
        <SideBarProvider>
          <div>
            <SideBar />
          </div>

          <div className="flex flex-col w-full items-center overflow-x-auto bg-[#252930]">
            <div className="flex w-full h-[64px] overflow-x-auto bg-bg-sidebar"></div>
            <NavTab/>
            <div className="flex w-full h-[calc(100vh-96px)] border-white border-l-[1px] border-t-[1px] overflow-y-auto overflow-x-auto custom-scrollbar">
              {children}
            </div>
          </div>
        </SideBarProvider>
      </NavTabProvider>
    </div>
  );
};

export default layout;
