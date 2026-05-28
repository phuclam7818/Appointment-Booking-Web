"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import RescheduleModal from "@/components/RescheduleModal";
import AppointmentFilter from "@/components/AppointmentFilter";
import AppointmentCard from "@/components/AppointmentCard";
import { IAppointment, ISlot, FilterOptions } from "@/types/appointment";
import { useFilteredAppointments } from "@/hooks/useFilteredAppointments";

export default function AppointmentsPage() {
  const { data: session, status } = useSession();
  const [appointments, setAppointments] = useState<IAppointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [availableSlots, setAvailableSlots] = useState<ISlot[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<ISlot | null>(null);
  const [rescheduling, setRescheduling] = useState(false);
  const [selectedAppointment, setSelectedAppointment] =
    useState<IAppointment | null>(null);

  const userRole = (session?.user as any)?.role;

  // Filter state
  const [filters, setFilters] = useState<FilterOptions>({
    searchQuery: "",
    selectedStatus: "all",
    sortBy: "newest",
  });

  // Get filtered and sorted appointments
  const filteredAppointments = useFilteredAppointments(appointments, filters);

  useEffect(() => {
    if (status === "unauthenticated") {
      window.location.href = "/login";
      return;
    }

    if (status === "authenticated") {
      fetchAppointments();
    }
  }, [status]);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/appointments");
      const data = await res.json();

      if (data.success) {
        setAppointments(data.data);
        setError(null);
      } else {
        setError(data.message || "Unable to load appointments");
        setAppointments([]);
      }
    } catch (err) {
      console.error("Error fetching appointments:", err);
      setError("System error");
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchAvailableSlots = async (doctorId: string) => {
    try {
      setSlotsLoading(true);
      const res = await fetch(`/api/slots?doctorId=${doctorId}&limit=30`);
      const data = await res.json();

      if (data.success) {
        setAvailableSlots(data.data);
      } else {
        alert("Failed to fetch available slots");
      }
    } catch (err) {
      console.error("Error fetching slots:", err);
      alert("Error loading available slots");
    } finally {
      setSlotsLoading(false);
    }
  };

  const handleCancel = async (id: string) => {
    if (!confirm("Are you sure you want to cancel this appointment?")) return;

    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: "cancelled" }),
        credentials: "include",
      });

      // --- ĐOẠN FIX Ở ĐÂY ---
      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        alert("Server error (không nhận được dữ liệu JSON)");
      }

      const data = await res.json();

      if (data.success) {
        setAppointments((prev) =>
          prev.map((a) => (a._id === id ? { ...a, status: "cancelled" } : a)),
        );
        setTimeout(() => alert("Appointment cancelled successfully"), 100);
      } else {
        alert(data.message || "Failed to cancel appointment");
      }
    } catch (err) {
      console.error("Error cancelling appointment:", err);
      alert("Error cancelling appointment");
    }
  };

  const handleRescheduleClick = (appointment: IAppointment) => {
    setSelectedAppointment(appointment);
    fetchAvailableSlots(appointment.doctorId._id);
  };

  const handleConfirmReschedule = async () => {
    if (!selectedSlot || !selectedAppointment || rescheduling) return;

    try {
      setRescheduling(true);
      const res = await fetch(`/api/appointments/${selectedAppointment._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newSlotId: selectedSlot._id }),
        credentials: "include",
      });

      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
alert(`Server trả về lỗi HTML (Có thể do sai Route API)`); return;      }

      const data = await res.json();

      if (data.success) {
        setAppointments((prev) =>
          prev.map((app) =>
            app._id === selectedAppointment._id
              ? { ...app, slotId: selectedSlot, status: "rescheduled" as any } // Thêm "as any" để bỏ qua kiểm tra type nghiêm ngặt của TS ở đây
              : app,
          ),
        );
        setSelectedSlot(null);
        setSelectedAppointment(null);
        setTimeout(() => alert("Appointment rescheduled successfully!"), 100);
      } else {
        alert(data.message || "Failed to reschedule");
      }
    } catch (err: any) {
      console.error("Lỗi thực tế:", err);
      alert(err.message || "Error rescheduling appointment");
    } finally {
      setRescheduling(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="h-32 bg-gray-200 rounded"></div>
          <div className="h-32 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-300 text-red-700 p-4 rounded-lg">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">My Appointments</h1>

      {/* Filter Component */}
      <AppointmentFilter filters={filters} onFilterChange={setFilters} />

      {/* No Appointments State */}
      {appointments.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
          <p className="text-gray-600 text-lg font-medium">
            You have no appointments yet
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Book an appointment with a doctor today
          </p>
        </div>
      ) : filteredAppointments.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
          <p className="text-gray-600 text-lg font-medium">
            No matching appointments found
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Try adjusting your filters or search query
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredAppointments.map((appointment) => (
            <AppointmentCard
              key={appointment._id}
              appointment={appointment}
              userRole={userRole}
              onReschedule={handleRescheduleClick}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}

      {/* Reschedule Modal */}
      {selectedAppointment && (
        <RescheduleModal
          appointment={selectedAppointment}
          availableSlots={availableSlots}
          slotsLoading={slotsLoading}
          onClose={() => {
            setSelectedAppointment(null);
            setSelectedSlot(null);
            setAvailableSlots([]);
          }}
          onConfirm={handleConfirmReschedule}
          selectedSlot={selectedSlot}
          setSelectedSlot={setSelectedSlot}
          rescheduling={rescheduling}
        />
      )}
    </div>
  );
}
