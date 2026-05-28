import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IDoctor extends Document {
  userId: mongoose.Types.ObjectId;
  specialtyId: mongoose.Types.ObjectId;
  experience?: number;
  avatar?: string;
  bio?: string;
  rating: {
    average: number;
    count: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

const DoctorSchema = new Schema<IDoctor>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    specialtyId: {
      type: Schema.Types.ObjectId,
      ref: "Specialty",
      required: true,
      index: true,
    },

    experience: Number,
    avatar: String,
    bio: String,

    rating: {
      average: { type: Number, default: 0 },
      count: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

export default models.Doctor || model<IDoctor>("Doctor", DoctorSchema);