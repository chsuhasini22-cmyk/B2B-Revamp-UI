import React from "react";
import SortFilterBarLeft from "./SortFilterBarLeft";
import SortFilterBarRight from "./SortFilterBarRight";

const SortFilterBarMain = () => {
  return (
    <div className="flex justify-between items-center p-4">
      <SortFilterBarLeft />

      <SortFilterBarRight />
    </div>
  );
};

export default SortFilterBarMain;
