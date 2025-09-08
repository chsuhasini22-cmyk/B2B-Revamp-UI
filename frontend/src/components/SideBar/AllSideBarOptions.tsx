import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaFileAlt, FaRegCalendarAlt } from "react-icons/fa";
import { FiTrendingUp } from "react-icons/fi";
import { IoSettingsSharp } from "react-icons/io5";
import { MdMessage, MdHomeFilled } from "react-icons/md";
import { FaUsers } from "react-icons/fa";

interface SidebarSettingsProps {
  collapsed: boolean;
}

const items = [
  { icon: "home", label: "Home", href: "/home" },
  { icon: "trends", label: "Trends", href: "/trends" },
  { icon: "clients", label: "Clients", href: "/clients" },
  { icon: "reports", label: "Reports", href: "/reports" },
  { icon: "messages", label: "Messages", href: "/messages" },
  { icon: "calendar", label: "Calendar", href: "/calendar" },
  { icon: "settings", label: "Settings", href: "/settings" },
];

const getIcon = (name: string) => {
  switch (name) {
    case "home":
      return <MdHomeFilled />;
    case "trends":
      return <FiTrendingUp />;
    case "clients":
      return <FaUsers />;
    case "reports":
      return <FaFileAlt />;
    case "messages":
      return <MdMessage />;
    case "calendar":
      return <FaRegCalendarAlt />;
    case "settings":
      return <IoSettingsSharp />;
    default:
      return null;
  }
};

const AllSideBarSettings = ({ collapsed }: SidebarSettingsProps) => {
  const pathname = usePathname();
  return (
    <nav
      className={`flex flex-col ${
        collapsed ? "gap-4" : "gap-2"
      } w-full items-center`}
    >
      {items.map((item) => (
        <Link
          href={item.href}
          key={item.label}
          className={`group flex items-center ${
            collapsed ? "justify-center" : "gap-2 justify-start"
          } ${collapsed ? "px-0" : "px-1.5"} ${
            collapsed ? "py-1" : "py-1.5"
          } rounded-lg transition-colors font-medium text-sm ${
            pathname === item.href
              ? "bg-[#23235F] text-white font-semibold"
              : "hover:bg-[#F7F7F7] text-[#23235F]"
          } relative w-full ${collapsed ? "h-10 w-10 mx-auto" : ""}`}
          style={{ minHeight: collapsed ? 36 : 32 }}
        >
          <span
            className={`flex items-center justify-center transition-colors ${
              pathname === item.href ? "text-white" : "text-[#23235F]"
            } ${collapsed ? "w-7 h-7 text-xl" : "w-6 h-6 text-base"}`}
          >
            {getIcon(item.icon)}
          </span>
          {!collapsed && (
            <span className="transition-colors group-hover:text-[#23235F]">
              {item.label}
            </span>
          )}
        </Link>
      ))}
    </nav>
  );
};

export default AllSideBarSettings;
