export interface ISlot {
  _id: string;
  date: string; // "Monday", "Tuesday", v.v.
  time: string;
  isBooked: boolean;
}

export interface IDoctor {
  _id: string;
  userId: {
    name: string;
  };
  specialtyId?: {
    name: string;
  };
}

export interface IAppointment {
  _id: string;
  patientName: string;
  phone: string;
  reason?: string;
  status: "pending" | "confirmed" | "cancelled" | "completed";
  doctorId: IDoctor;
  slotId: ISlot;
  createdAt: string;
  updatedAt?: string;
}

export type FilterOptions = {
  searchQuery: string;
  selectedStatus: string;
  sortBy: string;
};

export type StatusBadge = {
  color: string;
  text: string;
};
