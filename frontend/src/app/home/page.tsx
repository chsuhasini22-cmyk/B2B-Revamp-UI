"use client";

import { useEffect, useState } from "react";

import ClientGrid from "../../components/Home/ClientEngagement/AllClients";
import BusinessAssessmentMain from "../../components/Home/BusinessAssessment/MainCard";
import MyGrowthMainCard from "../../components/Home/MyGrowth/MainCard";
import SideBarMain from "../../components/SideBar/SideBarMain";
import TopbarMain from "../../components/TopBar/TopBarMain";
import MenuBarMain from "../../components/Home/MenuBar/MenuBarMain";
import SortFilterBarMain from "../../components/SortFilterBar/SortFilterBarMain";

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("Client Engagement");

  useEffect(() => {
    setMounted(true);
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn !== "true") {
      // Redirect logic can be added here if needed
    }
  }, []);

  const sidebarWidth = collapsed ? 72 : 200;

  return (
    <div className="flex min-h-screen bg-white font-sans">
      <SideBarMain collapsed={collapsed} setCollapsed={setCollapsed} />
      <div
        className="flex-1 transition-all duration-200"
        style={{ marginLeft: sidebarWidth }}
      >
        <TopbarMain collapsed={collapsed} />

        {/* Menu Tabs */}
        <MenuBarMain activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Conditionally render filter bar */}
        {activeTab === "Client Engagement" && <SortFilterBarMain />}

        {/* Tab-specific content */}
        {mounted && (
          <>
            {activeTab === "Client Engagement" && <ClientGrid />}
            {activeTab === "Business Assessment" && <BusinessAssessmentMain />}
            {activeTab === "My Growth" && <MyGrowthMainCard />}
          </>
        )}
      </div>
    </div>
  );
}
