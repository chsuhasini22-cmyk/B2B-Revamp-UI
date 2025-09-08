"use client";
import React from "react";
import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-[#F8F8F8] flex flex-col">
      {/* Header */}
      <header className="w-full bg-[#E5E5E5] flex items-center justify-between px-12 py-6">
        <div className="flex items-center gap-3">
          <img src="/Live150.png" alt="Live150 Logo" className="w-10 h-10" />
          <span className="text-2xl font-bold text-[#23235F]">Live<span className="text-[#FF5E17]">150</span></span>
        </div>
        <div className="flex items-center gap-6">
          <button className="text-[#30286D] text-base font-medium bg-transparent border-none" onClick={() => router.push('/login')}>Login</button>
          <button className="bg-[#30286D] text-white px-6 py-2 rounded-lg font-semibold text-base" onClick={() => router.push('/register')}>Get started</button>
        </div>
      </header>
      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center">
      </main>
    </div>
  );
}
