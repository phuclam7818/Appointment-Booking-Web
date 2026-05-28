"use client";

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";

export default function TimelinePage() {
  const [slots, setSlots] = useState([]);
  const [date, setDate] = useState("");
  const [timeInput, setTimeInput] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchSlots = async () => {
    try {
      const res = await fetch("/api/doctors/my-slots");
      const data = await res.json();
      if (data.success) {
        setSlots(data.data || []);
      }
    } catch (error) {
      toast.error("Error fetching slots");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSlots();
  }, []);

  const toMinutes = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m;
  };

  const createSlots = async () => {
    if (!date || !timeInput) {
      toast.error("Please fill in both date and times");
      return;
    }
    const times = timeInput.split(",").map((t) => t.trim());

    // Validate format
    const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;
    for (const t of times) {
      if (!timeRegex.test(t)) {
        toast.error(`Invalid time format: ${t}. Use HH:MM`);
        return;
      }
    }

    // Check 45-minute gap between new times
    const sorted = [...times].sort();
    for (let i = 1; i < sorted.length; i++) {
      if (toMinutes(sorted[i]) - toMinutes(sorted[i - 1]) < 45) {
        toast.error(`"${sorted[i - 1]}" and "${sorted[i]}" are less than 45 minutes apart`);
        return;
      }
    }

    // Check 45-minute gap against existing slots on the same day
    const existingOnDay: string[] = (slots as any[])
    .filter((s: any) => s.date === date)
    .map((s: any) => s.time);

    for (const newTime of times) {
      for (const existing of existingOnDay) {
        if (Math.abs(toMinutes(newTime) - toMinutes(existing)) < 45) {
          toast.error(`"${newTime}" is less than 45 minutes from existing slot "${existing}"`);
          return;
        }
      }
    }


    try {
      const res = await fetch("/api/doctors/my-slots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date, times }),
      });

      const data = await res.json();
      if (data.success) {
        toast.success("Slots added successfully");
        setTimeInput("");
        fetchSlots();
      } else {
        toast.error(`${data.message} — Please try again.`);
      }
    } catch (error) {
      toast.error("Failed to create slots");
    }
  };

  const toggleSlot = async (slotId: string, currentStatus: boolean) => {
    try {
      const res = await fetch(`/api/appointments/${slotId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isBooked: !currentStatus }),
      });

      if (res.ok) {
        fetchSlots();
      }
    } catch (error) {
      toast.error("Update failed");
    }
  };

  // --- NEW REMOVE FUNCTION ---
  const removeSlot = async (slotId: string) => {
    if (!confirm("Are you sure you want to delete this slot?")) return;

    try {
      const res = await fetch(`/api/doctors/my-slots?slotId=${slotId}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (data.success) {
        toast.success("Slot removed successfully");
        fetchSlots();
      } else {
        toast.error(data.message || "Failed to remove slot");
      }
    } catch (error) {
      toast.error("Error removing slot");
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Schedule Management
      </h2>

      {/* CREATE SLOT FORM */}
      <div className="mb-8 p-6 bg-white border rounded-xl shadow-sm">
        <h3 className="font-semibold mb-4 text-gray-700">
          Create New Time Slots
        </h3>
        <div className="flex flex-wrap gap-4 items-end">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-500">
              Select Day of Week
            </label>
            <select
              className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none bg-white min-w-[150px] text-gray-700"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            >
              <option value="">-- Select Day --</option>
              <option value="Monday">Monday</option>
              <option value="Tuesday">Tuesday</option>
              <option value="Wednesday">Wednesday</option>
              <option value="Thursday">Thursday</option>
              <option value="Friday">Friday</option>
              <option value="Saturday">Saturday</option>
              <option value="Sunday">Sunday</option>
            </select>
          </div>

          <div className="flex flex-col gap-1 flex-grow">
            <label className="text-xs font-medium text-gray-500">
              Times (comma separated)
            </label>
            <input
              type="text"
              placeholder="e.g. 09:00, 10:30, 14:00"
              className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none text-gray-700"
              value={timeInput}
              onChange={(e) => setTimeInput(e.target.value)}
            />
          </div>

          <button
            onClick={createSlots}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Add Slots
          </button>
        </div>
      </div>

      {/* SLOT DISPLAY LIST */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {loading ? (
          <p className="text-gray-500">Loading slots...</p>
        ) : slots.length === 0 ? (
          <p className="col-span-full text-gray-400 italic">
            No slots created yet.
          </p>
        ) : (
          slots.map((slot: any) => (
            <div
              key={slot._id}
              className={`p-4 border rounded-xl transition-all relative group ${
                slot.isBooked
                  ? "bg-red-50 border-red-200"
                  : "bg-emerald-50 border-emerald-200"
              }`}
            >
              {/* REMOVE BUTTON (TOP RIGHT) */}
              <button
                onClick={() => removeSlot(slot._id)}
                className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition-colors"
                title="Remove Slot"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l18 18"
                  />
                </svg>
              </button>

              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                {slot.date}
              </p>
              <p className="text-lg font-bold text-gray-800">{slot.time}</p>

              <button
                onClick={() => toggleSlot(slot._id, slot.isBooked)}
                className={`mt-3 w-full text-xs py-1.5 rounded-lg font-bold transition-colors shadow-sm ${
                  slot.isBooked
                    ? "bg-red-600 hover:bg-red-700 text-white"
                    : "bg-gray-800 hover:bg-black text-white"
                }`}
              >
                {slot.isBooked ? "Unblock Slot" : "Block Slot"}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
