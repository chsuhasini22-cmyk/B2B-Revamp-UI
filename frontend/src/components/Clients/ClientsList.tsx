type ProgressType = "On-track" | "Slightly off-track" | "Off-track";
const progressMap: Record<ProgressType, { color: string; icon: string; label: string; bg: string }> = {
  "On-track": { color: "#22C55E", icon: "✔️", label: "On-track", bg: "bg-[#E6F9ED]" },
  "Slightly off-track": { color: "#FACC15", icon: "⚠️", label: "Slightly off-track", bg: "bg-[#FFF9E6]" },
  "Off-track": { color: "#EF4444", icon: "❌", label: "Off-track", bg: "bg-[#FFE6E6]" },
};
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import api from "@/api/http";
import { useAppSelector } from "@/store/hooks";

// Dynamic clients state
type ClientType = {
  name: string;
  avatar: string;
  lastActive: string;
  progress: ProgressType;
  scores: number[];
  dietPlan: string;
  activityPlan: string;
  lastConsult: string;
};


type AuthState = {
  token: string | null;
  user: unknown; // You can define a more specific user type if needed
  error: string | null;
};

export default function ClientsList() {
  const token = useAppSelector((state: { auth: AuthState }) => state.auth.token);
  const [clients, setClients] = useState<ClientType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchClients = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get("/dashboard-clients", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setClients(res.data.clients || []);
      } catch (err: unknown) {
        const error = err as { response?: { data?: { message?: string } } };
        setError(error?.response?.data?.message || "Failed to fetch clients");
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchClients();
  }, [token]);

  const router = useRouter();

  const handleRowClick = (client: ClientType) => {
    // You can use client name, id, or any unique identifier
    router.push(`/clients/${encodeURIComponent(client.name)}`);
  };

  return (
    <div className="bg-white rounded-xl p-6 w-full max-w-7xl mx-auto mt-8">
      {/* Header: two rows, left and right sections */}
      <div className="w-full mb-6">
        {/* First row: Client List (left), Edit columns/Sort/Filter (right) */}
        <div className="flex items-center w-full mb-2">
          <div className="flex-1">
              <h2 className="text-xl font-semibold text-[#23235F] leading-tight">Client List</h2>
          </div>
          <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <span className="text-[#23235F] text-sm font-normal">Edit columns</span>
              <button className="flex items-center justify-center w-10 h-10 rounded bg-white border border-[#E2E8F0] hover:bg-[#F7F7F7]">
                <svg width="20" height="20" fill="none" viewBox="0 0 18 18"><path d="M3 6h12M6 9h6M9 12h3" stroke="#23235F" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </button>
            </div>
              <div className="flex items-center gap-2">
                <span className="text-[#23235F] text-sm font-normal">Sort</span>
              <button className="flex items-center justify-center w-10 h-10 rounded bg-white border border-[#E2E8F0] hover:bg-[#F7F7F7]">
                <svg width="20" height="20" fill="none" viewBox="0 0 18 18"><path d="M9 6v6m0 0l-3-3m3 3l3-3" stroke="#23235F" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </button>
            </div>
              <div className="flex items-center gap-2">
                <span className="text-[#23235F] text-sm font-normal">Filter</span>
              <button className="flex items-center justify-center w-10 h-10 rounded bg-white border border-[#E2E8F0] hover:bg-[#F7F7F7]">
                <svg width="20" height="20" fill="none" viewBox="0 0 18 18"><path d="M3 6h12M3 9h12M3 12h12" stroke="#23235F" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </button>
            </div>
          </div>
        </div>
        {/* Second row: 20 clients (left), score legends (right) */}
        <div className="flex items-center w-full">
          <div className="flex-1">
            <span className="text-xl text-[#23235F]">{clients.length} clients</span>
          </div>
          <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#E53E3E]"></span>
                <span className="text-[#23235F] text-sm font-normal">Score {'<'}40</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#F6AD55]"></span>
                <span className="text-[#23235F] text-sm font-normal">Score 40-60</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#4299E1]"></span>
                <span className="text-[#23235F] text-sm font-normal">Score 60-80</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#38A169]"></span>
                <span className="text-[#23235F] text-sm font-normal">Score {'>'}80</span>
              </div>
          </div>
        </div>
      </div>
      {loading ? (
        <div className="text-center py-8">Loading clients...</div>
      ) : error ? (
        <div className="text-center py-8 text-red-500">{error}</div>
      ) : (
        <div className="overflow-x-auto rounded-2xl bg-[#FAFAFB] border border-[#F3F4F6]">
          <table className="w-full text-left bg-transparent">
            <thead>
              <tr className="text-[#6B7280] text-xs font-medium" style={{paddingTop:'18px',paddingBottom:'18px'}}>
                <th className="pl-2 py-4">Client Name</th>
                <th className="py-4">Progress</th>
                <th className="text-center px-4 py-4"><span>Nutrition<br /><span className="block">Score</span></span></th>
                <th className="text-center px-4 py-4"><span>Activity<br /><span className="block">Score</span></span></th>
                <th className="text-center px-4 py-4"><span>Mindfulness<br /><span className="block">Score</span></span></th>
                <th className="text-center px-4 py-4"><span>Sleep<br /><span className="block">Score</span></span></th>
                <th className="py-4">Diet Plan Expiring on</th>
                <th className="py-4">Activity Plan Expiring on</th>
                <th className="py-4">Last Consult</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((client, idx) => (
                <tr
                  key={idx}
                  className="bg-white hover:bg-[#F9FAFB] border-b border-[#F3F4F6] cursor-pointer"
                  onClick={() => handleRowClick(client)}
                >
                  <td className="flex items-center gap-3 py-2 pl-2">
                    <Image src={client.avatar} alt={client.name} width={40} height={40} className="rounded-full object-cover border" />
                    <div>
                      <div className="font-medium text-[#1A1A1A]">{client.name}</div>
                      <div className="text-xs text-[#6B7280]">Last active: {client.lastActive}</div>
                    </div>
                  </td>
                  <td>
                    {client.progress === "On-track" ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#FAFFE8]" style={{ minWidth: 80 }}>
                        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#4B944A] mr-1">
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="8" cy="8" r="8" fill="#4B944A"/>
                            <path d="M4.5 8.5L7 11L11.5 6.5" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </span>
                        <span className="text-[#4B944A] text-sm font-normal">On-track</span>
                      </span>
                    ) : client.progress === "Slightly off-track" ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#FFF9E6]" style={{ minWidth: 100 }}>
                        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#FACC15] mr-1">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="7" cy="7" r="7" fill="#FACC15"/>
                            <polygon points="7,3.5 12,12 2,12" fill="white" />
                            <rect x="6.2" y="6.2" width="1.6" height="2.8" rx="0.8" fill="#FACC15" />
                            <rect x="6.2" y="10.1" width="1.6" height="1.1" rx="0.55" fill="#FACC15" />
                          </svg>
                        </span>
                        <span className="text-[#FACC15] text-sm font-semibold">Slightly off-track</span>
                      </span>
                    ) : client.progress === "Off-track" ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#FFE6E6]" style={{ minWidth: 100 }}>
                        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#EF4444] mr-1">
                          <Image src="/Arrow Trending Down.svg" alt="Off-track" width={16} height={16} className="w-4 h-4" />
                        </span>
                        <span className="text-[#EF4444] text-sm font-semibold">Off-track</span>
                      </span>
                    ) : (
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${progressMap[client.progress as ProgressType].bg} text-[${progressMap[client.progress as ProgressType].color}]`}>
                        {progressMap[client.progress as ProgressType].icon} {progressMap[client.progress as ProgressType].label}
                      </span>
                    )}
                  </td>
                  {client.scores.map((score, i) => {
                    let dotColor = '';
                    if (score < 40) dotColor = '#EF4444';
                    else if (score < 60) dotColor = '#F6AD55';
                    else if (score < 80) dotColor = '#4299E1';
                    else dotColor = '#38A169';
                    return (
                      <td key={i} className="text-center align-middle">
                        <span className="inline-flex items-center justify-center gap-1 w-10 h-6 rounded-md bg-white border border-[#E2E8F0] text-xs font-normal text-[#23235F]">
                          {score}
                          <span className="w-2 h-2 rounded-full" style={{ background: dotColor }}></span>
                        </span>
                      </td>
                    );
                  })}
                  <td className="text-xs text-[#6B7280]">{client.dietPlan}</td>
                  <td className="text-xs text-[#6B7280]">{client.activityPlan}</td>
                  <td className="text-xs text-[#6B7280]">{client.lastConsult}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
