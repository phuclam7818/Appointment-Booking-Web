import { Activity, UserPlus, Star, ArrowUpRight } from "lucide-react";

interface InsightProps {
  insights?: {
    workload: number;
    newPatients: number;
    efficiency: number;
  };
}

export default function PatientInsights({ insights }: InsightProps) {
  // Giá trị mặc định nếu API chưa kịp trả về
  const workload = insights?.workload || 0;
  const newPatients = insights?.newPatients || 0;
  const efficiency = insights?.efficiency || 0;

  return (
    <div className="bg-slate-900 rounded-2xl sm:rounded-[2.5rem] p-4 sm:p-6 md:p-8 text-white shadow-xl overflow-hidden relative">
      <div className="relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0 mb-6 md:mb-8">
          <div>
            <h3 className="text-base sm:text-lg font-black tracking-tight">
              Patient Insights
            </h3>
            <p className="text-[9px] sm:text-[10px] text-slate-400 font-bold uppercase tracking-tight sm:tracking-widest mt-1">
              Real-time Analytics
            </p>
          </div>
          <div className="p-2 sm:p-3 bg-white/10 rounded-xl sm:rounded-2xl w-fit">
            <Activity className="text-blue-400" size={20} />
          </div>
        </div>

        <div className="space-y-6 md:space-y-8">
          {/* Workload Progress */}
          <div className="space-y-2 sm:space-y-3">
            <div className="flex justify-between items-end gap-2">
              <span className="text-[9px] sm:text-xs font-bold text-slate-400 uppercase">
                Daily Workload
              </span>
              <span className="text-xs sm:text-sm font-black text-blue-400">
                {workload}%
              </span>
            </div>
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                style={{ width: `${workload}%` }}
              />
            </div>
          </div>

          {/* Stats Grid Inside Insight */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="p-3 sm:p-4 bg-white/5 rounded-lg sm:rounded-2xl border border-white/10">
              <UserPlus className="text-emerald-400 mb-2" size={16} />
              <p className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase">
                New Patients
              </p>
              <p className="text-lg sm:text-xl font-black">+{newPatients}</p>
            </div>
            <div className="p-3 sm:p-4 bg-white/5 rounded-lg sm:rounded-2xl border border-white/10">
              <Star className="text-amber-400 mb-2" size={16} />
              <p className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase">
                Efficiency
              </p>
              <p className="text-lg sm:text-xl font-black">{efficiency}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Circles */}
      <div className="absolute -right-16 -top-16 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl" />
      <div className="absolute -left-16 -bottom-16 w-40 h-40 bg-indigo-600/10 rounded-full blur-3xl" />
    </div>
  );
}