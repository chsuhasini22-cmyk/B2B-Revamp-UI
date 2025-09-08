import React from "react";
import Image from "next/image";
import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function ClientAlertsSidebar() {
  // Month and year dropdown state
  const [selectedMonth, setSelectedMonth] = useState(4); // May (0-indexed)
  const [selectedYear, setSelectedYear] = useState(2025);
    // Week number state
    const [weekNum, setWeekNum] = React.useState<number>(1);
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const yearsList = Array.from({length: 30}, (_, i) => new Date().getFullYear() - i);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  return (
  <aside className="w-[370px] min-w-[320px] max-w-[400px] px-4 pb-4 bg-transparent" style={{marginTop: 0, paddingTop: 0}}>
      <div className="relative w-full max-w-sm" style={{marginTop: 0, paddingTop: 0}}>
  {/* Vertical line from header to bottom covering both sections */}
  <div className="absolute left-0 w-[2px] bg-[#E2E8F0]" style={{ top: '-100px', height: '140%' }}></div>
  <div className="pl-6" style={{marginTop: 0, paddingTop: 0}}>
          {/* Alerts Section */}
          <h2 className="text-xl font-semibold text-[#23235F]" style={{marginTop: '-50px', paddingTop: 0}}>Alerts</h2>
          <div className="w-full h-[1px] bg-[#FFD9DA] mt-3 mb-2"></div>
          <div className="flex gap-8 border-b border-[#F3F4F6] mb-4">
            <button className="text-[#FF5E17] border-b-2 border-[#FF5E17] pb-2 font-semibold">Health Alerts</button>
            <button className="text-[#23235F] pb-2 flex items-center gap-1">Upcoming meeting <span className="w-2 h-2 bg-[#FF5E17] rounded-full inline-block"></span></button>
          </div>
          {/* Alert Card */}
          <div className="bg-[#F6F6F9] rounded-2xl mb-4 border border-[#EFEFEF] shadow-sm" style={{ boxShadow: '0 2px 8px 0 rgba(0,0,0,0.03)' }}>
            {/* Header row with light shade */}
            <div className="flex items-center justify-between px-4 pt-4 pb-2 bg-[#F6F6F9] rounded-t-2xl" style={{ boxShadow: '0 1px 0 0 #E2E8F0' }}>
              <div className="flex items-center gap-2 text-[#6B7280] text-sm">
                <svg width="18" height="18" fill="none" className="inline-block"><circle cx="9" cy="9" r="8" stroke="#E2E8F0" strokeWidth="2"/><path d="M9 5v4l2.5 2.5" stroke="#FF5E17" strokeWidth="2" strokeLinecap="round"/></svg>
                <span className="ml-1">10:00 AM</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="border border-[#FF5E17] text-[#FF5E17] rounded-full px-3 py-1 text-xs font-semibold bg-white">Critical</span>
                <button className="text-[#6B7280] text-lg"><svg width="20" height="20" fill="none"><circle cx="10" cy="10" r="10" fill="#F3F4F6"/><text x="7" y="15" fontSize="14" fill="#6B7280">...</text></svg></button>
              </div>
            </div>
            {/* Main card: white background, proper alignment */}
            <div className="bg-white px-4 pt-4 pb-2 rounded-b-2xl">
              <div className="flex items-center">
                <span className="bg-[#F3F4F6] rounded-full p-1 flex items-center justify-center mr-4">
                  <Image src="/Drop.svg" alt="Drop" width={20} height={20} className="w-5 h-5" />
                </span>
                <div className="flex flex-col flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[#272146] font-bold text-sm leading-tight">Blood sugar</span>
                      <span className="block text-[#6B7280] text-[10px] leading-tight">Fasting</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[#272146] font-bold text-sm leading-tight">180 mg/dl</span>
                      <span className="bg-[#FFE6E6] text-[#EF4444] rounded-full px-2 py-0.5 text-[10px] font-semibold flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-[#EF4444] inline-block border-2 border-[#EF4444]"></span> High
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Quick actions row, icons right-aligned, inside white card */}
            <div className="bg-white px-4 pb-4 rounded-b-2xl flex items-center justify-between">
              <span className="text-[#272146] text-xs font-semibold">Quick actions</span>
              <div className="flex items-center gap-4">
                <span className="bg-[#F3F4F6] rounded-full p-3 flex items-center justify-center">
                  <Image src="/Maya.svg" alt="Maya" width={24} height={24} className="w-6 h-6" />
                </span>
                <span className="bg-white rounded-full p-3 flex items-center justify-center border border-[#FF5E17]">
                  <Image src="/Tap.svg" alt="Tap" width={24} height={24} className="w-6 h-6" />
                </span>
              </div>
            </div>
          </div>
          {/* ...removed pagination and arrows, alerts are shown together... */}
          {/* Second Health Alert Card */}
          <div className="bg-[#F6F6F9] rounded-2xl mb-4 border border-[#EFEFEF] shadow-sm">
            <div className="flex items-center justify-between px-4 pt-4 pb-2 bg-[#F6F6F9] rounded-t-2xl" style={{ boxShadow: '0 1px 0 0 #E2E8F0' }}>
              <div className="flex items-center gap-2 text-[#6B7280] text-sm">
                <svg width="18" height="18" fill="none" className="inline-block"><circle cx="9" cy="9" r="8" stroke="#E2E8F0" strokeWidth="2"/><path d="M9 5v4l2.5 2.5" stroke="#FF5E17" strokeWidth="2" strokeLinecap="round"/></svg>
                <span className="ml-1">09:00 AM</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="border border-[#FF5E17] text-[#FF5E17] rounded-full px-3 py-1 text-xs font-semibold bg-white">Critical</span>
                <button className="text-[#6B7280] text-lg"><svg width="20" height="20" fill="none"><circle cx="10" cy="10" r="10" fill="#F3F4F6"/><text x="7" y="15" fontSize="14" fill="#6B7280">...</text></svg></button>
              </div>
            </div>
            <div className="bg-white px-4 pt-4 pb-2 rounded-b-2xl">
              <div className="flex items-center">
                <span className="bg-[#F3F4F6] rounded-full p-1 flex items-center justify-center mr-4">
                  <img src="/Layer 2.svg" alt="Body Weight" className="w-5 h-5" />
                </span>
                <div className="flex flex-col flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[#272146] font-bold text-sm leading-tight">Body Weight</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[#272146] font-bold text-sm leading-tight">56 kgs</span>
                      <span className="bg-[#FFE6E6] text-[#EF4444] rounded-full px-2 py-0.5 text-[10px] font-semibold flex items-center gap-1">
                        <img src="/Arrow Down.svg" alt="Arrow Down" className="w-3 h-3 inline-block" /> 5 kgs
                      </span>
                    </div>
                  </div>
                  <div className="mt-2">
                    <span className="bg-[#F3F4F6] text-[#6B7280] rounded px-2 py-1 text-[10px]">Target weight: 51 kgs</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white px-4 pb-4 rounded-b-2xl flex items-center justify-between">
              <span className="text-[#272146] text-xs font-semibold">Quick actions</span>
              <div className="flex items-center gap-4">
                <span className="bg-[#F3F4F6] rounded-full p-3 flex items-center justify-center">
                  <img src="/Maya.svg" alt="Maya" className="w-6 h-6" />
                </span>
                <span className="bg-white rounded-full p-3 flex items-center justify-center border border-[#FF5E17]">
                  <img src="/Tap.svg" alt="Tap" className="w-6 h-6" />
                </span>
              </div>
            </div>
          </div>
          {/* Third Health Alert Card */}
          <div className="bg-[#F6F6F9] rounded-2xl mb-4 border border-[#EFEFEF] shadow-sm">
            <div className="flex items-center justify-between px-4 pt-4 pb-2 bg-[#F6F6F9] rounded-t-2xl" style={{ boxShadow: '0 1px 0 0 #E2E8F0' }}>
              <div className="flex items-center gap-2 text-[#6B7280] text-sm">
                <svg width="18" height="18" fill="none" className="inline-block"><circle cx="9" cy="9" r="8" stroke="#E2E8F0" strokeWidth="2"/><path d="M9 5v4l2.5 2.5" stroke="#FF5E17" strokeWidth="2" strokeLinecap="round"/></svg>
                <span className="ml-1">08:00 AM</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="border border-[#3B82F6] text-[#3B82F6] rounded-full px-3 py-1 text-xs font-semibold bg-white">Routine</span>
                <button className="text-[#6B7280] text-lg"><svg width="20" height="20" fill="none"><circle cx="10" cy="10" r="10" fill="#F3F4F6"/><text x="7" y="15" fontSize="14" fill="#6B7280">...</text></svg></button>
              </div>
            </div>
            <div className="bg-white px-4 pt-4 pb-2 rounded-b-2xl">
              <div className="flex items-center">
                <span className="bg-[#F3F4F6] rounded-full p-1 flex items-center justify-center mr-4">
                  <img src="/Call.svg" alt="Call" className="w-5 h-5" />
                </span>
                <div className="flex flex-col flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[#272146] font-bold text-sm leading-tight">Schedule call</span>
                    </div>
                  </div>
                  <div className="mt-2">
                    <span className="text-[#6B7280] text-xs">Week 2 check-in due in 2 days.</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white px-4 pb-4 rounded-b-2xl flex items-center justify-between">
              <span className="text-[#272146] text-xs font-semibold">Quick actions</span>
              <div className="flex items-center gap-4">
                <span className="bg-[#F3F4F6] rounded-full p-3 flex items-center justify-center">
                  <img src="/Maya.svg" alt="Maya" className="w-6 h-6" />
                </span>
                <span className="bg-white rounded-full p-3 flex items-center justify-center border border-[#FF5E17]">
                  <img src="/Tap.svg" alt="Tap" className="w-6 h-6" />
                </span>
              </div>
            </div>
          </div>
          {/* Pagination for alerts */}
          <div className="flex items-center justify-between text-xs text-[#6B7280] mb-2 mt-2">
            <span>3/4</span>
            <div className="flex gap-2">
              <button className="bg-[#F3F4F6] rounded-lg px-2 py-1 flex items-center justify-center border border-[#EFEFEF]">
                <svg width="16" height="16" fill="none"><path d="M10 4l-4 4 4 4" stroke="#23235F" strokeWidth="2" strokeLinecap="round"/></svg>
              </button>
              <button className="bg-[#F3F4F6] rounded-lg px-2 py-1 flex items-center justify-center border border-[#EFEFEF]">
                <svg width="16" height="16" fill="none"><path d="M6 4l4 4-4 4" stroke="#23235F" strokeWidth="2" strokeLinecap="round"/></svg></button>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
