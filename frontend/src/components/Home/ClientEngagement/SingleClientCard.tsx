import { useState } from "react";
import Image from "next/image";
import {
  FiMoreVertical,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiPhone,
  FiX,
} from "react-icons/fi";
import { IoCall } from "react-icons/io5";
import { MdMessage } from "react-icons/md";
import { PiPlantLight } from "react-icons/pi";
import { RiZzzFill } from "react-icons/ri";
import { TbDropletFilled } from "react-icons/tb";
import { LuUtensils, LuScale } from "react-icons/lu";
import { HiArrowUpRight } from "react-icons/hi2";
import { AiOutlineFire } from "react-icons/ai";
// Add next/image for SVG icons
import NextImage from "next/image";

type ClientStatus = "Critical" | "Routine" | "Engagement";

interface ClientGoal {
  text: string;
  tag?: string;
  tagColor?: string;
}

export interface ClientCardProps {
  name: string;
  age: number;
  gender: string;
  time: string;
  avatarUrl: string;
  metric: string;
  metricValue: string;
  metricNote?: string;
  targetText?: string;
  targetValue?: string;
  metricStatus?: string;
  metricStatusColor?: string;
  metricDotColor?: string;
  needsExtraSpacing?: boolean;
  healthGoals: ClientGoal[];
  healthConcerns: string[];
  status: ClientStatus;
}

const statusColors: Record<
  ClientStatus,
  { text: string; ring: string; bg: string }
> = {
  Critical: {
    text: "text-[#FF3B3B]",
    ring: "ring-[#FFF1F1]",
    bg: "bg-[#FFF1F1]",
  },
  Routine: {
    text: "text-[#0066FF]",
    ring: "ring-[#F0F7FF]",
    bg: "bg-[#F0F7FF]",
  },
  Engagement: {
    text: "text-[#FF7A00]",
    ring: "ring-[#FFF6F0]",
    bg: "bg-[#FFF6F0]",
  },
};

const statusGradients: Record<ClientStatus, string> = {
  Critical: "linear-gradient(180deg, #FFE2E0 0%, #F2F2F2 14%, #F2F2F2 87%)",
  Routine: "linear-gradient(180deg, #E0F0FF 0%, #F2F2F2 14%, #F2F2F2 87%)",
  Engagement: "linear-gradient(180deg, #FFEFD6 0%, #F2F2F2 14%, #F2F2F2 87%)",
};

