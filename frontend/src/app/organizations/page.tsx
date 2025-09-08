"use client";

import { useState, useRef } from "react";
import { useAppSelector } from "@/store/hooks";
import DashboardLayout from "@/components/Orgnaizations/DashboardLayout" // <-- new layout
import Topbar from "@/components/TopBar/TopBarMain";
import OrgTable from "@/components/Orgnaizations/OrgTable";
import OrgHeader from "@/components/Orgnaizations/OrgHeader";

export default function OrgPage() {
  const [collapsed, setCollapsed] = useState(false);
  const orgs = useAppSelector((state) => state.orgs.orgs); // <-- use Redux state
  const [showEditColumns, setShowEditColumns] = useState(false);
  const [editColumnsHover, setEditColumnsHover] = useState(false);
  const editColumnsTimer = useRef<NodeJS.Timeout | null>(null);
  const [search, setSearch] = useState("");
  const [sortValue, setSortValue] = useState<"asc" | "desc">("asc");
  const [selectedColumn, setSelectedColumn] = useState<string | null>(null);

  // ...existing code...
  // Search input removed as requested
  let filtered = orgs.filter((org) =>
    [org.name, org.country, org.administrator, org.email, org.contact]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  filtered = [...filtered].sort((a, b) => {
    if (sortValue === "asc") return a.name.localeCompare(b.name);
    return b.name.localeCompare(a.name);
  });

  return (
    <DashboardLayout collapsed={collapsed} setCollapsed={setCollapsed}>
      <Topbar collapsed={collapsed} />
      <OrgHeader
        showEditColumns={showEditColumns}
        setShowEditColumns={setShowEditColumns}
        editColumnsHover={editColumnsHover}
        setEditColumnsHover={setEditColumnsHover}
        editColumnsTimer={editColumnsTimer}
        selectedColumn={selectedColumn}
        setSelectedColumn={setSelectedColumn}
      />
      <OrgTable
        showEditColumns={selectedColumn !== null}
        selectedColumn={selectedColumn}
      />
    </DashboardLayout>
  );
}
