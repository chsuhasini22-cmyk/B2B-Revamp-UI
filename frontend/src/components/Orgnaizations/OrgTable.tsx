"use client";
import React, { useEffect, useState } from "react";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { updateOrgField } from "@/store/orgsSlice";

// Utility: generate a stable background color from a string
const stringToColor = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const h = Math.abs(hash) % 360; // Hue
  return `hsl(${h}, 65%, 55%)`;
};

const getInitial = (name: string) =>
  name?.trim()?.charAt(0)?.toUpperCase() || "?";

export default function OrgTable({
  showEditColumns,
  selectedColumn,
}: {
  showEditColumns: boolean;
  selectedColumn: string | null;
}) {
  const dispatch = useAppDispatch();
  const orgs = useAppSelector((state) => state.orgs.orgs);
  const filters = useAppSelector((state) => state.orgs.filters);
  const sortOrder = useAppSelector((state) => state.orgs.sortOrder);
  const visibleColumns = useAppSelector((state) => state.orgs.visibleColumns);
  const columns = useAppSelector((state) => state.orgs.columns);

  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!hydrated) return null;

  const filteredOrgs = orgs.filter((org) => {
    if (filters && typeof filters === "object") {
      if (filters.country && org.country !== filters.country) return false;
      if (filters.lifecycle && org.lifecycle !== filters.lifecycle) return false;
    }
    return true;
  });

  const sortedOrgs = [...filteredOrgs].sort((a, b) => {
    if (sortOrder === "asc") return a.name.localeCompare(b.name);
    return b.name.localeCompare(a.name);
  });

  const renderCell = (
    org: any,
    idx: number,
    col: any,
    showEditColumns: boolean,
    selectedColumn: string | null
  ) => {
    const isEditable = showEditColumns && selectedColumn === col.key;

    if (col.key === "name") {
      const bg = stringToColor(org.name || "");
      return (
        <td className="px-4 py-2 flex items-center space-x-2">
          <span
            className="flex items-center justify-center w-8 h-8 rounded-full text-white font-semibold shrink-0"
            style={{ backgroundColor: bg }}
          >
            {getInitial(org.name)}
          </span>
          {isEditable ? (
            <input
              className="border rounded px-2 py-1 w-32"
              value={org.name}
              onChange={(e) =>
                dispatch(updateOrgField({ index: idx, key: "name", value: e.target.value }))
              }
            />
          ) : (
            <span className="ml-2">{org.name}</span>
          )}
        </td>
      );
    }

    if (col.key === "lifecycle") {
      return (
        <td className="px-4 py-2">
          {isEditable ? (
            <select
              className="border rounded px-2 py-1"
              value={org.lifecycle}
              onChange={(e) =>
                dispatch(
                  updateOrgField({ index: idx, key: "lifecycle", value: e.target.value })
                )
              }
            >
              <option value="Free Trial">Free Trial</option>
              <option value="Subscribed">Subscribed</option>
              <option value="Deactivated">Deactivated</option>
            </select>
          ) : (
            <span>{org.lifecycle}</span>
          )}
        </td>
      );
    }

    return (
      <td className="px-4 py-2">
        {isEditable ? (
          <input
            className="border rounded px-2 py-1 w-32"
            value={org[col.key] || ""}
            onChange={(e) =>
              dispatch(updateOrgField({ index: idx, key: col.key, value: e.target.value }))
            }
          />
        ) : (
          <span>{org[col.key]}</span>
        )}
      </td>
    );
  };

  const nameCol =
    columns.find((col) => col.key === "name") || { key: "name", label: "Name" };
  const filteredCols = columns.filter(
    (col) => visibleColumns.includes(col.key) && col.key !== "name"
  );
  const visibleCols = [nameCol, ...filteredCols];

  return (
    
  <div className="bg-white rounded-xl shadow overflow-hidden">
    {/* Count above table */}
    <div className="px-4 py-2 font-semibold text-[#26224C]">
      Organisations: {sortedOrgs.length}
    </div>

    <table className="w-full border-collapse">
      <thead>
        <tr className="bg-gray-100 text-left">
          {visibleCols.map((col) => (
            <th key={col.key} className="px-4 py-2">
              {col.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sortedOrgs.length > 0 ? (
          sortedOrgs.map((org, idx) => (
            <tr key={org.email || idx} className="border-b hover:bg-gray-50">
              {visibleCols.map((col) => (
                <>{renderCell(org, idx, col, showEditColumns)}</>
              ))}
            </tr>
          ))
        ) : (
          <tr>
            <td
              colSpan={visibleCols.length}
              className="text-center py-4 text-gray-500"
            >
              No results found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

  
}
