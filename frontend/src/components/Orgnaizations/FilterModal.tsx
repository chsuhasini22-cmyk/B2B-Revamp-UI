import React from "react";

const filterOptions = [
  {
    label: "NAME",
    options: [
      { label: "Manage weight", value: "manage_weight" },
    ],
  },
  {
    label: "COUNTRY",
    options: [
      { label: "India", value: "india" },
      { label: "United States", value: "us" },
    ],
  },
  {
    label: "ORGANIZATION LIFECYCLE",
    options: [
      { label: "Subscribed", value: "subscribed" },
      { label: "Free trial", value: "free_trial" },
      { label: "Discontinued", value: "discontinued" },
    ],
  },
];

export default function FilterModal({ open, onClose, selected, onChange }: {
  open: boolean;
  onClose: () => void;
  selected: Record<string, boolean>;
  onChange: (value: string) => void;
}) {
  if (!open) return null;
  return (
    <div className="bg-white rounded-xl shadow-lg w-96 border p-0" onMouseLeave={onClose}>
      <div className="px-8 pt-6 pb-3 text-[#39365B] text-lg font-medium tracking-widest">FILTER BY</div>
      <div className="border-t" />
      <div className="px-8 py-6 max-h-80 overflow-y-auto">
        {filterOptions.map((group) => (
          <div key={group.label} className="mb-6 last:mb-0">
            <div className="text-xs font-bold text-[#39365B] mb-3 tracking-widest">{group.label}</div>
            {group.options.map((opt) => (
              <label key={opt.value} className="flex items-center gap-3 mb-4 last:mb-0 cursor-pointer select-none">
                <span className={`w-5 h-5 flex items-center justify-center rounded bg-[#26224C]`}>{selected[opt.value] && (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M4 7.5L6 9.5L10 5.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                )}</span>
                <input
                  type="checkbox"
                  checked={!!selected[opt.value]}
                  onChange={() => onChange(opt.value)}
                  className="hidden"
                />
                <span className="text-base text-[#26224C]">{opt.label}</span>
              </label>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
