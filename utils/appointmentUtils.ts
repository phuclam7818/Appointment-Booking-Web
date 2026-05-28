import { StatusBadge } from "@/types/appointment";

export function getStatusBadge(status: string): StatusBadge {
  const statusMap: Record<string, StatusBadge> = {
    confirmed: {
      color: "bg-green-50 text-green-700 border-green-300",
      text: "✅ Confirmed",
    },
    pending: {
      color: "bg-yellow-50 text-yellow-700 border-yellow-300",
      text: "⏳ Pending",
    },
    cancelled: {
      color: "bg-red-50 text-red-700 border-red-300",
      text: "❌ Cancelled",
    },
    completed: {
      color: "bg-blue-50 text-blue-700 border-blue-300",
      text: "✔️ Completed",
    },
  };
  return statusMap[status] || statusMap.pending;
}