export default function SingleClientCard({
  name,
  age,
  gender,
  time,
  avatarUrl,
  metric,
  metricValue,
  metricNote,
  targetText,
  targetValue,
  metricStatus,
  metricStatusColor,
  metricDotColor,
  needsExtraSpacing,
  healthGoals,
  healthConcerns,
  status,
}: ClientCardProps) {
  const statusStyle = statusColors[status];

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isMayaOpen, setIsMayaOpen] = useState(false);

  if (!isVisible) return null;

  return (
    <div className="relative w-full min-w-[300px] max-w-full">
      <div
        className="relative w-full"
        style={{
          background: statusGradients[status],
          clipPath:
            "polygon(0% 1px, 1px 0%, 170px 0%, 200px 40px, calc(100% - 8px) 40px, calc(100% - 6px) 41px, calc(100% - 3px) 43px, calc(100% - 1px) 46px, 100% 48px, 100% calc(100% - 1px), calc(100% - 2px) 100%, 1px 100%, 0% calc(100% - 12px))",
          borderRadius: "12px",
          minHeight: "594px",
        }}
      >
        <div className="absolute top-0 left-0 w-44 h-10 flex items-center justify-center">
          <span className={`${statusStyle.text} text-sm font-medium`}>
            {status}
          </span>
        </div>

        <div
          className="bg-white absolute rounded-lg p-3"
          style={{
            top: "47px",
            left: "7px",
            right: "7px",
            bottom: "7px",
          }}
        >
          {/* Avatar and Name */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2 min-w-0 flex-1">
              <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src={avatarUrl}
                  alt={`${name} Avatar`}
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-base font-semibold text-gray-900 mb-0.5 truncate">
                  {name}
                </h2>
                <p className="text-xs text-gray-600">
                  {age} years, {gender}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-gray-400 mt-3 relative flex-shrink-0">
              {/* Time */}
              <div className="flex items-center gap-1">
                <FiClock className="w-4 h-4" />
                <span className="text-sm whitespace-nowrap">{time}</span>
              </div>

              {/* Dropdown trigger */}
              <button
                className="p-1 hover:bg-gray-100 rounded cursor-pointer"
                onClick={() => setIsMenuOpen((prev) => !prev)}
              >
                <FiMoreVertical className="w-4 h-4" />
              </button>

              {/* Dropdown menu */}
              {isMenuOpen && (
                <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-md z-50 w-[150px]">
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 w-full text-left text-sm text-[#272146] cursor-pointer"
                  >
                    <FiCheckCircle className="w-6 h-6" /> Resolve alert
                  </button>
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 w-full text-left text-sm text-[#272146] cursor-pointer"
                  >
                    <FiClock className="w-6 h-6" /> View history
                  </button>
                  <button
                    onClick={() => {
                      setIsVisible(false);
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 w-full text-left text-sm text-[#FF3B3B] cursor-pointer"
                  >
                    <FiXCircle className="w-6 h-6" /> Dismiss alert
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="w-full h-px bg-gray-100 mt-3 mb-3"></div>

          {/* Metric Section with conditional spacing */}
          <div className={`${needsExtraSpacing ? "my-6" : "my-3"}`}>
            <div className="flex items-center justify-between gap-2">
              {/* Left Side: Icon + Metric + Note + Bar */}
              <div className="flex items-center gap-4">
                {/* Icon + Label */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-100 shadow-sm flex items-center justify-center flex-shrink-0">
                    {metric === "Blood Glucose" && (
                      <NextImage src="/Drop.svg" alt="Blood Glucose" width={20} height={20} />
                    )}
                    {metric === "Weight" && (
                      <NextImage src="/Layer 2.svg" alt="Body Temperature" width={20} height={20} />
                    )}
                    {metric === "Blood sugar" && (
                      <TbDropletFilled className="w-4 h-4 text-[#272146]" />
                    )}
                    {metric === "Schedule call" && (
                      <FiPhone className="w-4 h-4 text-[#272146]" />
                    )}
                    {metric === "Nutrition" && (
                      <LuUtensils className="w-4 h-4 text-[#272146]" />
                    )}
                    {metric === "Body Weight" && (
                      <LuScale className="w-4 h-4 text-[#272146]" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      {metric}
                    </h3>
                    {metricNote && (
                      <p className="text-xs text-gray-600">{metricNote}</p>
                    )}
                  </div>
                </div>

                {/* Bar Graph - only for Blood sugar and Nutrition */}
                {(metric === "Blood sugar" ||
                  metric === "Nutrition" ||
                  metric === "Body Weight") && (
                  <button className="w-10 h-7 bg-gray-50 rounded border border-gray-200 hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center group cursor-pointer">
                    <div className="flex gap-0.5">
                      <div className="w-0.5 h-2 bg-gray-400 rounded-full group-hover:bg-blue-500" />
                      <div className="w-0.5 h-3 bg-gray-400 rounded-full group-hover:bg-blue-500 delay-75" />
                      <div className="w-0.5 h-1.5 bg-gray-400 rounded-full group-hover:bg-blue-500 delay-150" />
                      <div className="w-0.5 h-4 bg-green-500 rounded-full group-hover:bg-green-600 delay-200" />
                      <div className="w-0.5 h-2.5 bg-gray-400 rounded-full group-hover:bg-blue-500 delay-300" />
                    </div>
                  </button>
                )}
              </div>

              <div className="text-right flex flex-col items-end gap-1 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-[#272146] whitespace-nowrap">
                    {metricValue}
                  </span>
                  {metricStatus && (
                    <div
                      className={`flex items-center gap-1 px-2 py-1 rounded-md ${metricStatusColor}`}
                    >
                      <div
                        className={`w-2 h-2 rounded-full ${metricDotColor}`}
                      />
                      <span className="text-xs font-medium text-[#272146] whitespace-nowrap">
                        {metricStatus}
                      </span>
                    </div>
                  )}
                </div>

                {targetText && targetValue && (
                  <div className="px-2 py-1 rounded bg-gray-100">
                    <span className="text-xs text-gray-600 whitespace-nowrap">
                      {targetText}:{" "}
                      <span className="font-medium">{targetValue}</span>
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-3">
            <div className="border border-gray-100 rounded-lg p-4">
              {/* Health Goals */}
              <div className="mb-4">
                <h4 className="text-sm font-sm text-[#797979] mb-3">
                  Health goals
                </h4>
                <div className="flex flex-wrap gap-2">
                  {healthGoals.map((goal, idx) => (
                    <div
                      key={idx}
                      className="flex items-center bg-[#FFF2F2] text-[#272146] text-xs font-medium rounded-full px-3 py-1.5"
                    >
                      <span className="truncate">{goal.text}</span>
                      {goal.tag && (
                        <span
                          className="ml-2 rounded-lg px-1 py-0.5 text-xs font-medium whitespace-nowrap"
                          style={{
                            backgroundColor: goal.tagColor || "white",
                            color: "#30286D",
                          }}
                        >
                          {goal.tag}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Health Concerns */}
              <div>
                <h4 className="text-sm font-sm text-[#797979] mb-3">
                  Health concerns
                </h4>
                <div className="flex flex-wrap gap-2">
                  {healthConcerns.map((concern, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1.5 bg-[#FFEFE8] text-[#272146] text-xs font-sm rounded-full"
                    >
                      {concern}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Health Score Section */}
          <div className="mt-3">
            <div className="border border-gray-100 rounded-lg p-4">
              <h4 className="text-sm font-sm text-[#797979] mb-3 -mt-2">
                Health Score
              </h4>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-16">
                {[
                  {
                    icon: <LuUtensils className="w-3.5 h-3.5" />,
                    value: 24,
                    color: "bg-[#FF2617]",
                    date: "01 Jun",
                    graphColor: "bg-[#FF2617]",
                  },
                  {
                    icon: <AiOutlineFire className="w-4 h-4" />,
                    value: 64,
                    color: "bg-[#176CFF]",
                    date: "08 Jun",
                    graphColor: "bg-[#176CFF]",
                  },
                  {
                    icon: <PiPlantLight className="w-4.5 h-4.5" />,
                    value: 44,
                    color: "bg-[#FFA617]",
                    date: "20 May",
                    graphColor: "bg-[#FFA617]",
                  },
                  {
                    icon: (
                      <span className="text-sm">
                        <RiZzzFill />
                      </span>
                    ),
                    value: 80,
                    color: "bg-[#317F36]",
                    date: "01 Dec, 24",
                    graphColor: "bg-[#317F36]",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-center -mb-2">
                    <div className="flex flex-col items-start">
                      <div className="flex items-center gap-1">
                        <div className="text-[#272146]">{item.icon}</div>
                        <div className="text-sm font-semibold text-[#272146] flex items-center gap-1">
                          {item.value}
                          <span
                            className={`w-2 h-2 rounded-full ${item.color} inline-block`}
                          ></span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1 whitespace-nowrap">
                        {item.date}
                      </p>
                    </div>
                    <div className="ml-2 w-10 h-7 bg-white rounded border border-gray-200 flex items-center justify-center flex-shrink-0">
                      <div className="flex gap-0.5">
                        <div className="w-0.5 h-2 bg-gray-400 rounded-full"></div>
                        <div className="w-0.5 h-3 bg-gray-400 rounded-full"></div>
                        <div
                          className={`w-0.5 h-4 ${item.graphColor} rounded-full`}
                        ></div>
                        <div className="w-0.5 h-2 bg-gray-400 rounded-full"></div>
                        <div className="w-0.5 h-2.5 bg-gray-400 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Plan Buttons Section - Responsive Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mt-4">
            <button className="px-2 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-[#272146] font-medium flex items-center justify-center gap-1 hover:bg-gray-50 cursor-pointer min-w-0">
              <LuUtensils className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">Nutrition plan</span>
              <HiArrowUpRight className="w-4 h-4 flex-shrink-0" />
            </button>
            <button className="px-2 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-[#272146] font-medium flex items-center justify-center gap-1 hover:bg-gray-50 cursor-pointer min-w-0">
              <FiClock className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">Activity plan</span>
              <HiArrowUpRight className="w-4 h-4 flex-shrink-0" />
            </button>
            <button className="px-2 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-[#272146] font-medium flex items-center justify-center gap-1 hover:bg-gray-50 cursor-pointer min-w-0">
              <PiPlantLight className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">Mindfulness plan</span>
              <HiArrowUpRight className="w-4 h-4 flex-shrink-0" />
            </button>
            <button className="px-2 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-[#272146] font-medium flex items-center justify-center gap-1 hover:bg-gray-50 cursor-pointer min-w-0">
              <RiZzzFill className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">Sleep plan</span>
              <HiArrowUpRight className="w-4 h-4 flex-shrink-0" />
            </button>
          </div>

          <div className="w-full h-px bg-gray-100 mt-3 mb-3"></div>

          {/* Actions */}
          <div className="flex justify-end gap-2 mt-4">
            <button
              className="bg-[#30286D] text-white font-medium px-1.5 rounded-full text-xs hover:bg-[#23235F] cursor-pointer flex items-center gap-1"
              onClick={() => setIsMayaOpen(true)}
            >
              <Image src="./Maya.svg" alt="Maya" width={16} height={16} className="w-4 h-4" />
              Ask Maya
            </button>
            <button className="border border-[#FF7A00] text-[#FF7A00] w-8 h-8 rounded-full hover:bg-[#FFF6F0] flex items-center justify-center cursor-pointer">
              <IoCall className="w-4.5 h-4.5" />
            </button>
            <button className="bg-[#FF7A00] text-white w-8 h-8 rounded-full hover:bg-[#FF8C1A] flex items-center justify-center cursor-pointer">
              <MdMessage className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {isMayaOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60"></div>

          {/* Modal - Responsive */}
          <div className="relative bg-white rounded-3xl p-4 z-60 flex flex-col shadow-lg w-full max-w-[820px] max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between mb-6 flex-shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <Image
                  src="./Maya.svg"
                  alt="Maya"
                  width={44}
                  height={44}
                  className="w-11 h-11 flex-shrink-0"
                />
                <h2 className="text-2xl font-semibold text-black truncate">
                  Ask Maya
                </h2>
              </div>

              <button
                onClick={() => setIsMayaOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-1 cursor-pointer flex-shrink-0"
              >
                <FiX className="w-7 h-7" />
              </button>
            </div>

            {/* Content */}
            <div className="w-full h-px bg-[#FFD9DA] mb-7 -mt-4 flex-shrink-0"></div>
            <div className="flex-1 mb-4 overflow-auto min-h-0">
              <div className="bg-[#FFF2F2] rounded-xl p-3 text-[15px] text-gray-800 w-fit inline-block">
                {name} fasting sugar is higher than usual. Want to understand
                why?
              </div>

              <div className="flex flex-col space-y-4 mt-7">
                <button className="items-center gap-2 bg-pink-50 border border-pink-200 text-pink-800 px-4 py-2 rounded-full hover:bg-pink-100 transition w-fit inline-block cursor-pointer">
                  🧠 Why could this be happening?
                </button>
                <button className="items-center gap-2 bg-blue-50 border border-blue-200 text-blue-800 px-4 py-2 rounded-full hover:bg-blue-100 transition w-fit inline-block cursor-pointer">
                  📈 Has this happened before?
                </button>
                <button className="items-center gap-2 bg-green-50 border border-green-200 text-green-800 px-4 py-2 rounded-full hover:bg-green-100 transition w-fit inline-block cursor-pointer">
                  🥦 Could nutrition be a factor?
                </button>
                <button className="items-center gap-2 bg-gray-100 border border-gray-300 text-gray-800 px-4 py-2 rounded-full hover:bg-gray-200 transition w-fit inline-block cursor-pointer">
                  🕒 How consistent are their fasting logs?
                </button>
                <button className="items-center gap-2 bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-2 rounded-full hover:bg-yellow-100 transition w-fit inline-block cursor-pointer">
                  ✍️ Show the diet plan
                </button>
              </div>
            </div>

            {/* Input */}
            <div className="w-full h-px bg-gray-300 mb-3 flex-shrink-0"></div>
            <div className="border border-gray-200 rounded-4xl p-1 flex-shrink-0">
              <textarea
                placeholder="Type here..."
                className="w-full resize-none border-none outline-none text-md text-gray-700 placeholder-gray-400 ml-2 mt-2"
                rows={1}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
