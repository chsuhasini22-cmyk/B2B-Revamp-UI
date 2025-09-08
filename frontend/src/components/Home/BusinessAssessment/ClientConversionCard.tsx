import React from "react";
import { IoMdInformationCircleOutline } from "react-icons/io";
import { HiArrowUpRight } from "react-icons/hi2";
import { PiTrendDown } from "react-icons/pi";
import { LuCalendarClock } from "react-icons/lu";
import Image from "next/image";
import Live150 from "../../../../public/Live150.png";

interface ClientConversionCardProps {
  totalLeads: number;
  sessionBooked: number;
  sessionAttended: number;
  convertedToPaid: number;
  averageTimeToConvert: number;
  dropOffRate: number;
  averageTimeGrowth: number;
  dropOffRateGrowth: number;
  conversionRateGrowth: number;
  month: string;
  year: number;
}

export default function ClientConversionCard({
  totalLeads,
  sessionBooked,
  sessionAttended,
  convertedToPaid,
  averageTimeToConvert,
  dropOffRate,
  averageTimeGrowth,
  dropOffRateGrowth,
  conversionRateGrowth,
  month,
  year,
}: ClientConversionCardProps) {
  const formatGrowth = (growth: number) => {
    const sign = growth >= 0 ? "+" : "";
    return `${sign}${growth}%`;
  };

  // Dot visualization for funnel stages
  const createDots = (filled: number, total: number = 12) => {
    return Array.from({ length: total }, (_, index) => index < filled);
  };

  const totalLeadsDots = createDots(12, 12);
  const sessionBookedDots = createDots(6, 12);
  const sessionAttendedDots = createDots(4, 12);
  const convertedDots = createDots(3, 12);

  const conversionRate =
    totalLeads > 0 ? Math.round((convertedToPaid / totalLeads) * 100) : 0;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 w-full h-full -mt-1">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Client Conversion & Drop-off Rate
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
            <rect x="30" y="14" width="5" height="14" fill="#30286D" />
          </svg>
        </div>
      </div>

      <div className="w-full h-px bg-gray-200 mb-4" />

      <div className="flex gap-6">
        {/* Left: Conversion funnel */}
        <div className="flex-1">
          {/* Funnel items */}
          {[{
            label: "Total leads",
            value: totalLeads,
            dots: totalLeadsDots,
          }, {
            label: "Session booked",
            value: sessionBooked,
            dots: sessionBookedDots,
          }, {
            label: "Session attended",
            value: sessionAttended,
            dots: sessionAttendedDots,
          }, {
            label: "Converted to paid",
            value: convertedToPaid,
            dots: convertedDots,
          }].map((item, idx) => (
            <div key={idx} className="mb-3">
              <div className="flex items-center">
                <div className="w-37 flex flex-col">
                  <span className="text-sm font-medium text-gray-600">
                    {item.label}
                  </span>
                  <span className="text-lg font-bold text-gray-900">
                    {item.value}
                  </span>
                </div>
                <div className="flex gap-1 ml-4">
                  {item.dots.map((filled, i) => (
                    <div
                      key={i}
                      className={`w-6 h-6 rounded-full ${
                        filled ? "bg-[#30286D]" : "bg-gray-200"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Follow-up message */}
          <div className="bg-[#FAFAFA] rounded-lg p-3 w-full max-w-[480px]">
            <div className="flex justify-between items-start gap-4">
              <div className="flex flex-1 min-w-0 -ml-3">
                <div className="rounded-full flex items-center justify-center ml-2 mr-1 -mt-4 flex-shrink-0">
                  <IoMdInformationCircleOutline className="w-5 h-5" />
                </div>
                <p className="text-xs text-gray-700 break-words">
                  Follow up with clients who haven&apos;t booked, missed their
                  session, or haven&apos;t converted to paid.
                </p>
              </div>
              <button className="px-4 py-1 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 shadow-[inset_0_-1px_0_#ccc] hover:shadow-sm hover:bg-gray-50 flex items-center whitespace-nowrap cursor-pointer">
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                Send mail
              </button>
            </div>
          </div>
        </div>

        {/* Right: Metrics */}
        <div className="min-w-[430px] flex flex-col gap-[31px]">
          {/* Average time to convert */}
          <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-2xl p-2">
            <div className="w-12 h-12 bg-[#30286D38] rounded-lg flex items-center justify-center">
              <LuCalendarClock className="w-6.5 h-6.5 text-[#30286D]" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-600">
                Average time to convert
              </div>
              <div className="text-lg font-bold text-gray-900">
                {averageTimeToConvert} days
              </div>
              <div className="text-xs text-gray-500 -mt-1 flex items-center gap-1">
                <HiArrowUpRight className="w-3 h-3 text-green-500" />
                <span className="text-[#272146] font-medium">
                  {formatGrowth(averageTimeGrowth)}
                </span>
                <span>vs last month</span>
              </div>
            </div>
          </div>

          {/* Drop-off rate */}
          <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-2xl p-2">
            <div className="w-12 h-12 bg-[#30286D38] rounded-lg flex items-center justify-center">
              <PiTrendDown className="w-7 h-7 text-[#30286D]" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-600">
                Drop-off rate
              </div>
              <div className="text-lg font-bold text-gray-900">
                {dropOffRate}%
              </div>
              <div className="text-xs text-gray-500 -mt-1 flex items-center gap-1">
                <HiArrowUpRight className="w-3 h-3 text-red-500" />
                <span className="text-[#272146] font-medium">
                  {formatGrowth(dropOffRateGrowth)}
                </span>
                <span>vs last month</span>
              </div>
            </div>
          </div>

          {/* Conversion rate */}
          <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-2xl p-2">
            <div className="w-12 h-12 bg-[#30286D38] rounded-lg flex items-center justify-center">
              <Image
                src={Live150}
                alt="conversion rate"
                className="w-10.5 h-auto"
              />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-600">
                Conversion rate
              </div>
              <div className="text-lg font-bold text-gray-900">
                {conversionRate}%
              </div>
              <div className="text-xs text-gray-500 -mt-1 flex items-center gap-1">
                <HiArrowUpRight className="w-3 h-3 text-green-500" />
                <span className="text-[#272146] font-medium">
                  {formatGrowth(conversionRateGrowth)}
                </span>
                <span>vs last month</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}