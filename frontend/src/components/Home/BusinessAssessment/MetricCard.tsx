import React from "react";
import { FaMoneyBill, FaUsers } from "react-icons/fa";
import { LiaUserCheckSolid, LiaUserMinusSolid } from "react-icons/lia";

type MetricKey =
  | "totalClients"
  | "totalRevenue"
  | "totalConversions"
  | "totalOffboarded";

interface MetricCardProps {
  metricKey: MetricKey;
}

const metricData: Record<
  MetricKey,
  {
    title: string;
    value: string | number;
    icon: React.ReactNode;
  }
> = {
  totalClients: {
    title: "Total Clients",
    value: 40,
    icon: <FaUsers className="w-11 h-11" />,
  },
  totalRevenue: {
    title: "Total Revenue",
    value: "$18,000",
    icon: <FaMoneyBill className="w-11 h-11" />,
  },
  totalConversions: {
    title: "Total Paid Client Conversions",
    value: 100,
    icon: <LiaUserCheckSolid className="w-11 h-11" />,
  },
  totalOffboarded: {
    title: "Total Clients Offboarded",
    value: 60,
    icon: <LiaUserMinusSolid className="w-11 h-11" />,
  },
};

export default function MetricCard({ metricKey }: MetricCardProps) {
  const { icon, title, value } = metricData[metricKey];

  return (
    <div className="bg-white rounded-lg border border-gray-100 p-4 flex items-center gap-4 min-w-0">
      {/* Icon */}
      <div className="flex-shrink-0">
        <div className="w-17 h-17 rounded-full bg-gray-50 flex items-center justify-center text-gray-600">
          {icon}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h3 className="text-sm text-gray-500 font-medium mb-1">{title}</h3>
        <p className="text-2xl font-semibold text-gray-900 mb-0.5">{value}</p>
      </div>
    </div>
  );
}
