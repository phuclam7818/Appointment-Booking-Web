"use client";

import React from "react";
import { IAppointment } from "@/types/appointment";
// Import Lucide icons
import { User, Calendar, Clock, ClipboardList, Phone } from "lucide-react";

interface Props {
  appointment: IAppointment;
  userRole?: string;
}

export default function AppointmentDetails({ appointment, userRole }: Props) {
  const slotInfo = appointment.slotId;
  const doctorInfo = appointment.doctorId;

  return (
    <div className="space-y-3 mb-4 border-t pt-4">
      {/* Doctor Info */}
      <div className="flex items-center gap-3">
        <User size={18} className="text-blue-500" />
        <div className="flex gap-2">
          <span className="text-gray-600 font-medium text-sm">Doctor:</span>
          <span className="text-gray-800 text-sm">
            {doctorInfo?.userId?.name || "Not specified"}
          </span>
        </div>
      </div>

      {slotInfo && (
        <>
          {/* Date Info */}
          <div className="flex items-center gap-3">
            <Calendar size={18} className="text-blue-500" />
            <div className="flex gap-2">
              <span className="text-gray-600 font-medium text-sm">Date:</span>
              <span className="text-gray-800 text-sm">{slotInfo.date}</span>
            </div>
          </div>
          {/* Time Info */}
          <div className="flex items-center gap-3">
            <Clock size={18} className="text-blue-500" />
            <div className="flex gap-2">
              <span className="text-gray-600 font-medium text-sm">Time:</span>
              <span className="text-gray-800 text-sm">{slotInfo.time}</span>
            </div>
          </div>
        </>
      )}

      {/* Patient Name */}
      {appointment.patientName && (
        <div className="flex items-center gap-3">
          <ClipboardList size={18} className="text-blue-500" />
          <div className="flex gap-2">
            <span className="text-gray-600 font-medium text-sm">Patient:</span>
            <span className="text-gray-800 text-sm">{appointment.patientName}</span>
          </div>
        </div>
      )}

      {/* Reason */}
      {appointment.reason && (
        <div className="flex items-start gap-3">
          <ClipboardList size={18} className="text-blue-500 mt-0.5" />
          <div className="flex gap-2">
            <span className="text-gray-600 font-medium text-sm">Reason:</span>
            <span className="text-gray-800 text-sm">{appointment.reason}</span>
          </div>
        </div>
      )}

      {/* Phone */}
      <div className="flex items-center gap-3">
        <Phone size={18} className="text-blue-500" />
        <div className="flex gap-2">
          <span className="text-gray-600 font-medium text-sm">Phone:</span>
          <span className="text-gray-800 text-sm">{appointment.phone}</span>
        </div>
      </div>
    </div>
  );
}