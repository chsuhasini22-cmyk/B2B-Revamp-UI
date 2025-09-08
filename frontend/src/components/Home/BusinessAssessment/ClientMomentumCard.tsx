import React from "react";
import Image from "next/image";
import { IoChatbubbleEllipses } from "react-icons/io5";
import { TbUserX } from "react-icons/tb";
import { LiaUserCheckSolid } from "react-icons/lia";
import { HiArrowUpRight } from "react-icons/hi2";
import { FaWpforms } from "react-icons/fa";

import avatar1 from "../../../../public/avatar1.png";
import avatar3 from "../../../../public/avatar3.png";
import avatar4 from "../../../../public/avatar4.png";
import avatar6 from "../../../../public/avatar6.png";

interface ClientMomentumCardProps {
  totalClients: number;
  activeClients: number;
  inactiveClients: number;
  activeGrowth: number;
  inactiveGrowth: number;
  month: string;
  year: number;
}

export default function ClientMomentumCard({
  totalClients = 40,
  activeClients = 28,
  inactiveClients = 12,
  activeGrowth = 30,
  inactiveGrowth = 30,
  month = "May",
  year = 2025,
}: ClientMomentumCardProps) {
  const activePercentage = Math.round((activeClients / totalClients) * 100);
  const inactivePercentage = Math.round((inactiveClients / totalClients) * 100);

  const activeAvatars = [avatar1, avatar3];
  const inactiveAvatars = [avatar4, avatar6];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 w-102 max-w-md">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[#272146] -mt-8">
          Client Momentum
        </h3>
        <div className="w-24 h-14 border border-gray-300 rounded-md bg-gray-50 p-2">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 48 32"
            className="text-gray-400"
          >
            <polyline
              fill="none"
              stroke="#10b981"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              points="3,24 8,18 13,21 18,12 23,9 28,15 33,11 38,8 43,6"
            />
            <polyline
              fill="none"
              stroke="#6b7280"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              points="3,28 8,22 13,25 18,16 23,19 28,13 33,17 38,14 43,12"
            />
          </svg>
        </div>
      </div>

      {/* Date and Total */}
      <div className="mb-2 -mt-7">
        <p className="text-sm text-orange-500 font-medium">
          {month}, {year}
        </p>
        <p className="text-sm text-gray-600">{totalClients} total clients</p>
      </div>

      <div className="w-full h-px bg-gray-200 mb-5" />

      {/* Progress Bars */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <div
            className="bg-[#317F36] h-3 rounded-full transition-all duration-300"
            style={{ width: `${activePercentage}%` }}
          ></div>
          <div
            className="bg-[#8E8E8E] h-3 rounded-full transition-all duration-300"
            style={{ width: `${inactivePercentage}%` }}
          ></div>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium">
          <span
            className="text-gray-900"
            style={{ width: `${activePercentage}%` }}
          >
            {activePercentage}%
          </span>
          <span
            className="text-gray-900"
            style={{ width: `${inactivePercentage}%` }}
          >
            {inactivePercentage}%
          </span>
        </div>
      </div>

      {/* Active and Inactive Cards */}
      <div className="grid grid-cols-2 gap-4">
        {/* Active Clients */}
        <div className="bg-gray-50 p-4 rounded-lg flex flex-col justify-between h-full">
          <div className="flex flex-col">
            <div className="mb-4 flex items-center">
              <LiaUserCheckSolid className="w-6 h-6 mr-2 text-[#317F36]" />
              <div>
                <p className="text-sm font-medium text-gray-900">Active</p>
                <p className="text-xs text-gray-500">clients</p>
              </div>
            </div>

            <div className="w-full h-px bg-gray-200 -mt-1" />
            <div className="mb-2 mt-7 flex items-center gap-2">
              <div className="flex -space-x-2">
                {activeAvatars.slice(0, 2).map((avatar, idx) => (
                  <Image
                    key={idx}
                    src={avatar.src}
                    width={24}
                    height={24}
                    className="w-6 h-6 rounded-full border-2 border-white"
                    alt={`active-avatar-${idx}`}
                  />
                ))}
              </div>

              <p className="text-sm font-medium text-gray-900">
                +{activeGrowth} clients
              </p>
            </div>

            <p className="text-xs text-gray-500 flex items-center gap-1">
              <HiArrowUpRight
                className="text-[#317F36] w-3.5 h-3.5"
                strokeWidth="1"
              />
              <span className="font-medium">20%</span> vs last month
            </p>
          </div>

          <button className="mt-6 flex items-center justify-center px-3 py-2 border border-[#D0D0D0] text-orange-600 text-sm font-medium rounded-md bg-white shadow-[inset_0_-1px_0_#ccc] hover:shadow-sm hover:bg-orange-50 transition-all duration-200 cursor-pointer">
            <FaWpforms className="w-4 h-4 mr-1" />
            Ask feedback
          </button>
        </div>

        {/* Inactive Clients */}
        <div className="bg-gray-50 p-4 rounded-lg flex flex-col justify-between h-full">
          <div className="flex flex-col">
            <div className="mb-4 flex items-center">
              <TbUserX className="w-6 h-6 mr-2 text-[#8E8E8E]" />
              <div>
                <p className="text-sm font-medium text-gray-900">Inactive</p>
                <p className="text-xs text-gray-500">clients</p>
              </div>
            </div>

            <div className="w-full h-px bg-gray-200 -mt-1"></div>
            <div className="mb-2 flex items-center gap-2 mt-8">
              <div className="flex -space-x-2">
                {inactiveAvatars.slice(0, 2).map((avatar, idx) => (
                  <Image
                    key={idx}
                    src={avatar.src}
                    width={24}
                    height={24}
                    className="w-6 h-6 rounded-full border-2 border-white"
                    alt={`inactive-avatar-${idx}`}
                  />
                ))}
              </div>
              <p className="text-sm font-medium text-gray-900">
                +{inactiveGrowth} clients
              </p>
            </div>

            <p className="text-xs text-gray-500 flex items-center gap-1">
              <HiArrowUpRight
                className="text-[#FF0000] w-3.5 h-3.5"
                strokeWidth="1"
              />
              <span className="font-medium">20%</span> vs last month
            </p>
          </div>

          <button className="mt-6 flex items-center justify-center px-3 py-2 border border-[#D0D0D0] text-orange-600 text-sm font-medium rounded-md bg-white shadow-[inset_0_-1px_0_#ccc] hover:shadow-sm hover:bg-orange-50 transition-all duration-200 cursor-pointer">
            <IoChatbubbleEllipses className="w-4 h-4 mr-1" />
            Bulk reminder
          </button>
        </div>
      </div>
    </div>
  );
}
