"use client";
import { useState, useRef } from "react";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { setFilters } from "@/store/orgsSlice";
import FilterModal from "./FilterModal";
import SortModal from "./SortModal";
import EditColumnsModal from "./EditColumnsModal";
import Image from "next/image";

export default function OrgHeader({ showEditColumns, setShowEditColumns, editColumnsHover, setEditColumnsHover, editColumnsTimer, selectedColumn, setSelectedColumn }: {
  showEditColumns: boolean;
  setShowEditColumns: (v: boolean) => void;
  editColumnsHover: boolean;
  setEditColumnsHover: (v: boolean) => void;
  editColumnsTimer: React.MutableRefObject<NodeJS.Timeout | null>;
  selectedColumn: string | null;
  setSelectedColumn: (key: string | null) => void;
}) {
  const [showSort, setShowSort] = useState(false);
  const [sortHover, setSortHover] = useState(false);
  const sortTimer = useRef<NodeJS.Timeout | null>(null);
  const [showFilter, setShowFilter] = useState(false);
  const [filterHover, setFilterHover] = useState(false);
  const filterTimer = useRef<NodeJS.Timeout | null>(null);
  const filters = useAppSelector((state) => state.orgs.filters) || {};
  const sortOrder = useAppSelector((state) => state.orgs.sortOrder);
  const dispatch = useAppDispatch();

  const handleFilterChange = (value: string) => {
    // Map checkbox value to filter key and value
    let newFilters = { ...filters };
    // Toggle logic: if already set, remove; else set
    if (value === "india") {
      if (newFilters.country === "India") {
        delete newFilters.country;
      } else {
        newFilters.country = "India";
      }
    }
    if (value === "us") {
      if (newFilters.country === "United States") {
        delete newFilters.country;
      } else {
        newFilters.country = "United States";
      }
    }
    if (value === "subscribed") {
      if (newFilters.lifecycle === "Subscribed") {
        delete newFilters.lifecycle;
      } else {
        newFilters.lifecycle = "Subscribed";
      }
    }
    if (value === "free_trial") {
      if (newFilters.lifecycle === "Free trial") {
        delete newFilters.lifecycle;
      } else {
        newFilters.lifecycle = "Free trial";
      }
    }
    if (value === "discontinued") {
      if (newFilters.lifecycle === "Discontinued") {
        delete newFilters.lifecycle;
      } else {
        newFilters.lifecycle = "Discontinued";
      }
    }
    dispatch(setFilters(newFilters));
  };
  // Remove handleSortChange, SortModal dispatches setSortOrder directly

  return (
    <div className="w-[1616px]">
      <div className="flex items-center h-[37.5px]">
        <h1 className="text-2xl font-bold text-[#26224C]">Organisations</h1>
        <div className="flex gap-4 md:gap-8 items-center justify-end w-full">
          <div
            className="flex gap-4 items-center w-full justify-end"
            style={{ width: '527px', height: '17px' }}
          >
            <div
              className="flex items-center gap-2 cursor-pointer text-gray-700 px-4 py-2 hover:bg-gray-100 rounded-lg font-medium"
              onMouseEnter={() => {
                if (editColumnsTimer.current) clearTimeout(editColumnsTimer.current);
                setShowEditColumns(true);
              }}
              onMouseLeave={() => {
                setEditColumnsHover(false);
                if (editColumnsTimer.current) clearTimeout(editColumnsTimer.current);
                editColumnsTimer.current = setTimeout(() => {
                  if (!editColumnsHover) setShowEditColumns(false);
                }, 150);
              }}
            >
              <span>Edit Columns</span>
              <Image src="/icons/Edit.jpg" alt="Edit Columns" width={16} height={16} />
            </div>
            {showEditColumns && (
              <div className="absolute top-20 right-0 z-50"
                onMouseEnter={() => {
                  setEditColumnsHover(true);
                  if (editColumnsTimer.current) clearTimeout(editColumnsTimer.current);
                }}
                onMouseLeave={() => {
                  setEditColumnsHover(false);
                  if (editColumnsTimer.current) clearTimeout(editColumnsTimer.current);
                  editColumnsTimer.current = setTimeout(() => {
                    if (!editColumnsHover) setShowEditColumns(false);
                  }, 150);
                }}
              >
                <EditColumnsModal 
                  open={showEditColumns} 
                  onClose={() => setShowEditColumns(false)} 
                  selectedColumn={selectedColumn}
                  setSelectedColumn={setSelectedColumn}
                />
              </div>
            )}
          </div>
          {/* Sort */}
          <div className="relative" style={{ display: 'inline-block' }}
            onMouseEnter={() => {
              setSortHover(true);
              if (sortTimer.current) clearTimeout(sortTimer.current);
              setShowSort(true);
            }}
            onMouseLeave={() => {
              setSortHover(false);
              if (sortTimer.current) clearTimeout(sortTimer.current);
              sortTimer.current = setTimeout(() => {
                if (!sortHover) setShowSort(false);
              }, 150);
            }}
          >
            <div className="flex items-center gap-2 cursor-pointer text-gray-700 px-4 py-2 hover:bg-gray-100 rounded-lg font-medium">
              <span>Sort</span>
              <Image src="/icons/Sort.jpg" alt="Sort" width={16} height={16} />
            </div>
            {showSort && (
              <div className="absolute top-20 right-0 z-50"
                onMouseEnter={() => {
                  setSortHover(true);
                  if (sortTimer.current) clearTimeout(sortTimer.current);
                }}
                onMouseLeave={() => {
                  setSortHover(false);
                  if (sortTimer.current) clearTimeout(sortTimer.current);
                  sortTimer.current = setTimeout(() => {
                    if (!sortHover) setShowSort(false);
                  }, 150);
                }}
              >
                <SortModal
                  open={true}
                  onClose={() => setShowSort(false)}
                  selected={sortOrder}
                />
              </div>
            )}
          </div>
          {/* Filter */}
          <div
            className="relative"
            style={{ display: 'inline-block' }}
            onMouseEnter={() => {
              setFilterHover(true);
              if (filterTimer.current) clearTimeout(filterTimer.current);
              setShowFilter(true);
            }}
            onMouseLeave={() => {
              setFilterHover(false);
              if (filterTimer.current) clearTimeout(filterTimer.current);
              filterTimer.current = setTimeout(() => {
                if (!filterHover) setShowFilter(false);
              }, 150);
            }}
          >
            <div className="flex items-center gap-2 cursor-pointer text-gray-700 px-4 py-2 hover:bg-gray-100 rounded-lg font-medium">
              <span>Filter</span>
              <Image src="/icons/filter.jpg" alt="Filter" width={16} height={16} />
            </div>
            {showFilter && (
              <div className="absolute top-20 right-0 z-50"
                onMouseEnter={() => {
                  setFilterHover(true);
                  if (filterTimer.current) clearTimeout(filterTimer.current);
                }}
                onMouseLeave={() => {
                  setFilterHover(false);
                  if (filterTimer.current) clearTimeout(filterTimer.current);
                  filterTimer.current = setTimeout(() => {
                    if (!filterHover) setShowFilter(false);
                  }, 150);
                }}
              >
                <FilterModal
                  open={true}
                  onClose={() => setShowFilter(false)}
                  selected={{
                    india: filters.country === "India",
                    us: filters.country === "United States",
                    subscribed: filters.lifecycle === "Subscribed",
                    free_trial: filters.lifecycle === "Free trial",
                    discontinued: filters.lifecycle === "Discontinued",
                  }}
                  onChange={handleFilterChange}
                />
              </div>
            )}
          </div>
        </div>
      </div>
  {/* Removed count display, now controlled by parent if needed */}
    </div>
  );
}
