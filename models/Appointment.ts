import mongoose, { Schema, Document, models, model } from "mongoose";

export type AppointmentStatus =
  | "confirmed"
  | "cancelled"
  | "completed"
  | "rescheduled";

export interface IAppointment extends Document {
  doctorId: mongoose.Types.ObjectId;
  patientId: mongoose.Types.ObjectId;
  slotId: mongoose.Types.ObjectId;
  status: AppointmentStatus;
  reason?: string;
  createdAt: Date;
  updatedAt: Date;
  patientName: string; 
  phone: string;       
}

const AppointmentSchema = new Schema<IAppointment>(
  {
    doctorId: {
      type: Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
    },

    patientId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    slotId: {
      type: Schema.Types.ObjectId,
      ref: "Slot",
      required: true,
    },

   status: {
      type: String,
      enum: ["confirmed", "cancelled", "completed", "rescheduled"],
      default: "confirmed",
    },
    reason: String,

    patientName: { type: String, required: true }, 
    phone: { type: String, required: true },       
  },
  { timestamps: true }
);

export default models.Appointment ||
  model<IAppointment>("Appointment", AppointmentSchema);