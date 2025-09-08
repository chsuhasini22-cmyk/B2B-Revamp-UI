import React, { useState } from "react";

const CheckmarkIcon = () => (
  <svg
    className="w-3 h-3 text-white"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

// Colors for each alert type for circle & border
const alertColors: Record<string, string> = {
  "All alerts": "#2563EB", // blue
  Critical: "#FF2617", // red-600
  Engagement: "#FFB000", // orange-500
  Routine: "#218CFE", // blue-500
  Pending: "#317F36", // green-600
};

const SortFilterBarRight: React.FC = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [selectedScores, setSelectedScores] = useState<string[]>([]);
  const [selectedAlerts, setSelectedAlerts] = useState<string[]>([]);

  const healthGoals = [
    "Manage weight",
    "Just stay fit",
    "Build muscle",
    "Handle stress",
    "Control blood sugar",
    "Sleep better",
  ];

  const healthConcerns = [
    "Diabetes",
    "High Cholesterol",
    "Pregnancy",
    "Heart Conditions",
    "Respiratory Issues",
    "Gastrointestinal",
  ];

  const healthScores = ["<40", "40-60", "60-80", "80-100"];

  const healthScoreCategories = [
    "Nutrition Score",
    "Activity Score",
    "Mindfulness Score",
    "Sleep Score",
  ];

  const alertTypes = ["Critical", "Engagement", "Routine", "Pending"];

  const toggleSelection = (
    item: string,
    selectedArray: string[],
    setSelectedArray: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    if (selectedArray.includes(item)) {
      setSelectedArray(selectedArray.filter((i) => i !== item));
    } else {
      setSelectedArray([...selectedArray, item]);
    }
  };

  const toggleAlert = (alert: string) => {
    if (alert === "All alerts") {
      if (selectedAlerts.length === alertTypes.length) {
        setSelectedAlerts([]);
      } else {
        setSelectedAlerts([...alertTypes]);
      }
    } else {
      let newSelected;
      if (selectedAlerts.includes(alert)) {
        newSelected = selectedAlerts.filter((a) => a !== alert);
      } else {
        newSelected = [...selectedAlerts, alert];
      }
      setSelectedAlerts(newSelected);
    }
  };

  const isAllSelected = selectedAlerts.length === alertTypes.length;

  const ScoreItem = ({
    category,
    score,
  }: {
    category: string;
    score: string;
  }) => {
    const key = `${category}:${score}`;
    const selected = selectedScores.includes(key);
    return (
      <button
        onClick={() => toggleSelection(key, selectedScores, setSelectedScores)}
        className="group flex items-center text-sm cursor-pointer"
        type="button"
        role="menuitemcheckbox"
        aria-checked={selected}
      >
        <div
          className={`w-4 h-4 rounded border-2 mr-2 flex items-center justify-center border-gray-400 ${
            selected ? "bg-black border-black" : "bg-white"
          }`}
        >
          {selected && <CheckmarkIcon />}
        </div>
        <span className="text-black text-sm">{score}</span>
      </button>
    );
  };

  const renderHealthScoreCategories = () => {
    return healthScoreCategories.map((category) => (
      <div key={category} className="mb-4">
        <div className="text-sm font-medium text-black mb-2">{category}</div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
          {healthScores.map((score) => (
            <ScoreItem key={score} category={category} score={score} />
          ))}
        </div>
      </div>
    ));
  };

  const AlertButton = ({
    alert,
    selected,
    onClick,
  }: {
    alert: string;
    selected: boolean;
    onClick: () => void;
  }) => {
    const color = alertColors[alert] || "#000";

    return (
      <button
        onClick={onClick}
        type="button"
        className="flex items-center space-x-1 px-2 py-0.5 rounded-full border cursor-pointer select-none bg-white transition-colors duration-200"
        style={{
          borderColor: selected ? color : "#D1D5DB",
          borderWidth: selected ? 2 : 1,
          color: selected ? color : "#555",
          fontSize: "0.875rem",
          minWidth: "fit-content",
        }}
      >
        <span
          className="w-4 h-4 rounded-full flex items-center justify-center border"
          style={{
            backgroundColor: selected ? color : "transparent",
            borderColor: selected ? "transparent" : "#D1D5DB",
          }}
        >
          {selected && <CheckmarkIcon />}
        </span>
        <span>{alert}</span>
      </button>
    );
  };

  return (
    <div className="relative inline-block text-left font-sans">
      <div className="flex flex-col items-end space-y-1">
        <div className="flex items-center space-x-4">
          <div className="flex space-x-2">
            <AlertButton
              alert="All alerts"
              selected={isAllSelected}
              onClick={() => toggleAlert("All alerts")}
            />
            {alertTypes.map((alert) => (
              <AlertButton
                key={alert}
                alert={alert}
                selected={selectedAlerts.includes(alert)}
                onClick={() => toggleAlert(alert)}
              />
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-sm text-black">More filters</span>
            <button
              type="button"
              className="flex items-center justify-center rounded-md border border-gray-200 text-gray-500 bg-white hover:bg-gray-100 shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-indigo-400 cursor-pointer"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              style={{ width: "28px", height: "28px" }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                className="text-gray-600"
              >
                <rect
                  x="2"
                  y="4"
                  width="16"
                  height="2"
                  rx="1"
                  fill="currentColor"
                />
                <rect
                  x="4"
                  y="9"
                  width="12"
                  height="2"
                  rx="1"
                  fill="currentColor"
                />
                <rect
                  x="6"
                  y="14"
                  width="8"
                  height="2"
                  rx="1"
                  fill="currentColor"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="text-xs text-gray-600 flex space-x-6 mt-6 mr-4">
          <div className="flex items-center space-x-1">
            <span className="w-3 h-3 rounded-full bg-[#FF2617] inline-block"></span>
            <span>Score &lt;40</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="w-3 h-3 rounded-full bg-[#FFB000] inline-block"></span>
            <span>Score 40-60</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="w-3 h-3 rounded-full bg-[#218CFE] inline-block"></span>
            <span>Score 60-80</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="w-3 h-3 rounded-full bg-[#317F36] inline-block"></span>
            <span>Score 80-100</span>
          </div>
        </div>

        {isDropdownOpen && (
          <div
            className="origin-top-right absolute right-0 mt-9 rounded-lg shadow-lg bg-white ring-1 ring-gray-100 ring-opacity-5 z-50 p-4 space-y-4"
            role="menu"
            aria-orientation="vertical"
            style={{ width: "220px" }}
          >
            <div>
              <div className="text-sm font-semibold text-gray-700 uppercase mb-2">
                FILTER BY
              </div>
              <hr className="border-gray-200 mb-3" />
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-700 uppercase mb-2">
                HEALTH GOALS
              </div>
              <div role="none" className="space-y-1">
                {healthGoals.map((goal) => {
                  const selected = selectedGoals.includes(goal);
                  return (
                    <button
                      key={goal}
                      onClick={() =>
                        toggleSelection(goal, selectedGoals, setSelectedGoals)
                      }
                      className="group flex items-center w-full px-1 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 cursor-pointer"
                      role="menuitemcheckbox"
                      aria-checked={selected}
                    >
                      <div
                        className={`w-5 h-5 rounded border-2 mr-2 flex items-center justify-center border-black ${
                          selected ? "bg-black" : "bg-white"
                        }`}
                      >
                        {selected && <CheckmarkIcon />}
                      </div>
                      <span className={selected ? "text-white" : "text-black"}>
                        {goal}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold text-gray-700 uppercase mb-2">
                HEALTH CONCERNS
              </div>
              <div role="none" className="space-y-1">
                {healthConcerns.map((concern) => {
                  const selected = selectedConcerns.includes(concern);
                  return (
                    <button
                      key={concern}
                      onClick={() =>
                        toggleSelection(
                          concern,
                          selectedConcerns,
                          setSelectedConcerns
                        )
                      }
                      className="group flex items-center w-full px-1 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 cursor-pointer"
                      role="menuitemcheckbox"
                      aria-checked={selected}
                    >
                      <div
                        className={`w-5 h-5 rounded border-2 mr-2 flex items-center justify-center border-black ${
                          selected ? "bg-black" : "bg-white"
                        }`}
                      >
                        {selected && <CheckmarkIcon />}
                      </div>
                      <span className={selected ? "text-white" : "text-black"}>
                        {concern}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold text-gray-700 uppercase mb-3">
                HEALTH SCORE
              </div>
              <div role="none">{renderHealthScoreCategories()}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SortFilterBarRight;
