"use client";
import { useEffect, useState } from "react";
import TopBarLeft from "./TopBarLeft";
import TopBarRight from "./TopBarRight";

export default function TopbarMain({ collapsed }: { collapsed: boolean }) {
  const [searchBarWidth, setSearchBarWidth] = useState("w-140");

  useEffect(() => {
    setSearchBarWidth(collapsed ? "w-full" : "w-140");
  }, [collapsed]);

  return (
    <header className="w-full bg-white px-4 sm:px-6 md:px-2 z-50 sticky top-0 border-b-2 border-gray-100">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-2 mb-4">
        <TopBarLeft searchBarWidth={searchBarWidth} />
        <TopBarRight />
      </div>
    </header>
  );
}
