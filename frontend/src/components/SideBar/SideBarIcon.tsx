import Image from "next/image";
import { Dispatch, SetStateAction } from "react";

interface SidebarIconProps {
  collapsed: boolean;
  setCollapsed: Dispatch<SetStateAction<boolean>>;
}

const SideBarIcon = ({ collapsed, setCollapsed }: SidebarIconProps) => {
  return (
    <div
      className={`flex items-center ${
        collapsed ? "justify-center" : "gap-3 justify-between"
      } mb-8 w-full px-1 relative mt-3`}
    >
      <Image
        src="/Live150.png"
        alt="Logo"
        width={collapsed ? 40 : 40}
        height={40}
      />
      {!collapsed && (
        <span
          className="text-2xl font-semibold mr-18"
          style={{ color: "#23235F" }}
        >
          Live150
        </span>
      )}
      <button
        className="absolute -right-7 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full bg-white border border-[#EFEFEF] shadow cursor-pointer z-10 mt-11"
        onClick={() => setCollapsed((v) => !v)}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        <svg
          width="18"
          height="18"
          fill="none"
          stroke="#FF7A00"
          strokeWidth="2"
          viewBox="0 0 24 24"
          style={{ transform: collapsed ? "rotate(180deg)" : undefined }}
        >
          <path d="M15 19l-7-7 7-7" />
        </svg>
      </button>
    </div>
  );
};

export default SideBarIcon;
