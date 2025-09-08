"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";

export default function TopBarRight() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    router.push("/");
  };

  const handleProfile = () => {
    alert("Profile clicked (implement your profile page)");
    setMenuOpen(false);
  };

  return (
    <div className="flex flex-wrap justify-end items-center gap-2 w-full md:w-auto ml-0 md:ml-8">
      <button
        className="bg-[#FF7A00] hover:bg-[#ff8c1a] text-white font-semibold px-4 py-1 rounded-2xl flex items-center gap-2 text-base shadow-sm min-w-[100px] sm:min-w-[120px] flex-shrink-0
 h-9 cursor-pointer"
      >
        <svg
          width="20"
          height="20"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <rect x="4" y="4" width="16" height="16" rx="4" />
          <path d="M8 12h8" />
        </svg>
        Schedule call
      </button>
      <button
        className="border border-[#FF7A00] text-[#FF7A00] font-semibold px-4 py-1 rounded-2xl flex items-center gap-2 text-base bg-white hover:bg-[#FFF6F0] min-w-[100px] sm:min-w-[120px] flex-shrink-0
 h-9 cursor-pointer"
      >
        <svg
          width="20"
          height="20"
          fill="none"
          stroke="#FF7A00"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v8M8 12h8" />
        </svg>
        Add client
      </button>

      {/* Notification */}
      <div className="relative">
        <button className="w-8 h-8 flex items-center justify-center rounded-full bg-[#F7F7F7] hover:bg-[#EFEFEF] cursor-pointer">
          <svg
            width="20"
            height="20"
            fill="none"
            stroke="#23235F"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M18 16v-5a6 6 0 1 0-12 0v5l-1.5 1.5v.5h15v-.5z" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <span className="absolute top-2 right-2 w-2 h-2 bg-[#FF3B3B] rounded-full border-2 border-white"></span>
        </button>
      </div>

      {/* Avatar & Dropdown */}
      <div ref={dropdownRef} className="relative">
        <div
          onClick={() => setMenuOpen((open) => !open)}
          className="w-8 h-8 rounded-full overflow-hidden border border-[#EFEFEF] bg-[#F7F7F7] flex items-center justify-center cursor-pointer"
        >
          <Image
            src="/avatar-placeholder.png"
            alt="User"
            width={32}
            height={32}
            className="object-cover"
          />
        </div>

        {menuOpen && (
          <div className="absolute right-0 mt-2 w-36 bg-white border border-gray-200 rounded shadow-lg z-50">
            <button
              onClick={handleProfile}
              className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-[#23235F] cursor-pointer"
            >
              Profile
            </button>
            <button
              onClick={handleLogout}
              className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-[#FF3B3B] cursor-pointer"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
