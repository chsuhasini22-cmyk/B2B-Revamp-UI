import React from "react";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { setVisibleColumns } from "@/store/orgsSlice";

export default function EditColumnsModal({
  open,
  onClose,
  selectedColumn,
  setSelectedColumn,
}: {
  open: boolean;
  onClose: () => void;
  selectedColumn: string | null;
  setSelectedColumn: (key: string | null) => void;
}) {
  const dispatch = useAppDispatch();
  const columns = useAppSelector((state) => state.orgs.columns);
  const visibleColumns = useAppSelector((state) => state.orgs.visibleColumns);

  if (!open) return null;

  const handleToggle = (key: string) => {
    const updated = visibleColumns.includes(key)
      ? visibleColumns.filter((col) => col !== key)
      : [...visibleColumns, key];

    dispatch(setVisibleColumns(updated));

    // Automatically set the toggled column as editable
    if (!visibleColumns.includes(key)) {
      setSelectedColumn(key);
    } else if (selectedColumn === key) {
      setSelectedColumn(null);
    }
  };

  return (
    <div
      className="bg-white rounded-lg shadow-lg border max-h-[500px] overflow-y-auto"
      style={{ width: '320px', right: 0, position: 'absolute', zIndex: 100 }}
      onMouseLeave={onClose}
    >
      <div className="border-b px-8 py-6 flex justify-between items-center">
        <h2 className="text-2xl font-medium text-[#39365B]">EDIT COLUMNS</h2>
      </div>
      <div className="px-8 py-6 space-y-8">
        {columns
          .filter((col) => col.key !== "name")
          .map((col) => (
            <div key={col.key} className="flex items-center justify-between">
              <span className="text-lg text-black">{col.label}</span>
              <button
                className={`w-12 h-7 flex items-center rounded-full p-1 duration-300 focus:outline-none ${
                  visibleColumns.includes(col.key)
                    ? "bg-[#39365B]"
                    : "bg-gray-300"
                }`}
                aria-label={`Toggle ${col.label}`}
                onClick={() => handleToggle(col.key)}
                disabled={!open}
              >
                <span
                  className={`bg-white w-5 h-5 rounded-full shadow-md transform duration-300 ${
                    visibleColumns.includes(col.key) ? "translate-x-5" : ""
                  }`}
                />
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}
