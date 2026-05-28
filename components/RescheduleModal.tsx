"use client";

import React, { useState } from "react";
import { IAppointment, ISlot } from "@/types/appointment";

interface Props {
  appointment: IAppointment;
  availableSlots: ISlot[];
  slotsLoading: boolean;
  onClose: () => void;
  onConfirm: () => void;
  selectedSlot: ISlot | null;
  setSelectedSlot: (slot: ISlot | null) => void;
  rescheduling: boolean;
}

export default function RescheduleModal({
  appointment,
  availableSlots,
  slotsLoading,
  onClose,
  onConfirm,
  selectedSlot,
  setSelectedSlot,
  rescheduling,
}: Props) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-2xl">
        <h2 className="text-xl font-bold mb-4 text-gray-800">
          Reschedule Appointment
        </h2>

        <div className="mb-4 p-3 bg-blue-50 rounded-lg text-sm text-blue-800">
          Current:{" "}
          <span className="font-semibold">
            {appointment.slotId.date} - {appointment.slotId.time}
          </span>
        </div>

        <div className="max-h-60 overflow-y-auto mb-6 grid grid-cols-1 gap-2">
          {slotsLoading ? (
            <p className="text-center py-4 text-gray-500">
              Loading available slots...
            </p>
          ) : availableSlots.length === 0 ? (
            <p className="text-center py-4 text-gray-500">No available slots</p>
          ) : (
            availableSlots.map((slot) => (
              <button
                key={slot._id}
                onClick={() => setSelectedSlot(slot)}
                className={`p-3 rounded-lg border-2 text-left transition-all ${
                  selectedSlot?._id === slot._id
                    ? "border-blue-600 bg-blue-50 text-blue-700"
                    : "border-gray-100 hover:border-blue-200"
                }`}
              >
                <div className="font-bold">{slot.date}</div>
                <div className="text-sm opacity-80">{slot.time}</div>
              </button>
            ))
          )}
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            disabled={rescheduling}
            className="flex-1 px-4 py-2 text-gray-600 font-medium disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={!selectedSlot || rescheduling}
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium disabled:bg-gray-300 transition-colors"
          >
            {rescheduling ? "Saving..." : "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
}
