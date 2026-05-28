"use client";

import React from "react";
import { IAppointment } from "@/types/appointment";

interface Props {
  appointment: IAppointment;
  userRole?: string;
  onReschedule: (appointment: IAppointment) => void;
  onCancel: (id: string) => void;
}

export default function AppointmentActions({
  appointment,
  userRole,
  onReschedule,
  onCancel,
}: Props) {

  return (
    <div className="flex gap-2 mt-2">
      <button
        onClick={() => onReschedule(appointment)}
        className="text-md text-blue-600 hover:underline transition-colors"
      >
        Reschedule
      </button>
      <button
        onClick={() => onCancel(appointment._id)}
        className="text-md text-red-500 hover:underline transition-colors"
      >
        Cancel
      </button>
    </div>
  );
}
