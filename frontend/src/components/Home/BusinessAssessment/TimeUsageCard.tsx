

import React from "react";

type BreakdownItem = {
  label: string;
  value: number;
  color: string;
};

const workHours: number[] = [6, 5, 7, 6, 8, 5, 6, 7, 6, 5, 6, 7, 6, 8, 6, 5, 7, 6, 8, 6, 5, 6, 7, 6, 8, 6, 5, 7, 6, 6];
const todayIndex: number = workHours.length - 1;

const breakdown: BreakdownItem[] = [
  { label: "1:1 Consultation", value: 3, color: "#3B82F6" },
  { label: "Pre-consultation", value: 8, color: "#F59E42" },
  { label: "Post-consultation", value: 5, color: "#F472B6" },
  { label: "Operational", value: 6, color: "#6366F1" },
  { label: "Downtime", value: 5, color: "#A1A1AA" },
  { label: "Onboarding", value: 10, color: "#22D3EE" },
];

const tips: string[] = [
  "You had 8+0 hours this month for booked consultation sessions with your clients",
  "Prep time before sessions adds up: reviewing history & notes takes ~15 mins/client",
  "Avg. 22 mins spent after each consult mostly on meal plan edits & follow-up notes",
  "Consider sending automated email reminders to scheduled clients",
  "Use a prep checklist and flag key details ahead to cut down decision fatigue."
];

export default function TimeUsageCard() {
  return (
    <div className="bg-white rounded-[16px] border border-gray-200 p-8 w-full mt-6 flex flex-col gap-8">
      <h2 className="text-lg font-semibold text-gray-900 mb-2">Time Usage</h2>
      {/* Work Hours Bar Chart */}
      <div className="mb-2 w-full">
        <div className="flex items-end h-32 w-full justify-between">
          {workHours.map((hours, idx) => (
            <div
              key={idx}
              className={`w-3 rounded ${idx === todayIndex ? "bg-orange-400" : "bg-orange-200"}`}
              style={{ height: `${hours * 12}px` }}
              title={`Day ${idx + 1}: ${hours}h`}
            />
          ))}
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-2 w-full">
          <span>4 Aug, 2025</span>
          <span>5 Sept 2025(Today)</span>
        </div>
      </div>
      <div className="flex flex-row gap-8 w-full">
        {/* Breakdown Section */}
        <div className="flex-1 bg-[#F9FAFB] border border-[#EFEFEF] rounded-[16px] p-6 flex flex-col gap-4 min-w-[350px]">
          <div className="font-medium text-sm mb-2 text-[#23235F]">Breakdown</div>
          <div className="flex flex-row gap-2 mb-2">
            {breakdown.map((item) => (
              <div key={item.label} className="flex items-center gap-1">
                <span style={{ background: item.color }} className="inline-block w-3 h-3 rounded-full" />
                <span className="text-xs text-gray-700 font-semibold">{item.label}</span>
                <span className="text-xs text-gray-500">{item.value}h</span>
              </div>
            ))}
          </div>
          <div className="flex gap-8 mt-4">
            <div>
              <div className="text-xs text-gray-500">Average time spent per client</div>
              <div className="text-lg font-bold text-gray-900">2h</div>
            </div>
            <div>
              <div className="text-xs text-gray-500">Clients onboarded</div>
              <div className="text-lg font-bold text-gray-900">2</div>
            </div>
          </div>
        </div>
        {/* Tips Section */}
        <div className="flex-1 bg-[#F9FAFB] border border-[#EFEFEF] rounded-[16px] p-6 flex flex-col gap-4 min-w-[350px]">
          <div className="font-medium text-sm mb-2 text-[#23235F]">Smart Time Insights And Tips</div>
          <ul className="list-disc pl-5 text-xs text-[#23235F] space-y-2">
            {tips.map((tip, idx) => (
              <li key={idx} className="leading-relaxed">{tip}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
