"use client";

import { useState, useMemo } from "react";
import { MapPin, CalendarDays, Clock, ChevronRight } from "lucide-react";

export default function ScheduleTimeline({
  appointments,
}: {
  appointments: any[];
}) {
  // 1. Khởi tạo danh sách các thứ trong tuần
  const daysOfWeek = [
    { label: "Mon", full: "Monday" },
    { label: "Tue", full: "Tuesday" },
    { label: "Wed", full: "Wednesday" },
    { label: "Thu", full: "Thursday" },
    { label: "Fri", full: "Friday" },
    { label: "Sat", full: "Saturday" },
    { label: "Sun", full: "Sunday" },
  ];

  // Lấy thứ hiện tại làm mặc định (ví dụ: "Monday")
  const currentDayName = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
  }).format(new Date());
  const [selectedDay, setSelectedDay] = useState(currentDayName);

  // 2. Logic lọc appointments theo ngày đã chọn
  const filteredAppointments = useMemo(() => {
    return appointments
      ?.filter(
        (apt) => apt.slotId?.date === selectedDay && apt.status !== "cancelled",
      )
      .sort((a, b) => (a.slotId?.time > b.slotId?.time ? 1 : -1));
  }, [appointments, selectedDay]);

  return (
    <div className="bg-white border border-slate-100 rounded-2xl sm:rounded-[2.5rem] p-4 sm:p-6 md:p-8 shadow-sm h-full flex flex-col">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0 mb-4 md:mb-6">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="p-2 sm:p-3 bg-blue-600 rounded-lg sm:rounded-2xl text-white shadow-lg shadow-blue-100">
            <CalendarDays size={18} className="sm:w-5 sm:h-5" />
          </div>
          <h3 className="text-base sm:text-lg md:text-xl font-black text-slate-800 tracking-tight">
            Weekly Planner
          </h3>
        </div>
        <span className="text-[9px] sm:text-[10px] font-black bg-slate-100 text-slate-500 px-2 sm:px-3 py-1 rounded-full uppercase tracking-wider sm:tracking-widest">
          {filteredAppointments?.length || 0} Slots
        </span>
      </div>

      {/* 3. Filter Bar (Thanh chọn thứ) - Scrollable on mobile */}
      <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0 mb-6 md:mb-8">
        <div className="flex justify-between items-center bg-slate-50 p-1 sm:p-2 rounded-xl sm:rounded-[2rem] border border-slate-100 gap-1 sm:gap-2 min-w-max sm:min-w-fit">
          {daysOfWeek.map((day) => (
            <button
              key={day.full}
              onClick={() => setSelectedDay(day.full)}
              className={`flex flex-col items-center justify-center w-9 sm:w-10 h-12 sm:h-14 rounded-lg sm:rounded-2xl transition-all duration-300 flex-shrink-0 ${
                selectedDay === day.full
                  ? "bg-white text-blue-600 shadow-md shadow-slate-200 scale-105 sm:scale-110 border border-blue-50"
                  : "text-slate-400 hover:text-slate-600 hover:bg-white/50"
              }`}
            >
              <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-tighter">
                {day.label}
              </span>
              {selectedDay === day.full && (
                <div className="w-1 h-1 bg-blue-600 rounded-full mt-0.5 animate-pulse" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Timeline Content */}
      <div className="relative flex-1 overflow-y-auto pr-2 custom-scrollbar">
        {filteredAppointments && filteredAppointments.length > 0 ? (
          <div className="relative space-y-4 sm:space-y-6 md:space-y-8">
            {/* Trục dọc nét đứt */}
            <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-slate-100 border-l border-dashed border-slate-300" />

            {filteredAppointments.map((apt: any, index: number) => (
              <div key={apt._id} className="relative pl-8 sm:pl-10 group">
                {/* Điểm mốc trên trục */}
                <div
                  className={`absolute left-0 top-1 w-5 sm:w-6 h-5 sm:h-6 rounded-full border-3 sm:border-4 border-white shadow-sm transition-all group-hover:scale-125 z-10 ${
                    index === 0
                      ? "bg-blue-600 ring-3 sm:ring-4 ring-blue-50"
                      : "bg-slate-300 group-hover:bg-blue-400"
                  }`}
                />

                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <Clock size={12} className="text-blue-600 flex-shrink-0" />
                    <span className="text-xs font-black text-blue-600 uppercase tracking-tighter">
                      {apt.slotId?.time}
                    </span>
                  </div>

                  <div className="mt-2 p-3 sm:p-4 md:p-5 bg-slate-50 rounded-xl sm:rounded-[1.5rem] border border-transparent group-hover:border-blue-100 group-hover:bg-white group-hover:shadow-lg sm:group-hover:shadow-xl group-hover:shadow-slate-100 transition-all flex items-center justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="font-black text-slate-900 text-xs sm:text-sm truncate">
                        {apt.patientId?.name}
                      </p>
                      <div className="flex items-center gap-1 mt-1 text-[9px] sm:text-[10px] text-slate-400 font-bold uppercase tracking-tighter">
                        <MapPin className="w-3 h-3 text-blue-500 flex-shrink-0" />
                        <span>Room A{index + 1}</span>
                      </div>
                    </div>
                    <ChevronRight
                      size={16}
                      className="text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all flex-shrink-0"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 sm:py-16 md:py-20 text-center">
            <div className="w-12 sm:w-16 h-12 sm:h-16 bg-slate-50 rounded-full flex items-center justify-center mb-3 sm:mb-4 border border-dashed border-slate-200">
              <CalendarDays className="text-slate-300" size={20} />
            </div>
            <p className="text-slate-400 text-xs sm:text-sm font-bold italic">
              No appointments for {selectedDay}
            </p>
          </div>
        )}
      </div>

      {/* Footer hint */}
      <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-slate-50">
        <p className="text-[8px] sm:text-[10px] text-slate-400 font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-center">
          Tap a card to view patient records
        </p>
      </div>
    </div>
  );
}
