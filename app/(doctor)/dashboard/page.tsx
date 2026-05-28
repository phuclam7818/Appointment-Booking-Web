"use client";

import { useRouter, notFound } from "next/navigation"; // Thêm notFound vào đây
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import {
  Users,
  CalendarCheck,
  Clock,
  CheckCircle2,
  Loader2,
  ArrowUpRight,
  Link,
} from "lucide-react";
import { StatCard, StatusBadge } from "@/components/dashboard/DashboardUI";
import ScheduleTimeline from "@/components/dashboard/ScheduleTimeline";
import PatientInsights from "@/components/dashboard/PatientInsights";

export default function OverviewPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "authenticated") fetchDashboardData();
  }, [status]);

  const fetchDashboardData = async () => {
    try {
      const res = await fetch("/api/doctor/dashboard");
      const result = await res.json();
      setData(result.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingState />;

  // ─── KIỂM TRA PHÂN QUYỀN (ROLE PATIENT) ──────────────────────────────────
  // Nếu session đã load xong mà user có role là 'patient' (hoặc không phải 'doctor')
  if (status === "authenticated" && (session?.user as any)?.role === "patient") {
    notFound(); 
  }
  // ─────────────────────────────────────────────────────────────────────────

  return (
    <div className="max-w-[1600px] mx-auto space-y-6 sm:space-y-8 animate-in fade-in duration-700">
      {/* 1. Header */}
      <div className="flex flex-col justify-between items-start gap-4 pt-12 md:pt-0">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Welcome,{" "}
            <span className="text-blue-600 break-words">
              Dr. {session?.user?.name}
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-2">
            You have {data?.stats?.todayAppointments} patients to see today.
          </p>
        </div>
      </div>

      {/* 2. Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
        <StatCard
          label="Today"
          value={data?.stats?.todayAppointments}
          color="bg-blue-600"
          icon={<CalendarCheck className="text-white" />}
        />
        <StatCard
          label="Pending"
          value={data?.stats?.pendingAppointments}
          color="bg-amber-500"
          icon={<Clock className="text-white" />}
        />
        <StatCard
          label="Patients"
          value={data?.stats?.totalAppointments}
          color="bg-indigo-600"
          icon={<Users className="text-white" />}
        />
        <StatCard
          label="Done"
          value={data?.stats?.completedAppointments}
          color="bg-emerald-500"
          icon={<CheckCircle2 className="text-white" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
        {/* 3. Visual Timeline (4 Cols) */}
        <div className="lg:col-span-4">
          <PatientInsights
            insights={{
              workload: data?.stats?.workload || 0,
              newPatients: data?.stats?.newPatients || 0,
              efficiency: data?.stats?.efficiency || 90,
            }}
          />
        </div>

        {/* 4. Table & Insights (8 Cols) */}
        <div className="lg:col-span-8 space-y-6 md:space-y-8">
          {/* Table */}
          <div className="bg-white border border-slate-100 rounded-2xl sm:rounded-[2.5rem] p-4 sm:p-6 md:p-8 shadow-sm overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0 mb-6 md:mb-8">
              <h3 className="text-lg sm:text-xl font-black text-slate-800">
                Recent Activity
              </h3>
              <button
                onClick={() => router.push("/dashboard/appointment-management")}
                className="text-xs font-bold text-blue-600 hover:underline px-3 sm:px-4 py-2 bg-blue-50 rounded-lg sm:rounded-xl transition-all w-fit"
              >
                View Full Log
              </button>
            </div>
            <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-slate-400 text-[9px] sm:text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.2em] font-black border-b border-slate-100">
                    <th className="pb-4 pl-2 sm:pl-4">Patient Info</th>
                    <th className="pb-4 px-2">Schedule</th>
                    <th className="pb-4 pr-2 sm:pr-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data?.appointments?.map((apt: any) => (
                    <tr
                      key={apt._id}
                      className="group hover:bg-slate-50/50 transition-colors"
                    >
                      <td className="py-3 sm:py-4 pl-2 sm:pl-4">
                        <div className="flex items-center gap-2 sm:gap-3">
                          <div className="w-8 sm:w-10 h-8 sm:h-10 rounded-lg sm:rounded-xl bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-xs flex-shrink-0">
                            {apt.patientId?.name?.[0]}
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold text-slate-800 text-xs sm:text-sm truncate">
                              {apt.patientId?.name}
                            </p>
                            <p className="text-[9px] sm:text-[10px] text-slate-400 font-medium truncate">
                              {apt.patientId?.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 sm:py-4 px-2">
                        <p className="text-xs sm:text-sm font-bold text-slate-700">
                          {apt.slotId?.time}
                        </p>
                        <p className="text-[9px] sm:text-[10px] text-slate-400 font-medium">
                          {apt.slotId?.date}
                        </p>
                      </td>
                      <td className="py-3 sm:py-4 pr-2 sm:pr-4 text-right">
                        <StatusBadge status={apt.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* New Section: Insights */}
          <ScheduleTimeline appointments={data?.appointments} />
        </div>
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
      <p className="text-slate-400 font-black text-xs uppercase tracking-widest animate-pulse">
        Loading Clinical Data...
      </p>
    </div>
  );
}
