"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  Calendar,
  Clock,
  FileText,
  CheckCircle,
  XCircle,
  Loader2,
  Briefcase,
  Star,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface DoctorInfo {
  _id: string;
  userId: {
    name: string;
    email: string;
    phone?: string;
    avatar?: string;
  };
  specialtyId: {
    name: string;
  };
  experience?: number;
  bio?: string;
  rating: {
    average: number;
    count: number;
  };
}

interface PatientInfo {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
}

interface SlotInfo {
  _id: string;
  date: string;
  time: string;
}

interface AppointmentDetail {
  _id: string;
  doctorId: DoctorInfo;
  patientId: PatientInfo;
  slotId: SlotInfo;
  patientName: string;
  phone: string;
  reason: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export default function AppointmentDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [appointment, setAppointment] = useState<AppointmentDetail | null>(
    null,
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await fetch(`/api/appointments/${id}`);
        const data = await res.json();
        if (data.success) {
          setAppointment(data.data);
        } else {
          toast.error("Appointment not found");
        }
      } catch (error) {
        console.error("Error fetching appointment:", error);
        toast.error("Connection error");
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchDetail();
  }, [id]);

  const updateStatus = async (newStatus: string) => {
    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        toast.success(`Status updated`);
        setAppointment((prev) =>
          prev ? { ...prev, status: newStatus } : null,
        );
      } else {
        toast.error("Update failed");
      }
    } catch (error) {
      toast.error("Update failed");
    }
  };

  if (loading)
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );

  if (!appointment)
    return <div className="p-10 text-center text-gray-500">No data found</div>;

  const doctor = appointment.doctorId;
  const patient = appointment.patientId;
  const slot = appointment.slotId;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusLabel = (status: string) => {
    const labels: { [key: string]: string } = {
      confirmed: "Confirmed",
      cancelled: "Cancelled",
      completed: "Completed",
      pending: "Pending",
    };
    return labels[status] || status;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        {/* Back Button */}
        <Link
          href="/dashboard/appointment-management"
          className="flex items-center text-gray-600 hover:text-blue-600 mb-6 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to List
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-2">
                  Appointment Details
                </h2>
                <p className="opacity-80 text-sm">ID: {appointment._id}</p>
              </div>
              <span
                className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(appointment.status)}`}
              >
                {getStatusLabel(appointment.status)}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 space-y-8">
            {/* Doctor Info */}
            <section>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center">
                <Briefcase size={16} className="mr-2" /> Doctor Information
              </h3>
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100">
                <div className="flex items-start gap-6">
                  {doctor?.userId?.avatar && (
                    <Image
                      src={doctor.userId.avatar}
                      alt={doctor.userId.name}
                      width={100}
                      height={100}
                      className="rounded-full object-cover w-24 h-24"
                    />
                  )}
                  <div className="flex-1">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-gray-500 text-xs font-semibold">
                          Full Name
                        </p>
                        <p className="font-bold text-lg text-gray-800">
                          {doctor?.userId?.name}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs font-semibold">
                          Specialty
                        </p>
                        <p className="font-semibold text-gray-800">
                          {doctor?.specialtyId?.name}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs font-semibold">
                          Email
                        </p>
                        <p className="text-gray-700 flex items-center">
                          <Mail size={14} className="mr-2 text-blue-500" />
                          {doctor?.userId?.email}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs font-semibold">
                          Experience
                        </p>
                        <p className="font-semibold text-gray-800">
                          {doctor?.experience || "N/A"} years
                        </p>
                      </div>
                      {doctor?.userId?.phone && (
                        <div>
                          <p className="text-gray-500 text-xs font-semibold">
                            Phone
                          </p>
                          <p className="text-gray-700 flex items-center">
                            <Phone size={14} className="mr-2 text-blue-500" />
                            {doctor.userId.phone}
                          </p>
                        </div>
                      )}
                      {doctor?.rating && (
                        <div>
                          <p className="text-gray-500 text-xs font-semibold">
                            Rating
                          </p>
                          <p className="font-semibold text-gray-800 flex items-center">
                            <Star
                              size={14}
                              className="mr-2 text-yellow-500 fill-yellow-500"
                            />
                            {doctor.rating.average.toFixed(1)} (
                            {doctor.rating.count} ratings)
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <hr className="border-gray-100" />

            {/* Patient Info */}
            <section>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center">
                <User size={16} className="mr-2" /> Patient Information
              </h3>
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl border border-green-100">
                <div className="flex items-start gap-6">
                  {patient?.avatar && (
                    <Image
                      src={patient.avatar}
                      alt={patient.name}
                      width={100}
                      height={100}
                      className="rounded-full object-cover w-24 h-24"
                    />
                  )}
                  <div className="flex-1">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-gray-500 text-xs font-semibold">
                          Full Name
                        </p>
                        <p className="font-bold text-lg text-gray-800">
                          {patient?.name || appointment.patientName}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs font-semibold">
                          Email
                        </p>
                        <p className="text-gray-700 flex items-center">
                          <Mail size={14} className="mr-2 text-green-500" />
                          {patient?.email || "N/A"}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs font-semibold">
                          Phone
                        </p>
                        <p className="text-gray-700 flex items-center">
                          <Phone size={14} className="mr-2 text-green-500" />
                          {patient?.phone || appointment.phone}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <hr className="border-gray-100" />

            {/* Schedule Info */}
            <section>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center">
                <Calendar size={16} className="mr-2" /> Schedule
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl border border-purple-100">
                <div className="flex items-center">
                  <div className="bg-purple-600 p-3 rounded-lg mr-4">
                    <Calendar className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs font-semibold">Date</p>
                    <p className="font-bold text-lg text-gray-800">
                      {slot?.date}
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-purple-600 p-3 rounded-lg mr-4">
                    <Clock className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs font-semibold">Time</p>
                    <p className="font-bold text-lg text-gray-800">
                      {slot?.time}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <hr className="border-gray-100" />

            {/* Reason */}
            <section>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center">
                <FileText size={16} className="mr-2" /> Reason
              </h3>
              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-xl text-gray-700 border border-yellow-100 border-l-4">
                <p className="text-base">
                  {appointment.reason || "No detailed description"}
                </p>
              </div>
            </section>

            <hr className="border-gray-100" />

            {/* Metadata */}
            <section className="bg-gray-50 p-4 rounded-lg text-sm text-gray-600">
              <div className="flex justify-between flex-wrap gap-2">
                <span>
                  Created: {new Date(appointment.createdAt).toLocaleString()}
                </span>
                <span>
                  Updated: {new Date(appointment.updatedAt).toLocaleString()}
                </span>
              </div>
            </section>

            {/* Actions */}
            <div className="pt-6 flex flex-wrap gap-4">
              {appointment.status !== "confirmed" && (
                <button
                  onClick={() => updateStatus("confirmed")}
                  className="flex-1 min-w-48 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-green-200"
                >
                  <CheckCircle size={20} /> Confirm Appointment
                </button>
              )}

              {appointment.status !== "cancelled" && (
                <button
                  onClick={() => updateStatus("cancelled")}
                  className="flex-1 min-w-48 flex items-center justify-center gap-2 bg-white border-2 border-red-100 text-red-600 hover:bg-red-50 py-3 rounded-xl font-bold transition-all"
                >
                  <XCircle size={20} /> Reject/Cancel
                </button>
              )}

              {appointment.status === "confirmed" && (
                <button
                  onClick={() => updateStatus("completed")}
                  className="flex-1 min-w-48 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-200"
                >
                  <CheckCircle size={20} /> Mark as Completed
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
