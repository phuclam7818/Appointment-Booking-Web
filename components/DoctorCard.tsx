"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Star, Clock, Award, Calendar, ChevronRight } from "lucide-react";

interface Slot {
  _id: string;
  date: string;
  time: string;
}

export default function DoctorCard({
  doctor,
  selectedDays = [],
  selectedTimeOfDay = "",
}: any) {
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(true);

  const doctorName = doctor.userId?.name || "Unknown";
  const specialty = doctor.specialtyId?.name || "General Practitioner";
  const experience = doctor.experience || 0;
  const rating = doctor.rating?.average || 0;
  const avatar = doctor.avatar || "/default-avatar.png";

  useEffect(() => {
    const fetchSlots = async () => {
      try {
        setLoadingSlots(true);
        const params = new URLSearchParams();

        params.append("doctorId", doctor._id);

        if (selectedDays.length > 0) {
          params.append("days", selectedDays.join(","));
        }
        if (selectedTimeOfDay) {
          params.append("timeOfDay", selectedTimeOfDay);
        }

        const res = await fetch(`/api/slots?${params.toString()}`);
        const data = await res.json();
        if (data.success && data.data) {
          setSlots(data.data);
        }
      } catch (err) {
        console.error("Failed to fetch slots:", err);
      } finally {
        setLoadingSlots(false);
      }
    };
    if (doctor._id) fetchSlots();
  }, [doctor._id, selectedDays, selectedTimeOfDay]);

  return (
    <div className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full">
      {/* Upper Section: Avatar & Basic Info */}
      <div className="p-5 flex items-start gap-4">
        <div className="relative">
          <img
            src={avatar}
            alt={doctorName}
            className="w-20 h-20 rounded-2xl object-cover ring-4 ring-blue-50 group-hover:ring-blue-100 transition-all"
          />
          <div className="absolute -bottom-2 -right-2 bg-white shadow-md rounded-lg px-1.5 py-0.5 flex items-center gap-1 border border-gray-50">
            <Star size={12} className="text-yellow-400 fill-yellow-400" />
            <span className="text-[11px] font-bold text-gray-700">
              {rating.toFixed(1)}
            </span>
          </div>
        </div>

        <div className="flex-1">
          <p className="text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
            {specialty}
          </p>
          <h2 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">
            {doctorName}
          </h2>
          <div className="flex items-center gap-3 mt-2">
            <div className="flex items-center gap-1 text-gray-500">
              <Award size={14} className="text-blue-400" />
              <span className="text-xs font-medium">{experience}+ Yrs Exp</span>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Section: Schedule Preview */}
      <div className="px-5 py-4 bg-gray-50/50 flex-1">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5 text-gray-700">
            <Calendar size={14} className="text-blue-600" />
            <span className="text-xs font-bold uppercase">Next Available</span>
          </div>
          <Link
            href={`/doctors/${doctor._id}`}
            className="text-[11px] text-blue-600 font-medium hover:underline"
          >
            View all
          </Link>
        </div>

        <div className="space-y-2">
          {loadingSlots ? (
            <div className="h-10 flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : slots.length > 0 ? (
            <div className="grid grid-cols-1 gap-2">
              {slots.map((slot) => (
                <div
                  key={slot._id}
                  className="flex items-center justify-between bg-white border border-gray-100 px-3 py-2 rounded-xl text-[12px] hover:border-blue-200 transition-colors"
                >
                  <span className="text-gray-600 font-medium">{slot.date}</span>
                  <span className="text-blue-700 font-bold bg-blue-50 px-2 py-0.5 rounded-lg">
                    {slot.time}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-2 px-3 bg-gray-100 rounded-xl text-center">
              <p className="text-[11px] text-gray-400 italic font-medium">
                No slots available this week
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Section: Action */}
      <div className="p-5 mt-auto">
        <Link
          href={`/doctors/${doctor._id}`}
          className="flex items-center justify-center gap-2 w-full bg-gray-900 group-hover:bg-blue-600 text-white font-bold py-3.5 rounded-2xl transition-all duration-300 shadow-lg shadow-gray-200 hover:shadow-blue-200 text-sm"
        >
          Book Appointment
          <ChevronRight size={18} />
        </Link>
      </div>
    </div>
  );
}
