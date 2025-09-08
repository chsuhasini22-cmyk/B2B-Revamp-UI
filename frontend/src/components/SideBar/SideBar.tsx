import React from "react";
import { FaHome, FaChartBar, FaUsers, FaFileAlt, FaCommentDots, FaCalendarAlt, FaCog, FaBuilding } from "react-icons/fa";

const menuItems = [
  { label: "Home", icon: <FaHome />, active: true },
  { label: "Trends", icon: <FaChartBar /> },
  { label: "Clients", icon: <FaUsers /> },
  { label: "Organizations", icon: <FaBuilding /> },
  { label: "Reports", icon: <FaFileAlt /> },
  { label: "Messages", icon: <FaCommentDots /> },
  { label: "Calendar", icon: <FaCalendarAlt /> },
  { label: "Settings", icon: <FaCog /> },
];

export default function SideBar() {
  return (
    <aside className="h-screen w-56 bg-white flex flex-col items-center pt-8 border-r border-gray-100">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-12">
        <span className="text-3xl font-bold text-[#23235F]">Live150</span>
      </div>
      {/* Menu */}
      <nav className="flex flex-col gap-6 w-full px-6">
        {menuItems.map((item) => (
          <div
            key={item.label}
            className={`flex items-center gap-3 px-4 py-2 rounded-full cursor-pointer text-[#23235F] font-medium text-base transition-all ${item.active ? "bg-[#3B2E7E] text-white" : "hover:bg-[#F3F3FF]"}`}
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </nav>
    </aside>
  );
}
