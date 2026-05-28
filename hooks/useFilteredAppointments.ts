import { useMemo } from "react";
import { IAppointment, FilterOptions } from "@/types/appointment";

export function useFilteredAppointments(
  appointments: IAppointment[],
  filters: FilterOptions,
): IAppointment[] {
  return useMemo(() => {
    let filtered = appointments;

    // Apply status filter
    if (filters.selectedStatus !== "all") {
      filtered = filtered.filter(
        (app) => app.status === filters.selectedStatus,
      );
    }

    // Apply search filter
    if (filters.searchQuery.trim() !== "") {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter((app) => {
        const doctorName = app.doctorId?.userId?.name || "";
        const patientName = app.patientName || "";
        const specialty = app.doctorId?.specialtyId?.name || "";
        return (
          doctorName.toLowerCase().includes(query) ||
          patientName.toLowerCase().includes(query) ||
          specialty.toLowerCase().includes(query)
        );
      });
    }

    // Apply sorting
    const sorted = [...filtered].sort((a, b) => {
      switch (filters.sortBy) {
        case "oldest":
          return (
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          );
        case "date-asc":
          return (
            new Date(a.slotId?.date).getTime() -
            new Date(b.slotId?.date).getTime()
          );
        case "date-desc":
          return (
            new Date(b.slotId?.date).getTime() -
            new Date(a.slotId?.date).getTime()
          );
        case "newest":
        default:
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
      }
    });

    return sorted;
  }, [appointments, filters]);
}
