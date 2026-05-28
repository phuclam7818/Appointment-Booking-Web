import mongoose, { Schema, Document, models, model } from "mongoose";

export interface ISlot extends Document {
  doctorId: mongoose.Types.ObjectId;
  date: string; // "Monday", "Tuesday",...
  time: string; // "09:00"
  isBooked: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const SlotSchema = new Schema<ISlot>(
  {
    doctorId: {
      type: Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
      index: true,
    },
    date: {
      type: String, 
      required: true,
      index: true,
    },
    time: {
      type: String,
      required: true,
    },
    isBooked: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  { timestamps: true }
);

SlotSchema.index({ doctorId: 1, date: 1, time: 1 }, { unique: true });

export default models.Slot || model<ISlot>("Slot", SlotSchema);