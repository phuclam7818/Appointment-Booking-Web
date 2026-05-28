"use client";

import { FormEvent, useState } from "react";
import {
  User,
  Phone,
  ClipboardList,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

type BookingStatus = null | "loading" | "success" | "error";

interface DoctorSummary {
  id: string;
  name: string;
  avatar?: string;
  specialty?: string;
}

interface Slot {
  _id: string;
  date: string;
  time: string;
  isBooked: boolean;
}

interface BookingFormProps {
  doctor: DoctorSummary;
  slots: Slot[];
}

export default function BookingForm({ doctor, slots }: BookingFormProps) {
  const [form, setForm] = useState({
    patientName: "",
    phone: "",
    slotId: "",
    reason: "",
  });
  const [status, setStatus] = useState<BookingStatus>(null);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    const selectedSlot = slots.find((s) => s._id === form.slotId);
    if (!selectedSlot) {
      setStatus("error");
      setMessage("Please select a valid slot");
      return;
    }

    const res = await fetch("/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        patientName: form.patientName,
        phone: form.phone,
        date: selectedSlot.date,
        time: selectedSlot.time,
        doctorId: doctor.id,
        doctorName: doctor.name,
        slotId: form.slotId,
        reason: form.reason,
      }),
    });

    const data = await res.json();
    if (data.success) {
      setStatus("success");
      setMessage(data.message);
      setForm({ patientName: "", phone: "", slotId: "", reason: "" });
    } else {
      setStatus("error");
      setMessage(data.message || "An error occurred");
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl shadow-blue-900/5 overflow-hidden border border-gray-100">
      {/* Doctor Summary Header */}
      <div className="bg-gray-900 p-6 text-white">
        <div className="flex items-center gap-5">
          <div>
            <span className="text-blue-100 text-xs font-bold uppercase tracking-widest">
              Booking Appointment with
            </span>
            <h1 className="text-2xl font-bold mt-1">{doctor.name}</h1>
          </div>
        </div>
      </div>

      <div className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Status Messages */}
          {status === "success" && (
            <div className="animate-in fade-in zoom-in duration-300 bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3">
              <CheckCircle2 className="text-emerald-500 shrink-0" />
              <div className="text-sm">
                <p className="font-bold uppercase tracking-tight">Success!</p>
                <p>{message}</p>
              </div>
            </div>
          )}
          {status === "error" && (
            <div className="animate-in slide-in-from-top-2 duration-300 bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-2xl flex items-center gap-3">
              <AlertCircle className="text-rose-500 shrink-0" />
              <div className="text-sm">
                <p className="font-bold uppercase tracking-tight">Oops!</p>
                <p>{message}</p>
              </div>
            </div>
          )}

          {/* Personal Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase flex items-center gap-2 ml-1">
                <User size={14} /> Full Name
              </label>
              <input
                required
                value={form.patientName}
                onChange={(e) =>
                  setForm({ ...form, patientName: e.target.value })
                }
                className="w-full bg-gray-50 border-2 border-transparent rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                placeholder="Ex: John Doe"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase flex items-center gap-2 ml-1">
                <Phone size={14} /> Phone Number
              </label>
              <input
                required
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full bg-gray-50 border-2 border-transparent rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                placeholder="Ex: 0901234567"
              />
            </div>
          </div>

          {/* Reason Section */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase flex items-center gap-2 ml-1">
              <ClipboardList size={14} /> Reason for Visit
            </label>
            <textarea
              value={form.reason}
              onChange={(e) => setForm({ ...form, reason: e.target.value })}
              className="w-full bg-gray-50 border-2 border-transparent rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all outline-none min-h-[100px] resize-none"
              placeholder="Describe your symptoms..."
            />
          </div>

          {/* Slot Selection */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-500 uppercase flex items-center gap-2 ml-1">
              <Calendar size={14} /> Select Appointment Slot
            </label>

            {slots.length === 0 ? (
              <div className="p-8 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 text-center">
                <p className="text-gray-400 text-sm italic">
                  No slots currently available.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {slots.map((slot) => (
                  <button
                    key={slot._id}
                    type="button"
                    disabled={slot.isBooked}
                    onClick={() => setForm({ ...form, slotId: slot._id })}
                    className={`relative p-4 rounded-2xl border-2 text-left transition-all duration-200 overflow-hidden group ${
                      slot.isBooked
                        ? "bg-gray-50 border-gray-100 cursor-not-allowed"
                        : form.slotId === slot._id
                          ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200 scale-[1.02]"
                          : "bg-white border-gray-100 hover:border-blue-200 hover:shadow-md text-gray-700"
                    }`}
                  >
                    <p
                      className={`text-[10px] font-bold uppercase tracking-tighter ${form.slotId === slot._id ? "text-blue-100" : "text-blue-600"}`}
                    >
                      {slot.date}
                    </p>
                    <p className="text-base font-bold mt-0.5">{slot.time}</p>
                    {slot.isBooked && (
                      <span className="absolute top-0 right-0 bg-gray-200 text-gray-500 text-[8px] font-black px-2 py-1 rounded-bl-lg">
                        FULL
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={
              status === "loading" || slots.length === 0 || !form.slotId
            }
            className="group relative w-full overflow-hidden bg-gray-900 text-white py-4 rounded-2xl font-bold text-sm transition-all duration-300 hover:bg-blue-600 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed shadow-xl hover:shadow-blue-200"
          >
            <div className="relative z-10 flex items-center justify-center gap-2">
              {status === "loading" ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  Processing...
                </>
              ) : slots.length === 0 ? (
                "Not Available"
              ) : !form.slotId ? (
                "Choose a Time Above"
              ) : (
                <>
                  <CheckCircle2 size={18} />
                  Confirm My Appointment
                </>
              )}
            </div>
          </button>
        </form>
      </div>
    </div>
  );
}
