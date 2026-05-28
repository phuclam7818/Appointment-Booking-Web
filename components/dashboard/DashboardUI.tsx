import { ReactNode } from "react";

export function StatCard({
  label,
  value,
  color,
  icon,
}: {
  label: string;
  value: number;
  color: string;
  icon: ReactNode;
}) {
  return (
    <div className="bg-white p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl md:rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-3 sm:gap-4 md:gap-5 transition-all hover:shadow-md hover:-translate-y-1">
      <div
        className={`w-12 sm:w-13 md:w-14 h-12 sm:h-13 md:h-14 ${color} rounded-lg sm:rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg shadow-slate-100 flex-shrink-0`}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-slate-400 text-[8px] sm:text-[9px] md:text-[10px] font-black uppercase tracking-tighter sm:tracking-widest">
          {label}
        </p>
        <p className="text-xl sm:text-2xl font-black text-slate-900 leading-none mt-1">
          {value || 0}
        </p>
      </div>
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const styles: any = {
    confirmed: "bg-emerald-100 text-emerald-600",
    pending: "bg-amber-100 text-amber-600",
    cancelled: "bg-rose-100 text-rose-600",
  };
  return (
    <span
      className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${styles[status] || "bg-slate-100 text-slate-600"}`}
    >
      {status}
    </span>
  );
}
