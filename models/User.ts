import mongoose, { Schema, Document, models, model } from "mongoose";

export type UserRole = "doctor" | "patient";

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  address?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    role: { type: String, enum: ["doctor", "patient"], required: true },
    avatar: String,
    phone: String,
    address: String,
  },
  { timestamps: true },
);

export default models.User || model<IUser>("User", UserSchema);
