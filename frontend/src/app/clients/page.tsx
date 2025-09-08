"use client";
import { useState } from "react";
import Sidebar from "../../components/SideBar/SideBarMain";
import Topbar from "../../components/TopBar/TopBarMain";
import ClientsList from "../../components/Clients/ClientsList";

export default function ClientsPage() {
  const [collapsed, setCollapsed] = useState(false);
  const sidebarWidth = collapsed ? 72 : 200;

  return (
    <div className="flex min-h-screen bg-white font-sans">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <div
        className="flex-1 transition-all duration-200"
        style={{ marginLeft: sidebarWidth }}
      >
        <Topbar collapsed={collapsed} />
        <ClientsList />
      </div>
    </div>
  );
}
