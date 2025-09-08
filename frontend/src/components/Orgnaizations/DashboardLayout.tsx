import React, { ReactNode } from "react";
import {
  Home,
  Building2,
  Users,
  Lock,
  CreditCard,
  LifeBuoy,
  Settings,
} from "lucide-react";

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        style={{
          display: "flex",
          width: 240,
          padding: "32px 20px 32px 32px",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
          flexShrink: 0,
          alignSelf: "stretch",
          background: "#fff",
          borderRight: "1px solid #D8D8D8",
        }}
      >
        {/* Logo */}
        <div className="flex flex-col w-full">
          <div className="flex items-center gap-2 mb-12">
            <img src="/Live150.png" alt="Live150 Logo" className="w-10 h-10" />
            <span className="text-2xl font-bold text-[#23235F]">Live150</span>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-2 w-full">
            <a
              href="#"
              className="flex items-center gap-3 py-2 px-3 rounded-md cursor-pointer text-[#23235F] font-medium hover:bg-[#F3F3FF]"
            >
              <Home size={20} /> Dashboard
            </a>

            <a
              href="#"
              className="flex items-center gap-3 py-2 px-3 rounded-md cursor-pointer bg-[#3B2E7E] text-white font-medium"
            >
              <Building2 size={20} /> Organisations
            </a>

            <a
              href="#"
              className="flex items-center gap-3 py-2 px-3 rounded-md cursor-pointer text-[#23235F] font-medium hover:bg-[#F3F3FF]"
            >
              <Users size={20} /> Manage Roles
            </a>

            <a
              href="#"
              className="flex items-center gap-3 py-2 px-3 rounded-md cursor-pointer text-[#23235F] font-medium hover:bg-[#F3F3FF]"
            >
              <Lock size={20} /> System Features
            </a>

            <a
              href="#"
              className="flex items-center gap-3 py-2 px-3 rounded-md cursor-pointer text-[#23235F] font-medium hover:bg-[#F3F3FF]"
            >
              <CreditCard size={20} /> Billing
            </a>

            <a
              href="#"
              className="flex items-center gap-3 py-2 px-3 rounded-md cursor-pointer text-[#23235F] font-medium hover:bg-[#F3F3FF]"
            >
              <LifeBuoy size={20} /> Support Request
            </a>

            <a
              href="#"
              className="flex items-center gap-3 py-2 px-3 rounded-md cursor-pointer text-[#23235F] font-medium hover:bg-[#F3F3FF]"
            >
              <Settings size={20} /> Settings
            </a>
          </nav>
        </div>

        {/* Invite Organization Button */}
        <div className="w-full mt-6">
          <button className="text-[#FF5E17] font-semibold w-full py-2 rounded hover:bg-orange-50">
            + Invite organization
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col" style={{ width: 1016 }}>
        {/* Top Navbar */}
        

        {/* Page Content */}
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
