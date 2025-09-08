import React, { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const SortFilterBarLeft = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedSortOption, setSelectedSortOption] = useState("Recent");

  const options = [
    "Recent first",
    "Oldest first",
    "Past 1 hour only",
    "Past 24 hours only",
    "Past 1 week only",
  ];

  return (
    <div className="relative inline-block text-left font-sans mb-12">
      <div className="flex items-center space-x-2">
        <span className="text-sm text-blue-700">Sort</span>
        <button
          type="button"
          className="flex items-center justify-between px-2 py-1 bg-white text-sm font-small text-blue-700 rounded-md border border-gray-100 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 cursor-pointer"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <span className="flex items-center">
            <span>{selectedSortOption}</span>
          </span>
          {isDropdownOpen ? (
            <FiChevronUp className="w-3 h-3 ml-2 text-gray-500" />
          ) : (
            <FiChevronDown className="w-3 h-3 ml-2 text-gray-500" />
          )}
        </button>
      </div>

      {isDropdownOpen && (
        <div
          className="origin-top-left absolute left-9 mt-2 w-44 rounded-md shadow-lg bg-white ring-1 ring-gray-100 ring-opacity-5 divide-y divide-gray-100 focus:outline-none z-50"
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="menu-button"
        >
          <div className="py-1">
            <div className="block px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              SORT BY
            </div>
          </div>
          <div className="py-1" role="none">
            {options.map((option) => (
              <button
                key={option}
                onClick={() => {
                  setSelectedSortOption(option.split(" ")[0]);
                  setIsDropdownOpen(false);
                }}
                className="group flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 cursor-pointer"
                role="menuitem"
              >
                <div
                  className={`w-4 h-4 rounded-full border-2 mr-2 ${
                    selectedSortOption === option.split(" ")[0]
                      ? "bg-indigo-600 border-indigo-600"
                      : "border-gray-400"
                  }`}
                >
                  {selectedSortOption === option.split(" ")[0] && (
                    <div className="w-2 h-2 bg-white rounded-full m-0.5" />
                  )}
                </div>
                <span>{option}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SortFilterBarLeft;
