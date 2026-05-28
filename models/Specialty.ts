import mongoose, { Schema, Document, models, model } from "mongoose";

export interface ISpecialty extends Document {
  name: string;
  description?: string;
  icon?: string;
  createdAt: Date;
  updatedAt: Date;
}

const SpecialtySchema = new Schema<ISpecialty>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    description: String,

    icon: String, // optional (UI đẹp hơn)
  },
  { timestamps: true }
);

// 🔥 index để search nhanh
SpecialtySchema.index({ name: 1 });

export default models.Specialty ||
  model<ISpecialty>("Specialty", SpecialtySchema);