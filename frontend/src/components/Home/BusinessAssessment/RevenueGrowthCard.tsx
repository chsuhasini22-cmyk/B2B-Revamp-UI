import React from "react";
import Image from "next/image";
import { HiArrowUpRight } from "react-icons/hi2";
import { FaPlus } from "react-icons/fa6";
import { FiMinus } from "react-icons/fi";
import { IoIosNotifications } from "react-icons/io";

import avatar1 from "../../../../public/avatar1.png";
import avatar3 from "../../../../public/avatar3.png";
import avatar4 from "../../../../public/avatar4.png";
import avatar6 from "../../../../public/avatar6.png";

interface Client {
  id: string;
  name: string;
  avatar: string;
  renewalDate: string;
  hasReminder?: boolean;
}

interface RevenueGrowthCardProps {
  monthlyEarnings: number;
  existingClientsRevenue: number;
  existingClientsCount: number;
  newOnboardingsRevenue: number;
  newOnboardingsCount: number;
  clientsOffboardedRevenue: number;
  clientsOffboardedCount: number;
  monthlyGrowth: number;
  existingClientsGrowth: number;
  newOnboardingsGrowth: number;
  clientsOffboardedGrowth: number;
  month: string;
  year: number;
  clientRenewals: Client[];
}

export default function RevenueGrowthCard({
  monthlyEarnings,
  existingClientsRevenue,
  existingClientsCount,
  newOnboardingsRevenue,
  newOnboardingsCount,
  clientsOffboardedRevenue,
  clientsOffboardedCount,
  monthlyGrowth,
  existingClientsGrowth,
  newOnboardingsGrowth,
  clientsOffboardedGrowth,
  month,
  year,
  clientRenewals,
}: RevenueGrowthCardProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatGrowth = (growth: number) => {
    const sign = growth >= 0 ? "+" : "";
    return `${sign}${growth}%`;
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 w-full h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Revenue & Growth
          </h2>
          <p className="text-sm text-orange-500 font-medium">
            {month}, {year}
          </p>
        </div>
        <div className="w-24 h-14 border border-gray-300 rounded-md bg-gray-50 p-2">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 48 32"
            className="text-gray-400"
          >
            <rect x="3" y="18" width="5" height="10" fill="#30286D" />
            <rect x="12" y="12" width="5" height="16" fill="#30286D" />
            <rect x="21" y="8" width="5" height="20" fill="#30286D" />
            <rect x="30" y="10" width="5" height="18" fill="#30286D" />
            <rect x="39" y="14" width="5" height="14" fill="#30286D" />
          </svg>
        </div>
      </div>
      <div className="w-full h-px bg-gray-200 mb-4" />

      {/* Metrics Section with Plus Icons - All in one row */}
      <div className="flex flex-wrap items-start gap-3 justify-between mb-4">
        {/* Monthly Earnings */}
        <div className="bg-gray-50 p-2 rounded-md min-w-[160px] flex-1">
          <h3 className="text-sm font-medium text-gray-600 mb-2">
            Monthly Earnings
          </h3>
          <div className="w-full h-px bg-gray-200 mb-3" />
          <div className="text-2xl font-bold text-gray-900 mt-1">
            {formatCurrency(monthlyEarnings)}
          </div>
          <div className="text-xs text-[#30286D] mt-1 mb-2">&nbsp;</div>
          <div className="flex items-center space-x-1 text-sm">
            <HiArrowUpRight
              className="text-[#317F36] w-3.5 h-3.5"
              strokeWidth="1"
            />
            <span className="text-[#272146] font-medium">
              {formatGrowth(monthlyGrowth)}
            </span>
            <span className="text-gray-400">vs last month</span>
          </div>
        </div>

        {/* Existing Clients */}
        <div className="bg-gray-50 p-2 rounded-md min-w-[160px] flex-1">
          <h3 className="text-sm font-medium text-gray-600 mb-2">
            Existing Clients
          </h3>
          <div className="w-full h-px bg-gray-200 mb-3" />
          <div className="flex items-center text-xl font-medium text-black">
            <FaPlus
              className="text-[#317F36] w-3.5 h-3.5 mr-1"
              strokeWidth="1"
            />
            {formatCurrency(existingClientsRevenue)}
          </div>
          <div className="text-xs text-[#30286D] mt-1 mb-3">
            {existingClientsCount} clients
          </div>
          <div className="flex items-center space-x-1 text-sm">
            <HiArrowUpRight
              className="text-[#317F36] w-3.5 h-3.5"
              strokeWidth="1"
            />
            <span className="text-[#272146] font-medium">
              {formatGrowth(existingClientsGrowth)}
            </span>
            <span className="text-gray-400">vs last month</span>
          </div>
        </div>

        {/* Plus Icon */}
        <div className="flex items-center justify-center w-8 h-8 bg-gray-100 rounded-full text-gray-500 font-bold text-lg mt-16">
          <FaPlus className="text-[#272146] w-4 h-4" />
        </div>

        {/* New Onboardings */}
        <div className="bg-gray-50 p-2 rounded-md min-w-[160px] flex-1">
          <h3 className="text-sm font-medium text-gray-600 mb-2">
            New Onboardings
          </h3>
          <div className="w-full h-px bg-gray-200 mb-3" />
          <div className="flex items-center text-xl font-medium text-black">
            <FaPlus
              className="text-[#317F36] w-3.5 h-3.5 mr-1"
              strokeWidth="1"
            />
            {formatCurrency(newOnboardingsRevenue)}
          </div>
          <div className="text-xs text-[#30286D] mt-1 mb-3">
            {newOnboardingsCount} clients
          </div>
          <div className="flex items-center space-x-1 text-sm">
            <HiArrowUpRight
              className="text-[#317F36] w-3.5 h-3.5"
              strokeWidth="1"
            />
            <span className="text-[#272146] font-medium">
              {formatGrowth(newOnboardingsGrowth)}
            </span>
            <span className="text-gray-400">vs last month</span>
          </div>
        </div>

        {/* Plus Icon */}
        <div className="flex items-center justify-center w-8 h-8 bg-gray-100 rounded-full shadow-sm text-gray-500 font-bold text-lg mt-16">
          <FaPlus className="text-[#272146] w-4 h-4" />
        </div>

        {/* Clients Offboarded */}
        <div className="bg-gray-50 p-2 rounded-md min-w-[160px] flex-1">
          <h3 className="text-sm font-medium text-gray-600 mb-2">
            Clients Offboarded
          </h3>
          <div className="w-full h-px bg-gray-200 mb-3" />
          <div className="flex items-center text-xl font-bold text-gray-900">
            <FiMinus
              className="text-[#FF2617] w-4.5 h-4.5 mr-1"
              strokeWidth="1"
            />
            {formatCurrency(clientsOffboardedRevenue)}
          </div>
          <div className="text-xs text-[#30286D] mt-1 mb-3">
            {clientsOffboardedCount} clients
          </div>
          <div className="flex items-center space-x-1 text-sm">
            <HiArrowUpRight
              className="text-[#FF2617] w-3.5 h-3.5"
              strokeWidth="1"
            />
            <span className="text-[#272146] font-medium">
              {formatGrowth(clientsOffboardedGrowth)}
            </span>
            <span className="text-gray-400">vs last month</span>
          </div>
        </div>
      </div>

      {/* Client Renewal Section */}
      <div className="mt-4">
        <div className="flex items-center mb-3">
          <div className="flex-1 h-px bg-gray-200"></div>
          <h3 className="text-sm font-medium text-gray-600 px-4">
            Client Renewal Dates
          </h3>
          <div className="flex-1 h-px bg-gray-200"></div>
        </div>
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-1">
          {/* Vertical divider line - only show on medium screens and up */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 transform -translate-x-1/2"></div>
          {clientRenewals.map((client, index) => {
            const avatars = [avatar1, avatar3, avatar4, avatar6];
            const avatarSrc = avatars[index % avatars.length];

            return (
              <div
                key={client.id}
                className="flex items-center justify-between p-3 rounded-md"
              >
                <div className="flex items-center space-x-3">
                  <Image
                    src={avatarSrc.src}
                    alt={client.name}
                    width={32}
                    height={32}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-sm font-medium text-gray-900">
                    {client.name}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  {client.hasReminder && (
                    <div className="flex items-center space-x-1 px-2 py-1 text-sm text-[#FF5E17] rounded-full">
                      <IoIosNotifications className="w-4 h-4" />
                      <span>Remind</span>
                    </div>
                  )}
                  <span className="text-sm text-gray-500">
                    {new Date(client.renewalDate).toLocaleDateString("en-US", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
