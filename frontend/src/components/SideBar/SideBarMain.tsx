import SideBarIcon from "./SideBarIcon";
import AllSideBarOptions from "./AllSideBarOptions";

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
}

const SideBarMain = ({ collapsed, setCollapsed }: SidebarProps) => {
  return (
    <div className="flex h-screen">
      <aside
        className={`h-screen fixed top-0 left-2 z-10 ${
          collapsed ? "w-[72px]" : "w-[180px]"
        } bg-white flex flex-col items-center py-4 px-2 text-[#23235F] border-r border-[#EFEFEF] transition-all duration-200`}
      >
        <SideBarIcon collapsed={collapsed} setCollapsed={setCollapsed} />
        <AllSideBarOptions collapsed={collapsed} />
      </aside>
    </div>
  );
};

export default SideBarMain;
