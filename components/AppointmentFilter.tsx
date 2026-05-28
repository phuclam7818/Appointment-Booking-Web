"use client";

import React from "react";
import { FilterOptions } from "@/types/appointment";
// Import Lucide icons
import { Search, ListFilter, ArrowDownUp, XCircle } from "lucide-react";

interface Props {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  statuses?: Array<{ value: string; label: string }>;
}

export default function AppointmentFilter({
  filters,
  onFilterChange,
  statuses = [
    { value: "all", label: "All Statuses" },
    { value: "confirmed", label: "Confirmed" },
    { value: "cancelled", label: "Cancelled" },
    { value: "completed", label: "Completed" },
  ],
}: Props) {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({
      ...filters,
      searchQuery: e.target.value,
    });
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({
      ...filters,
      selectedStatus: e.target.value,
    });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({
      ...filters,
      sortBy: e.target.value,
    });
  };

  const handleClear = () => {
    onFilterChange({
      searchQuery: "",
      selectedStatus: "all",
      sortBy: "newest",
    });
  };

  const isFiltered =
    filters.searchQuery !== "" ||
    filters.selectedStatus !== "all" ||
    filters.sortBy !== "newest";

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 mb-6 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Search Bar */}
        <div className="md:col-span-1">
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <Search size={16} className="text-blue-500" />
            Search
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="Search name..."
              value={filters.searchQuery}
              onChange={handleSearchChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm transition-all"
            />
          </div>
        </div>

        {/* Status Filter */}
        <div className="md:col-span-1">
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <ListFilter size={16} className="text-blue-500" />
            Status
          </label>
          <select
            value={filters.selectedStatus}
            onChange={handleStatusChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white cursor-pointer transition-all"
          >
            {statuses.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div className="md:col-span-1">
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <ArrowDownUp size={16} className="text-blue-500" />
            Sort By
          </label>
          <select
            value={filters.sortBy}
            onChange={handleSortChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white cursor-pointer transition-all"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="date-asc">Date (Ascending)</option>
            <option value="date-desc">Date (Descending)</option>
          </select>
        </div>
      </div>

      {/* Clear Button */}
      {isFiltered && (
        <div className="mt-4 pt-4 border-t border-gray-100 flex justify-end">
          <button
            onClick={handleClear}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-red-500 font-medium transition-colors group"
          >
            <XCircle size={16} className="group-hover:animate-pulse" />
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}