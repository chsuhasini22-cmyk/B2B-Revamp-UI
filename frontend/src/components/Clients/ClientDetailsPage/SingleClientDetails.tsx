"use client";
import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import SideBarMain from "@/components/SideBar/SideBarMain";
import TopBarMain from "@/components/TopBar/TopBarMain";
import ClientAlertsSidebar from "./ClientAlertsSidebar";
import HealthLineChart from "./HealthLineChart";
import MiniSparkline from "./MiniSparkline";
import MindfulnessDotBar from "./MindfulnessDotBar";

export default function SingleClientDetails({ clientName }: { clientName: string }) {
  // Date filter state and logic
  const [dateFilter, setDateFilter] = React.useState<'custom'|'1Y'|'6M'|'3M'|'1M'|'7D'>('1M');
  const [customRange, setCustomRange] = React.useState<{start: Date|null, end: Date|null}>({start: null, end: null});
  const today = new Date();
  function formatDate(date: Date) {
    return date.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });
  }
  function getRange() {
    let end = today;
    let start = new Date(today);
    if (dateFilter === '1Y') start.setFullYear(today.getFullYear() - 1);
    else if (dateFilter === '6M') start.setMonth(today.getMonth() - 6);
    else if (dateFilter === '3M') start.setMonth(today.getMonth() - 3);
    else if (dateFilter === '1M') start.setMonth(today.getMonth() - 1);
    else if (dateFilter === '7D') start.setDate(today.getDate() - 7);
    else if (dateFilter === 'custom' && customRange.start && customRange.end) {
      start = customRange.start;
      end = customRange.end;
    }
    return {start, end};
  }
  const range = getRange();
  const router = useRouter();
  const [collapsed, setCollapsed] = React.useState(false);
  const [popup, setPopup] = React.useState<{ idx: number; val: number } | null>(null);
  // Dummy data for UI design
  const client = {
    name: clientName || "Courtney Henry",
    avatar: "/avatar1.png", // Use public folder image
    subscribedSince: "01 May, 2025",
    tags: ["Health goals", "Manage weight", "Just stay fit", "Control blood sugar"],
    plans: ["Nutrition plan", "Activity plan"],
    consultations: 12,
    consultHours: 2,
    progress: "On-track",
    healthScore: 70,
    healthScoreChange: "+1% since Thursday",
    metrics: { Nutrition: 70, Activity: 70, Mindfulness: 70, Sleep: 70 },
    logs: {
      Nutrition: { value: "600 kcal", time: "02:00 PM 01 Jun, 2025" },
      Activity: { value: "450 kcal", time: "02:00 PM 01 Jun, 2025" },
      Mindfulness: { value: "600 kcal", time: "02:00 PM 01 Jun, 2025" },
      Sleep: { value: "7h 30m", time: "02:10 PM 01 Jun, 2025" },
      BodyWeight: { value: "65 kgs", time: "02:00 PM 01 Jun, 2025" },
      BloodGlucose: { value: "125 mg/dl", time: "02:00 PM 01 Jun, 2025" },
    },
  };

  return (
    <div className="flex w-full min-h-screen bg-[#FAFAFB]">
      <SideBarMain collapsed={collapsed} setCollapsed={setCollapsed} />
      <div className={`flex-1 flex flex-col transition-all duration-200 ${collapsed ? 'ml-[72px]' : 'ml-[180px]'}`}> 
        <TopBarMain collapsed={collapsed} />
        <div className="flex items-center gap-2 px-8 pt-6 cursor-pointer select-none w-fit" onClick={() => router.push('/clients')}>
          <svg width="24" height="24" fill="none" stroke="#23235F" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M15 19l-7-7 7-7" />
          </svg>
          <span className="text-base font-medium text-[#23235F]">Back</span>
        </div>
        <div className="flex flex-row gap-6 p-6">
          {/* Main Content */}
          <div className="flex-1">
            {/* Top Client Info Card */}
            <div className="bg-white rounded-2xl p-6 mb-6 flex flex-col gap-4 shadow-sm border border-[#F3F4F6]">
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <Image src={client.avatar} alt={client.name} width={56} height={56} className="w-14 h-14 rounded-full object-cover" />
                <div className="flex flex-col gap-1">
                  <div className="text-lg font-semibold text-[#23235F]">{client.name}</div>
                  <div className="text-xs text-[#6B7280]">Subscribed since {client.subscribedSince}</div>
                </div>
                <div className="flex-1" />
                {/* Action Icons */}
                <div className="flex gap-2">
                  <button className="w-10 h-10 flex items-center justify-center rounded-full bg-[#FFF7F0] border border-[#FF7A00]">
                    <Image src="/Chat.svg" alt="Chat" width={20} height={20} className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 flex items-center justify-center rounded-full bg-[#FFF7F0] border border-[#FF7A00]">
                    <Image src="/Call.svg" alt="Call" width={20} height={20} className="w-5 h-5" />
                  </button>
                </div>
              </div>
              {/* Tags - Grouped in one box with arrow */}
              <div className="flex items-center rounded-2xl border border-[#EFEFEF] px-3 py-2 gap-2 w-fit bg-white">
                <span className="flex items-center gap-1 px-3 py-1 rounded-full text-[#23235F] text-xs font-medium">
                  <Image src="/Target Arrow.svg" alt="Health goals" width={16} height={16} className="w-4 h-4 mr-1" /> Health goals
                </span>
                <span className="bg-[#FFF5F2] text-[#23235F] px-3 py-1 rounded-full text-xs font-medium">Manage weight</span>
                <span className="bg-[#FFF5F2] text-[#23235F] px-3 py-1 rounded-full text-xs font-medium">Just stay fit</span>
                <span className="bg-[#FFF5F2] text-[#23235F] px-3 py-1 rounded-full text-xs font-medium">Control blood sugar</span>
                <Image src="/Arrow Up.svg" alt="Arrow" width={24} height={24} className="w-6 h-6 ml-2" />
              </div>
              {/* Plans & Stats */}
              <div className="flex flex-wrap gap-3 items-center mt-2">
                <button className="flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-[#EFEFEF] text-xs font-semibold text-[#23235F]">
                  <Image src="/Food.svg" alt="Nutrition" width={16} height={16} className="w-4 h-4" /> Nutrition plan <Image src="/Arrow Up.svg" alt="Arrow" width={20} height={20} className="w-5 h-5 ml-1" />
                </button>
                <button className="flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-[#EFEFEF] text-xs font-semibold text-[#23235F]">
                  <Image src="/Fire.svg" alt="Activity" width={16} height={16} className="w-4 h-4" /> Activity plan <Image src="/Arrow Up.svg" alt="Arrow" width={20} height={20} className="w-5 h-5 ml-1" />
                </button>
                <div className="flex-1" />
                <div className="flex gap-3">
                  <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-[#EFEFEF] text-xs text-[#23235F]">
                    <Image src="/Video People.svg" alt="Consultations" width={16} height={16} className="w-4 h-4" />
                    <span className="flex flex-col items-start">
                      <span className="text-sm font-bold text-[#23235F]">{client.consultations}</span>
                      <span className="text-[10px] text-[#23235F]">Total consultations</span>
                    </span>
                  </span>
                  <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-[#EFEFEF] text-xs text-[#23235F]">
                    <Image src="/Clock.svg" alt="Consultation Hours" width={16} height={16} className="w-4 h-4" />
                    <span className="flex flex-col items-start">
                      <span className="text-sm font-bold text-[#23235F]">{client.consultHours} hours</span>
                      <span className="text-[10px] text-[#23235F]">Total consultation hours</span>
                    </span>
                  </span>
                </div>
              </div>
                
            </div>
            {/* End of client info card */}
                {/* Date Filter Bar - OUTSIDE client info card, below the card */}
                <div className="flex items-center gap-2 mb-6 justify-start">
                  <button className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${dateFilter==='custom'?'border-[#FF5E17] bg-[#FFF7F0]':'border-[#EFEFEF] bg-white'} text-sm font-medium text-[#23235F]`} onClick={()=>setDateFilter('custom')}>
                    <img src="/Calendar.svg" alt="Calendar" className="w-5 h-5" /> Custom
                  </button>
                  {['1Y','6M','3M','1M','7D'].map(opt => (
                    <button key={opt} className={`px-4 py-2 rounded-lg border text-sm font-medium ${dateFilter===opt?'border-[#FF5E17] bg-[#FFF7F0] text-[#FF5E17]':'border-[#EFEFEF] bg-white text-[#23235F]'}`} onClick={()=>setDateFilter(opt as typeof dateFilter)}>{opt}</button>
                  ))}
                  <span className="ml-4 text-[#6B7280] text-sm font-medium">
                    {formatDate(range.start)} - {formatDate(range.end)}
                  </span>
                </div>
            {/* Progress Overview Section */}
            <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-[#F3F4F6]">
              <div className="text-lg font-semibold text-[#23235F] mb-1">Progress Overview</div>
              <div className="text-xs text-[#6B7280] mb-2">Progress is based on a client&apos;s overall health score</div>
              <div style={{ width: '100%', height: 2, background: 'rgba(255, 217, 218, 0.3)', borderRadius: 2, marginBottom: 16 }} />
              <div className="flex gap-6">
                {/* Overall Health Score Card & Chart */}
                <div className="flex-1">
                      {/* Removed health score card, expand line graph below */}
                    {/* Interactive Line Chart */}
                    <div className="flex items-center justify-center relative" style={{marginTop: 32}}>
                      {/* Overlay for outside click */}
                      {popup && (
                        <div
                          style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100vw',
                            height: '100vh',
                            zIndex: 9,
                          }}
                          onClick={() => setPopup(null)}
                        />
                      )}
                      <HealthLineChart onPointClick={(idx: number, val: number) => setPopup({ idx, val })} />
                      {popup && (
                        <div style={{
                          position: 'absolute',
                          left: 60 + popup.idx * 22,
                          top: -70,
                          background: '#fff',
                          borderRadius: 10,
                          boxShadow: '0 2px 8px 0 rgba(0,0,0,0.08)',
                          border: '1px solid #EFEFEF',
                          padding: '10px 12px 10px 12px',
                          minWidth: 170,
                          zIndex: 10,
                          fontFamily: 'inherit',
                        }}>
                          {/* Close icon */}
                          <button
                            style={{
                              position: 'absolute',
                              top: 8,
                              right: 8,
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                              fontSize: 16,
                              color: '#6B7280',
                              zIndex: 11,
                            }}
                            aria-label="Close"
                            onClick={() => setPopup(null)}
                          >
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="#6B7280" strokeWidth="2" strokeLinecap="round"/></svg>
                          </button>
                          <div style={{ fontWeight: 600, color: '#23235F', fontSize: 13, marginBottom: 2 }}>Overall health score</div>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 }}>
                            <span style={{ fontWeight: 700, fontSize: 18, color: '#23235F' }}>{client.healthScore}</span>
                            <span style={{ display: 'flex', alignItems: 'center', background: '#F4FCEB', color: '#22C55E', borderRadius: 7, padding: '1px 7px', fontWeight: 600, fontSize: 12, gap: 4 }}>
                              <svg width="14" height="14" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="10" fill="#22C55E" /><path d="M6 10.5l2.5 2.5L14 7.5" stroke="#fff" strokeWidth="2" strokeLinecap="round"/></svg>
                              On-track
                            </span>
                          </div>
                          <div style={{ color: '#22C55E', fontSize: 11, fontWeight: 500, marginBottom: 2 }}>b2 1% <span style={{ color: '#23235F', fontWeight: 400 }}>since Thursday</span></div>
                          <div style={{ fontWeight: 600, fontSize: 11, color: '#23235F', margin: '6px 0 2px 0' }}>Breakdown by health metric</div>
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, fontSize: 12, color: '#23235F', fontWeight: 500 }}>
                            <div>Nutrition: <span style={{ fontWeight: 700 }}>{client.metrics.Nutrition}</span></div>
                            <div>Mindfulness: <span style={{ fontWeight: 700 }}>{client.metrics.Mindfulness}</span></div>
                            <div>Activity: <span style={{ fontWeight: 700 }}>{client.metrics.Activity}</span></div>
                            <div>Sleep: <span style={{ fontWeight: 700 }}>{client.metrics.Sleep}</span></div>
                          </div>
                        </div>
                      )}
                    </div>
                </div>
                {/* Health Metric Score Breakdown */}
                <div className="flex-1">
                  <div className="text-base font-semibold text-[#23235F] mb-2">Health Metric Score Breakdown</div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col items-center py-2">
                      <div className="text-xs text-[#23235F] mb-1">Nutrition</div>
                      <div className="h-16 w-full flex items-end justify-center">
                        <MiniSparkline data={[80, 60, 50, 50, 60, 70, 80]} color="#30286D" />
                      </div>
                      <div className="flex justify-between w-full mt-1 px-2">
                        {["M", "T", "W", "T", "F", "S", "S"].map((d) => (
                          <span key={d} style={{ fontSize: 14, color: "#6B7280", minWidth: 16, textAlign: "center", letterSpacing: 1 }}>{d}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col items-center py-2">
                      <div className="text-xs text-[#23235F] mb-1">Activity</div>
                      <div className="h-16 w-full flex items-end justify-center">
                        <MiniSparkline data={[80, 60, 50, 50, 60, 80, 100]} color="#30286D" />
                      </div>
                      <div className="flex justify-between w-full mt-1 px-2">
                        {["M", "T", "W", "T", "F", "S", "S"].map((d) => (
                          <span key={d} style={{ fontSize: 14, color: "#6B7280", minWidth: 16, textAlign: "center", letterSpacing: 1 }}>{d}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col items-center py-2">
                      <div className="text-xs text-[#23235F] mb-1">Mindfulness</div>
                      <div className="h-16 w-full flex items-end justify-center">
                        <MiniSparkline data={[80, 60, 40, 30, 30, 40, 50]} color="#30286D" />
                      </div>
                      <div className="flex justify-between w-full mt-1 px-2">
                        {["M", "T", "W", "T", "F", "S", "S"].map((d) => (
                          <span key={d} style={{ fontSize: 14, color: "#6B7280", minWidth: 16, textAlign: "center", letterSpacing: 1 }}>{d}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col items-center py-2">
                      <div className="text-xs text-[#23235F] mb-1">Sleep</div>
                      <div className="h-16 w-full flex items-end justify-center">
                        <MiniSparkline data={[80, 60, 40, 30, 30, 30, 40]} color="#30286D" />
                      </div>
                      <div className="flex justify-between w-full mt-1 px-2">
                        {["M", "T", "W", "T", "F", "S", "S"].map((d) => (
                          <span key={d} style={{ fontSize: 14, color: "#6B7280", minWidth: 16, textAlign: "center", letterSpacing: 1 }}>{d}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  {/* Legend */}
                  <div className="mt-4 grid grid-cols-1 gap-1 text-xs">
                    <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#22C55E] inline-block"></span> On-track <span className="text-[#6B7280]">Overall score &gt; 60</span></div>
                    <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#FACC15] inline-block"></span> Slightly off-track <span className="text-[#6B7280]">Overall score 40 - 60</span></div>
                    <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#EF4444] inline-block"></span> Off-track <span className="text-[#6B7280]">Overall score &lt; 40</span></div>
                  </div>
                </div>
              </div>
            </div>
            {/* Tabs Section - Logs & Insights */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#F3F4F6]">
              <div className="flex gap-0 border-b border-[#F3F4F6] mb-6">
                <button className="text-[#FF5E17] border-b-2 border-[#FF5E17] pb-2 font-medium px-6 rounded-t-xl text-sm">Logs & Insights</button>
                <div className="w-20" />
                <button className="text-[#23235F] pb-2 font-medium px-6 rounded-t-xl text-sm">Goal Progress</button>
                <div className="w-20" />
                <button className="text-[#23235F] pb-2 font-medium px-6 rounded-t-xl text-sm">Notes</button>
                <div className="flex-1" />
                <button className="text-[#23235F] pb-2 font-medium px-6 rounded-t-xl text-sm">Events Timeline</button>
              </div>
              {/* Cards Grid - 2 columns, 3 rows */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                {/* Nutrition */}
                <div className="bg-white rounded-xl border border-[#EFEFEF] p-4 flex items-center gap-3 shadow-sm">
                  <Image src="/Food.svg" alt="Nutrition" width={20} height={20} className="w-5 h-5" />
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-[#23235F]">Nutrition</div>
                    <div className="text-lg font-bold text-[#23235F] mt-1">{client.logs.Nutrition.value}</div>
                    <div className="text-xs text-[#6B7280] mt-1">Last logged: {client.logs.Nutrition.time}</div>
                  </div>
                  {/* Bar Graph Placeholder */}
                  <div className="w-24 h-14 flex items-center justify-center">
                    {/* Nutrition Bar Chart - Static SVG implementation */}
                    <svg width="80" height="56"><rect x="8" y="24" width="6" height="24" rx="2" fill="#D1D5DB"/><rect x="20" y="20" width="6" height="28" rx="2" fill="#D1D5DB"/><rect x="32" y="16" width="6" height="32" rx="2" fill="#D1D5DB"/><rect x="44" y="20" width="6" height="28" rx="2" fill="#D1D5DB"/><rect x="56" y="24" width="6" height="24" rx="2" fill="#D1D5DB"/><rect x="68" y="8" width="6" height="40" rx="2" fill="#FF5E17"/><line x1="0" y1="32" x2="80" y2="32" stroke="#A0A0A0" strokeDasharray="4 2"/></svg>
                  </div>
                </div>
                {/* Activity */}
                <div className="bg-white rounded-xl border border-[#EFEFEF] p-4 flex items-center gap-3 shadow-sm">
                  <Image src="/Fire.svg" alt="Activity" width={20} height={20} className="w-5 h-5" />
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-[#23235F]">Activity</div>
                    <div className="text-lg font-bold text-[#23235F] mt-1">{client.logs.Activity.value}</div>
                    <div className="text-xs text-[#6B7280] mt-1">Last logged: {client.logs.Activity.time}</div>
                  </div>
                  {/* Bar Graph Placeholder */}
                  <div className="w-24 h-14 flex items-center justify-center">
                    <svg width="80" height="56"><rect x="8" y="24" width="6" height="24" rx="2" fill="#D1D5DB"/><rect x="20" y="20" width="6" height="28" rx="2" fill="#D1D5DB"/><rect x="32" y="16" width="6" height="32" rx="2" fill="#D1D5DB"/><rect x="44" y="20" width="6" height="28" rx="2" fill="#D1D5DB"/><rect x="56" y="24" width="6" height="24" rx="2" fill="#D1D5DB"/><rect x="68" y="8" width="6" height="40" rx="2" fill="#FF5E17"/><line x1="0" y1="32" x2="80" y2="32" stroke="#A0A0A0" strokeDasharray="4 2"/></svg>
                  </div>
                </div>
                {/* Mindfulness */}
                <div className="bg-white rounded-xl border border-[#EFEFEF] p-4 flex items-center gap-3 shadow-sm">
                  <Image src="/Mindfulness Icons.svg" alt="Mindfulness" width={20} height={20} className="w-5 h-5" />
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-[#23235F]">Mindfulness</div>
                    <div className="text-lg font-bold text-[#23235F] mt-1">{client.logs.Mindfulness.value}</div>
                    <div className="text-xs text-[#6B7280] mt-1">Last logged: {client.logs.Mindfulness.time}</div>
                  </div>
                  {/* Mindfulness Dot Bar Graph */}
                  <div className="w-32 h-24 flex items-center justify-center">
                    <MindfulnessDotBar />
                  </div>
                </div>
                {/* Sleep */}
                <div className="bg-white rounded-xl border border-[#EFEFEF] p-4 flex items-center gap-3 shadow-sm">
                  <Image src="/Group.svg" alt="Sleep" width={20} height={20} className="w-5 h-5" />
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-[#23235F]">Sleep</div>
                    <div className="text-lg font-bold text-[#23235F] mt-1">{client.logs.Sleep.value}</div>
                    <div className="text-xs text-[#6B7280] mt-1">Last logged: {client.logs.Sleep.time}</div>
                  </div>
                  {/* Bar Graph Placeholder */}
                  <div className="w-24 h-14 flex items-center justify-center">
                    <svg width="80" height="56"><rect x="8" y="24" width="6" height="24" rx="2" fill="#D1D5DB"/><rect x="20" y="20" width="6" height="28" rx="2" fill="#D1D5DB"/><rect x="32" y="16" width="6" height="32" rx="2" fill="#D1D5DB"/><rect x="44" y="20" width="6" height="28" rx="2" fill="#D1D5DB"/><rect x="56" y="24" width="6" height="24" rx="2" fill="#D1D5DB"/><rect x="68" y="8" width="6" height="40" rx="2" fill="#FF5E17"/><line x1="0" y1="32" x2="80" y2="32" stroke="#A0A0A0" strokeDasharray="4 2"/></svg>
                  </div>
                </div>
                {/* Body Weight */}
                <div className="bg-white rounded-xl border border-[#EFEFEF] p-4 flex items-center gap-3 shadow-sm">
                  <Image src="/Layer 2.svg" alt="Body Weight" width={20} height={20} className="w-5 h-5" />
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-[#23235F]">Body Weight</div>
                    <div className="text-lg font-bold text-[#23235F] mt-1">{client.logs.BodyWeight.value}</div>
                    <div className="text-xs text-[#6B7280] mt-1">Last logged: {client.logs.BodyWeight.time}</div>
                  </div>
                  {/* Area Graph with vertical lines and blue shade */}
                  <div className="w-24 h-14 flex items-center justify-center">
                    <svg width="80" height="56">
                      {/* Vertical grid lines */}
                      <line x1="8" y1="8" x2="8" y2="48" stroke="#D1D5DB" strokeWidth="1" />
                      <line x1="20" y1="8" x2="20" y2="48" stroke="#D1D5DB" strokeWidth="1" />
                      <line x1="32" y1="8" x2="32" y2="48" stroke="#D1D5DB" strokeWidth="1" />
                      <line x1="44" y1="8" x2="44" y2="48" stroke="#D1D5DB" strokeWidth="1" />
                      <line x1="56" y1="8" x2="56" y2="48" stroke="#D1D5DB" strokeWidth="1" />
                      <line x1="68" y1="8" x2="68" y2="48" stroke="#D1D5DB" strokeWidth="1" />
                      <line x1="80" y1="8" x2="80" y2="48" stroke="#D1D5DB" strokeWidth="1" />
                      {/* Area fill with blue gradient on right edge */}
                      <defs>
                        <linearGradient id="bodyweightGradient" x1="70" y1="0" x2="80" y2="0" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#D1D5DB" stopOpacity="1" />
                          <stop offset="60%" stopColor="#6C63FF" stopOpacity="0.10" />
                          <stop offset="100%" stopColor="#6C63FF" stopOpacity="0.25" />
                        </linearGradient>
                      </defs>
                      <polygon points="8,40 20,32 32,24 44,32 56,40 68,32 80,40 80,48 8,48" fill="url(#bodyweightGradient)" />
                      {/* Line chart */}
                      <polyline points="8,40 20,32 32,24 44,32 56,40 68,32 80,40" fill="none" stroke="#6C63FF" strokeWidth="1.2" />
                      {/* Dotted horizontal line */}
                      <line x1="0" y1="32" x2="80" y2="32" stroke="#23235F" strokeWidth="1.2" strokeDasharray="6 4" />
                      {/* Data points */}
                      <circle cx="8" cy="40" r="2" fill="#6C63FF" />
                      <circle cx="20" cy="32" r="2" fill="#6C63FF" />
                      <circle cx="32" cy="24" r="2" fill="#6C63FF" />
                      <circle cx="44" cy="32" r="2" fill="#6C63FF" />
                      <circle cx="56" cy="40" r="2" fill="#6C63FF" />
                      <circle cx="68" cy="32" r="2" fill="#6C63FF" />
                      <circle cx="80" cy="40" r="2" fill="#6C63FF" />
                    </svg>
                  </div>
                </div>
                {/* Blood Glucose */}
                <div className="bg-white rounded-xl border border-[#EFEFEF] p-4 flex items-center gap-3 shadow-sm">
                  <Image src="/Drop.svg" alt="Blood Glucose" width={20} height={20} className="w-5 h-5" />
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-[#23235F]">Blood Glucose</div>
                    <div className="text-lg font-bold text-[#23235F] mt-1">{client.logs.BloodGlucose.value}</div>
                    <div className="text-xs text-[#6B7280] mt-1">Last logged: {client.logs.BloodGlucose.time}</div>
                  </div>
                  {/* Bar Graph Placeholder */}
                  <div className="w-24 h-14 flex items-center justify-center">
                    <svg width="80" height="56"><rect x="8" y="24" width="6" height="24" rx="2" fill="#D1D5DB"/><rect x="20" y="20" width="6" height="28" rx="2" fill="#D1D5DB"/><rect x="32" y="16" width="6" height="32" rx="2" fill="#D1D5DB"/><rect x="44" y="20" width="6" height="28" rx="2" fill="#D1D5DB"/><rect x="56" y="24" width="6" height="24" rx="2" fill="#D1D5DB"/><rect x="68" y="8" width="6" height="40" rx="2" fill="#22C55E"/><line x1="0" y1="32" x2="80" y2="32" stroke="#A0A0A0" strokeDasharray="4 2"/></svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Alerts Sidebar */}
          <ClientAlertsSidebar />
        </div>
      </div>
    </div>
  );
}
