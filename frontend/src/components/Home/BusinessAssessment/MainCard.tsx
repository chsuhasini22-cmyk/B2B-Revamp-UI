import React from "react";
import MetricCard from "./MetricCard";
import ClientMomentumCard from "./ClientMomentumCard";
import RevenueGrowthCard from "./RevenueGrowthCard";
import ClientConversionCard from "./ClientConversionCard";
import TimeUsageCard from "./TimeUsageCard";

export default function MainCard() {
  const metricKeys = [
    "totalClients",
    "totalRevenue",
    "totalConversions",
    "totalOffboarded",
  ] as const;

  // Sample data for Revenue Growth Card
  const sampleClientRenewals = [
    {
      id: "1",
      name: "Courtney Henry",
      avatar: "/api/placeholder/32/32",
      renewalDate: "2025-06-12",
      hasReminder: true,
    },
    {
      id: "2",
      name: "Eleanor Pena",
      avatar: "/api/placeholder/32/32",
      renewalDate: "2025-12-12",
    },
    {
      id: "3",
      name: "Theresa Webb",
      avatar: "/api/placeholder/32/32",
      renewalDate: "2025-12-01",
    },
    {
      id: "4",
      name: "Darrell Steward",
      avatar: "/api/placeholder/32/32",
      renewalDate: "2025-06-12",
      hasReminder: true,
    },
  ];

  return (
    <div className="w-full py-6 px-1.5 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 px-4">
        {metricKeys.map((key) => (
          <MetricCard key={key} metricKey={key} />
        ))}
      </div>

      {/* Client Cards Section - Side by Side */}
      <div className="px-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-1">
          <ClientMomentumCard
            totalClients={40}
            activeClients={28}
            inactiveClients={12}
            activeGrowth={30}
            inactiveGrowth={30}
            month="May"
            year={2025}
          />
        </div>
        <div className="lg:col-span-2">
          <RevenueGrowthCard
            monthlyEarnings={2500}
            existingClientsRevenue={2000}
            existingClientsCount={15}
            newOnboardingsRevenue={1000}
            newOnboardingsCount={5}
            clientsOffboardedRevenue={500}
            clientsOffboardedCount={2}
            monthlyGrowth={20}
            existingClientsGrowth={20}
            newOnboardingsGrowth={20}
            clientsOffboardedGrowth={20}
            month="May"
            year={2025}
            clientRenewals={sampleClientRenewals}
          />
        </div>
      </div>

      {/* Client Conversion Card - Full Width */}
      <div className="px-4">
        <ClientConversionCard
          totalLeads={12}
          sessionBooked={6}
          sessionAttended={4}
          convertedToPaid={3}
          averageTimeToConvert={8}
          dropOffRate={50}
          averageTimeGrowth={20}
          dropOffRateGrowth={20}
          conversionRateGrowth={20}
          month="May"
          year={2025}
        />
      </div>

      {/* Time Usage Card - Full Width */}
      <div className="px-4">
        <TimeUsageCard />
      </div>
    </div>
  );
}