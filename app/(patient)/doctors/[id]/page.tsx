'use client'

import React, { useState, useEffect, use } from "react";
import Link from "next/link";
import { 
  ChevronLeft, 
  Star, 
  Award, 
  CalendarCheck, 
  CheckCircle2, 
  Phone, 
  User, 
  Stethoscope,
  Info,
  Clock
} from "lucide-react";
import BookingForm from "@/components/BookingForm";

interface Doctor {
  _id: string;
  userId?: {
    name: string;
  };
  specialtyId?: {
    name: string;
  };
  avatar?: string;
  experience?: number;
  rating?: {
    average: number;
  };
  bio?: string;
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function DoctorDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch directly by ID
        const res = await fetch(`/api/doctors/${id}`);
        const result = await res.json();

        if (result.success) {
          setDoctor(result.data);
        } else {
          setError(result.message || "Doctor not found");
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Failed to load doctor information");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchDoctor();
    }
  }, [id]);

  // Fetch available slots for this doctor
  useEffect(() => {
  const fetchSlots = async () => {
    if (!doctor?._id) return;

    try {
      setSlotsLoading(true);
      // Gọi API lấy slot của đúng Doctor ID
      const res = await fetch(`/api/slots?doctorId=${doctor._id}`);
      const data = await res.json();

      if (data.success && data.data) {
        // (Mặc dù API đã lọc nhưng lọc lại ở Client cho chắc cú)
        const availableSlots = data.data.filter((s: any) => 
          s.doctorId === doctor._id && s.isBooked === false
        );

        const dayOrder: Record<string, number> = { 
          "Monday": 1, "Tuesday": 2, "Wednesday": 3, 
          "Thursday": 4, "Friday": 5, "Saturday": 6, "Sunday": 7 
        };
        
        const sortedSlots = availableSlots.sort((a: any, b: any) => {
          if (dayOrder[a.date] !== dayOrder[b.date]) {
            return dayOrder[a.date] - dayOrder[b.date];
          }
          return a.time.localeCompare(b.time);
        });

        setSlots(sortedSlots);
      } else {
        setSlots([]);
      }
    } catch (err) {
      console.error("Failed to fetch slots:", err);
      setSlots([]);
    } finally {
      setSlotsLoading(false);
    }
  };

  fetchSlots();
}, [doctor?._id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-40 bg-gray-200 rounded-lg"></div>
          <div className="h-96 bg-gray-200 rounded-lg"></div>
        </div>
      </div>
    );
  }

  if (error || !doctor) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-300 text-red-700 p-4 rounded-lg">
          {error || "Doctor not found"}
        </div>
        <Link
          href="/doctors"
          className="text-blue-600 hover:underline mt-4 inline-block"
        >
          ← Back to doctors
        </Link>
      </div>
    );
  }

  const doctorName = doctor.userId?.name || "Unknown";
  const specialty = doctor.specialtyId?.name || "General";
  const avatar = doctor.avatar || "/default-avatar.png";
  const experience = doctor.experience || 0;
  const rating = doctor.rating?.average || 0;
  const bio =
    doctor.bio ||
    "Professional healthcare provider with years of experience in patient care.";

  return (
    <main className="min-h-screen bg-slate-50/50 py-10">
      <div className="max-w-6xl mx-auto px-4">
        {/* Navigation */}
        <Link
          href="/doctors"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors font-medium mb-8 group"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Back to Doctors
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* LEFT COLUMN: Profile Card */}
          <aside className="lg:col-span-1 sticky top-8">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
              {/* Profile Header */}
              <div className="relative h-32 bg-gray-900">
                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
                  <div className="relative">
                    <img
                      src={avatar}
                      alt={doctorName}
                      className="w-24 h-24 rounded-2xl border-4 border-white shadow-xl object-cover bg-white"
                    />
                    <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full" />
                  </div>
                </div>
              </div>

              <div className="pt-16 pb-8 px-6 text-center">
                <h1 className="text-2xl font-bold text-slate-900 leading-tight">{doctorName}</h1>
                <div className="flex items-center justify-center gap-1.5 mt-1 text-blue-600 font-semibold tracking-wide uppercase text-xs">
                  <Stethoscope className="w-3.5 h-3.5" />
                  {specialty}
                </div>

                {/* Quick Stats Grid */}
                <div className="grid grid-cols-2 gap-3 mt-8">
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <div className="flex items-center justify-center text-amber-500 mb-1">
                      <Star className="w-4 h-4 fill-current mr-1" />
                      <span className="font-bold text-slate-900">{doctor.rating?.average?.toFixed(1) || "5.0"}</span>
                    </div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Rating</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <div className="flex items-center justify-center text-blue-600 mb-1">
                      <Award className="w-4 h-4 mr-1" />
                      <span className="font-bold text-slate-900">{doctor.experience}+ yrs</span>
                    </div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Exp.</p>
                  </div>
                </div>

                {/* Bio Section */}
                <div className="mt-8 text-left">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                    <Info className="w-3 h-3" /> About Doctor
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed italic">
                    "{doctor.bio || "Dedicated healthcare professional focused on patient-centered clinical excellence."}"
                  </p>
                </div>

                {/* Trust Badges */}
                <div className="mt-8 space-y-3 pt-6 border-t border-slate-100 text-left">
                  <div className="flex items-center gap-3 text-slate-600">
                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Virtual Consultation</p>
                      <p className="text-[11px] text-slate-500">Available via secure link</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Verified Professional</p>
                      <p className="text-[11px] text-slate-500">Medical License Confirmed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* RIGHT COLUMN: Booking Section */}
          <section className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-8 border-b border-slate-100 bg-white">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <CalendarCheck className="w-6 h-6" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">Schedule Appointment</h2>
                </div>
                <p className="text-slate-500">
                  Select a convenient time slot from the available calendar below.
                </p>
              </div>

              <div className="p-8">
                {slotsLoading ? (
                  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4" />
                    <p className="text-sm font-medium">Checking real-time availability...</p>
                  </div>
                ) : slots.length === 0 ? (
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-12 text-center">
                    <div className="bg-white w-16 h-16 rounded-full shadow-sm flex items-center justify-center mx-auto mb-4 text-slate-400">
                      <Clock className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">No slots available this week</h3>
                    <p className="text-slate-500 max-w-xs mx-auto mt-2 text-sm">
                      Dr. {doctorName.split(' ').pop()} has no open slots currently. Please try again tomorrow.
                    </p>
                  </div>
                ) : (
                  <BookingForm
                    key={doctor._id}
                    doctor={{
                      id: doctor._id,
                      name: doctorName,
                      avatar: avatar,
                      specialty: specialty,
                    }}
                    slots={slots}
                  />
                )}
              </div>
            </div>

            {/* Additional Info / Clinic Policy */}
            <div className="mt-6 p-6 bg-blue-50/50 rounded-2xl border border-blue-100 flex gap-4">
              <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div className="text-sm text-blue-800 leading-relaxed">
                <p className="font-bold mb-1">Appointment Note:</p>
                The appointment will last for 30 minutes <br/> <br/>
                Please arrive 15 minutes before your scheduled time. Cancellations must be made at least 24 hours in advance to avoid a service fee.
              </div>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
