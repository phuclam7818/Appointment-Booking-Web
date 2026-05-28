"use client";

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import Link from "next/link";
import {
  CalendarCheck,
  XCircle,
  Trash2,
  Eye,
  Loader2,
  Phone,
  CalendarDays,
  Clock,
  FileText,
  Search,
  Filter,
  ArrowUpDown,
} from "lucide-react";
import DeleteConfirmModal from "@/components/DeleteConfirmModal";

// --- Types ---
interface Appointment {
  _id: string;
  patientName: string;
  phone: string;
  reason: string;
  status: "confirmed" | "cancelled" | "rejected" | "rescheduled";
  slotId: {
    _id: string;
    date: string;
    time: string;
  };
}

const getStatusBadge = (status: string) => {
  const styles: Record<string, { dot: string; text: string; bg: string }> = {
    confirmed: {
      dot: "bg-emerald-500",
      text: "text-emerald-800",
      bg: "bg-emerald-50",
    },
    rejected: { dot: "bg-rose-500", text: "text-rose-800", bg: "bg-rose-50" },
    cancelled: {
      dot: "bg-slate-400",
      text: "text-slate-800",
      bg: "bg-slate-100",
    },
    rescheduled: { dot: "bg-sky-500", text: "text-sky-800", bg: "bg-sky-50" },
  };
  const style = styles[status] || styles.cancelled;

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border border-current/10 ${style.bg} ${style.text} w-fit`}
    >
      <span className={`size-2 rounded-full ${style.dot}`} />
      <span className="text-[10px] font-bold uppercase tracking-widest">
        {status}
      </span>
    </div>
  );
};

const AvatarPlaceholder = ({ name }: { name: string }) => {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  return (
    <div className="size-11 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-sm flex-shrink-0">
      {initials}
    </div>
  );
};

export default function DoctorManagementPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"date-asc" | "date-desc" | "name">(
    "date-asc",
  );
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    id: "",
    patientName: "",
    isDeleting: false,
  });

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/doctor/appointments");
      const data = await res.json();
      if (data.success) setAppointments(data.data);
    } catch (error) {
      toast.error("Failed to load appointments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleDeleteRecord = async () => {
    if (!deleteModal.id) return;
    setDeleteModal((prev) => ({ ...prev, isDeleting: true }));
    try {
      const res = await fetch(`/api/appointments/${deleteModal.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success("Record deleted");
        setAppointments((prev) =>
          prev.filter((apt) => apt._id !== deleteModal.id),
        );
        setDeleteModal({
          isOpen: false,
          id: "",
          patientName: "",
          isDeleting: false,
        });
      }
    } catch (error) {
      toast.error("Connection error");
    } finally {
      setDeleteModal((prev) => ({ ...prev, isDeleting: false }));
    }
  };

  const handleStatusUpdate = async (id: string, newStatus: string) => {
    if (!confirm(`Confirm change status to ${newStatus}?`)) return;
    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        toast.success("Updated");
        fetchAppointments();
      }
    } catch (error) {
      toast.error("Update failed");
    }
  };

  // Filter and sort logic
  const filteredAppointments = appointments
    .filter((apt) => {
      // Search filter
      const matchesSearch =
        searchTerm === "" ||
        apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.phone.includes(searchTerm);

      // Status filter
      const matchesStatus =
        statusFilter === "all" || apt.status === statusFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === "name") {
        return a.patientName.localeCompare(b.patientName);
      } else if (sortBy === "date-asc") {
        const dateA = new Date(`${a.slotId?.date} ${a.slotId?.time}`);
        const dateB = new Date(`${b.slotId?.date} ${b.slotId?.time}`);
        return dateA.getTime() - dateB.getTime();
      } else if (sortBy === "date-desc") {
        const dateA = new Date(`${a.slotId?.date} ${a.slotId?.time}`);
        const dateB = new Date(`${b.slotId?.date} ${b.slotId?.time}`);
        return dateB.getTime() - dateA.getTime();
      }
      return 0;
    });

  if (loading)
    return (
      <div className="flex h-screen w-full items-center justify-center bg-gray-50">
        <Loader2 className="animate-spin text-blue-600" size={32} />
      </div>
    );

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-10">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              APPOINTMENT MANAGEMENT
            </h1>
            <p className="text-slate-500 text-sm">
              Manage appointments and patient status
            </p>
          </div>
          <div className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg shadow-blue-200">
            Total: {appointments.length}
          </div>
        </header>

        {/* Search, Filter & Sort Bar */}
        <div className="mb-8 space-y-4">
          {/* Search Input */}
          <div className="relative">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search by patient name or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700"
            />
          </div>

          {/* Filter & Sort Controls */}
          <div className="flex flex-col md:flex-row gap-4 items-center md:items-end">
            {/* Status Filter */}
            <div className="flex-1 w-full">
              <label className="text-xs font-semibold text-slate-500 mb-2 block uppercase tracking-wider">
                <Filter size={14} className="inline mr-1" />
                Filter by Status
              </label>
              <div className="flex gap-2 flex-wrap">
                {[
                  "all",
                  "confirmed",
                  "rejected",
                  "cancelled",
                  "rescheduled",
                ].map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all ${
                      statusFilter === status
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {status === "all" ? "All Status" : status}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort Options */}
            <div className="flex-1 w-full">
              <label className="text-xs font-semibold text-slate-500 mb-2 block uppercase tracking-wider">
                <ArrowUpDown size={14} className="inline mr-1" />
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "date-asc" | "date-desc" | "name")
                }
                className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 font-medium"
              >
                <option value="date-asc">Earliest Date</option>
                <option value="date-desc">Latest Date</option>
                <option value="name">Patient Name (A-Z)</option>
              </select>
            </div>

            {/* Results Count */}
            <div className="text-sm font-semibold text-slate-600">
              {filteredAppointments.length} of {appointments.length}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {filteredAppointments.length > 0 ? (
            filteredAppointments.map((apt) => (
              <div
                key={apt._id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {/* Desktop Grid Layout */}
                <div className="hidden md:grid grid-cols-12 items-center gap-6">
                  {/* Cột 1: Patient (3/12) */}
                  <div className="col-span-3 flex items-center gap-3 border-r border-slate-100 pr-4">
                    <AvatarPlaceholder name={apt.patientName} />
                    <div className="overflow-hidden">
                      <h3 className="font-bold text-slate-900 truncate">
                        {apt.patientName}
                      </h3>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <Phone size={12} /> {apt.phone}
                      </p>
                    </div>
                  </div>

                  {/* Cột 2: Schedule (3/12) */}
                  <div className="col-span-3 border-r border-slate-100 pr-4">
                    <div className="flex items-center gap-2 text-slate-700 mb-1">
                      <CalendarDays size={16} className="text-blue-500" />
                      <span className="text-sm font-semibold">
                        {apt.slotId?.date}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500">
                      <Clock size={16} className="text-blue-500" />
                      <span className="text-sm font-medium">
                        {apt.slotId?.time}
                      </span>
                    </div>
                  </div>

                  {/* Cột 3: Reason & Status (4/12) */}
                  <div className="col-span-4 flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <FileText size={14} className="text-slate-400" />
                      <p className="text-sm text-slate-600 truncate italic">
                        "{apt.reason}"
                      </p>
                    </div>
                    {getStatusBadge(apt.status)}
                  </div>

                  {/* Cột 4: Actions (2/12) */}
                  <div className="col-span-2 flex justify-end items-center gap-2">
                    <Link
                      href={`/dashboard/appointment-management/${apt._id}`}
                      className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors"
                      title="Chi tiết"
                    >
                      View detail
                    </Link>
                    <button
                      onClick={() => handleStatusUpdate(apt._id, "rejected")}
                      className="p-2.5 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-xl transition-colors"
                      title="Từ chối"
                    >
                      <XCircle size={20} />
                    </button>
                    <button
                      onClick={() =>
                        setDeleteModal({
                          isOpen: true,
                          id: apt._id,
                          patientName: apt.patientName,
                          isDeleting: false,
                        })
                      }
                      className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                      title="Xóa"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>

                {/* Mobile View (Giữ nguyên flex-col nhưng gọn hơn) */}
                <div className="md:hidden space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <AvatarPlaceholder name={apt.patientName} />
                      <div>
                        <h3 className="font-bold text-slate-900">
                          {apt.patientName}
                        </h3>
                        <p className="text-xs text-slate-500">{apt.phone}</p>
                      </div>
                    </div>
                    {getStatusBadge(apt.status)}
                  </div>
                  <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-xl text-sm font-semibold">
                    <div className="flex items-center gap-2 text-blue-600">
                      <CalendarDays size={14} /> {apt.slotId?.date}
                    </div>
                    <div className="flex items-center gap-2 text-blue-600">
                      <Clock size={14} /> {apt.slotId?.time}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/dashboard/appointment-management/${apt._id}`}
                      className="flex-1 bg-slate-100 text-slate-600 py-2 rounded-lg text-center text-sm font-bold"
                    >
                      Details
                    </Link>
                    <button
                      onClick={() =>
                        setDeleteModal({
                          ...deleteModal,
                          isOpen: true,
                          id: apt._id,
                        })
                      }
                      className="flex-1 bg-red-50 text-red-600 py-2 rounded-lg text-sm font-bold"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-20 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200">
              <CalendarCheck
                className="mx-auto text-slate-200 mb-4"
                size={64}
              />
              <p className="text-slate-500 font-medium">
                There is no appointment.
              </p>
            </div>
          )}
        </div>
      </div>

      <DeleteConfirmModal
        isOpen={deleteModal.isOpen}
        loading={deleteModal.isDeleting}
        title={deleteModal.patientName}
        onClose={() => setDeleteModal((prev) => ({ ...prev, isOpen: false }))}
        onConfirm={handleDeleteRecord}
      />
    </div>
  );
}
