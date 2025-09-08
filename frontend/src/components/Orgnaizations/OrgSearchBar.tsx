"use client";

import Image from "next/image";

interface Props {
  search: string;
  setSearch: (value: string) => void;
}

export default function OrgSearchBar({ search, setSearch }: Props) {
  return (
    <div className="flex items-center justify-between mb-6 h-[37.5px]">
      {/* Search Box */}
      <div className="relative w-96 h-full">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for clients, insights, etc"
          className="border rounded-lg w-full h-full pl-10 pr-4"
        />
        <Image
          src="/icons/search.jpg"
          alt="Search"
          width={16}
          height={16}
          className="absolute left-3 top-1/2 -translate-y-1/2"
        />
      </div>

      {/* Profile */}
      <div className="flex items-center gap-2 cursor-pointer">
        <Image
          src="/icons/profile.jpg"
          alt="Profile"
          width={32}
          height={32}
          className="rounded-full"
        />
        <span className="text-sm font-medium text-gray-700">Admin</span>
      </div>
    </div>
  );
}
