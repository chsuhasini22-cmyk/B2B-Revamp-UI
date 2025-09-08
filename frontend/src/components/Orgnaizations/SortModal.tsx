import React from "react";
import { useAppDispatch } from "@/store/hooks";
import { setSortOrder } from "@/store/orgsSlice";

const sortOptions = [
  { label: "A → Z (Ascending)", value: "asc" },
  { label: "Z → A (Descending)", value: "desc" },
];

export default function SortModal({ open, onClose, selected }: {
  open: boolean;
  onClose: () => void;
  selected: string;
}) {
  const dispatch = useAppDispatch();
  if (!open) return null;
  return (
    <div
      className="bg-white rounded-xl shadow-lg w-96 border p-0"
      onMouseLeave={onClose}
    >
      <div className="px-8 pt-6 pb-3 text-[#39365B] text-lg font-medium tracking-widest flex justify-between items-center">
        <span>SORT BY</span>
      </div>
      <div className="border-t" />
      <div className="px-8 py-6">
        <div className="text-xs font-bold text-[#39365B] mb-3 tracking-widest">NAME</div>
        {sortOptions.map((opt) => (
          <label key={opt.value} className="flex items-center gap-3 mb-6 last:mb-0 cursor-pointer select-none">
            <span className={`w-6 h-6 flex items-center justify-center rounded-full border-2 border-[#26224C] ${selected === opt.value ? 'bg-[#26224C]' : 'bg-white'}`}>
              {selected === opt.value && (
                <span className="w-3 h-3 rounded-full bg-white block" />
              )}
            </span>
            <input
              type="radio"
              checked={selected === opt.value}
              onChange={() => dispatch(setSortOrder(opt.value as "asc" | "desc"))}
              className="hidden"
            />
            <span className="text-base text-[#26224C]">{opt.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
