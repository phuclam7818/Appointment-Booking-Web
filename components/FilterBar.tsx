interface Props {
  specialties: { _id: string; name: string }[];
  selectedSpecialty: string;
  onSpecialtySelect: (value: string) => void;
  minRating: string;
  onRatingChange: (value: string) => void;
  // Thêm mới
  selectedDays: string[]; // ví dụ: ['Monday', 'Friday']
  onDaysChange: (days: string[]) => void;
  selectedTimeOfDay: string; // 'morning' | 'afternoon' | 'evening' | ''
  onTimeChange: (time: string) => void;
  availableOnly: boolean;
  onAvailableOnlyChange: (checked: boolean) => void;
  onClearFilters: () => void;
}

import { X, Calendar, Clock, Star, Filter } from "lucide-react";

const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const TIME_OPTIONS = [
  { label: "Morning (Before 12pm)", value: "morning" },
  { label: "Afternoon (12pm - 5pm)", value: "afternoon" },
  { label: "Evening (After 5pm)", value: "evening" },
];

export default function FilterBar({
  specialties,
  selectedSpecialty,
  onSpecialtySelect,
  minRating,
  onRatingChange,
  selectedDays = [],
  onDaysChange,
  selectedTimeOfDay,
  onTimeChange,
  availableOnly,
  onAvailableOnlyChange,
  onClearFilters,
}: Props) {
  
  const toggleDay = (day: string) => {
    const newDays = selectedDays.includes(day)
      ? selectedDays.filter((d) => d !== day)
      : [...selectedDays, day];
    onDaysChange(newDays);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 space-y-6">
      <div className="flex items-center justify-between border-b pb-4">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-blue-600" />
          <h3 className="font-bold text-lg text-gray-800">Filters</h3>
        </div>
        <button 
          onClick={onClearFilters}
          className="text-sm text-gray-500 hover:text-red-500 flex items-center gap-1 transition-colors"
        >
          <X className="w-4 h-4" /> Reset
        </button>
      </div>

      {/* Specialty - Hiển thị dạng Badge gọn gàng */}
      <div>
        <label className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
          Medical Specialty
        </label>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => onSpecialtySelect("")}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all border ${
              selectedSpecialty === ""
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-gray-50 text-gray-600 border-gray-200 hover:border-blue-300"
            }`}
          >
            All
          </button>
          {specialties.map((s) => (
            <button
              key={s._id}
              onClick={() => onSpecialtySelect(s.name)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all border ${
                selectedSpecialty === s.name
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-gray-50 text-gray-600 border-gray-200 hover:border-blue-300"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      {/* Lọc theo Thứ trong tuần */}
      <div>
        <label className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-blue-500" /> Preferred Days
        </label>
        <div className="grid grid-cols-4 md:grid-cols-7 gap-2">
          {DAYS_OF_WEEK.map((day) => (
            <button
              key={day}
              onClick={() => toggleDay(day)}
              className={`py-2 rounded-lg text-[10px] font-bold uppercase tracking-tighter border transition-all ${
                (selectedDays || []).includes(day)
                  ? "bg-blue-50 border-blue-500 text-blue-700 ring-1 ring-blue-500"
                  : "border-gray-200 text-gray-400 hover:bg-gray-50"
              }`}
            >
              {day.substring(0, 3)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
        {/* Lọc theo Buổi */}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-500" /> Preferred Time
          </label>
          <select
            value={selectedTimeOfDay}
            onChange={(e) => onTimeChange(e.target.value)}
            className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Any time of day</option>
            {TIME_OPTIONS.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>

        {/* Lọc Rating */}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
            <Star className="w-4 h-4 text-yellow-500" /> Minimum Rating
          </label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min="0"
              max="5"
              step="0.5"
              value={minRating || "0"}
              onChange={(e) => onRatingChange(e.target.value)}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <span className="text-sm font-bold text-blue-600 w-8">{minRating || "0"}</span>
          </div>
        </div>

        {/* Available Only Toggle */}
        <div className="flex items-end pb-1">
          <label className="relative flex items-center cursor-pointer group">
            <input
              type="checkbox"
              checked={availableOnly}
              onChange={(e) => onAvailableOnlyChange(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            <span className="ml-3 text-sm font-semibold text-gray-700 group-hover:text-blue-600 transition-colors">
              Show Available Slots Only
            </span>
          </label>
        </div>
      </div>
    </div>
  );
}
