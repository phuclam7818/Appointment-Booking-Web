"use client";

import React from "react";
import { IAppointment } from "@/types/appointment";
import AppointmentActions from "./AppointmentActions";
import AppointmentDetails from "./AppointmentDetails";
import { getStatusBadge } from "../utils/appointmentUtils";

interface Props {
  appointment: IAppointment;
  userRole?: string;
  onReschedule: (appointment: IAppointment) => void;
  onCancel: (id: string) => void;
}

export default function AppointmentCard({
  appointment,
  userRole,
  onReschedule,
  onCancel,
}: Props) {
  const statusBadge = getStatusBadge(appointment.status);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
      {/* Header with Status */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">
            {userRole === "doctor"
              ? appointment.patientName
              : appointment.doctorId?.userId?.name || "Doctor"}
          </h3>

          <AppointmentActions
            appointment={appointment}
            userRole={userRole}
            onReschedule={onReschedule}
            onCancel={onCancel}
          />

          <p className="text-gray-400 mt-1">
            Booked on {new Date(appointment.createdAt).toLocaleString("en-US")}
          </p>
        </div>
        <span
          className={`text-xs font-semibold px-3 py-1 rounded-full border ${statusBadge.color}`}
        >
          {statusBadge.text}
        </span>
      </div>

      {/* Appointment Details */}
      <AppointmentDetails appointment={appointment} userRole={userRole} />
    </div>
  );
}
