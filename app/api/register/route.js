import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { User, Doctor, Specialty, Slot } from "@/models";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(password) {
  return password.length >= 6;
}

export async function POST(request) {
  await connectDB();

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, message: "Request invalid" }, { status: 400 });
  }

  const { name, email, password, role } = body;

  // 1. Validations (giữ nguyên các phần validate của bạn)
  if (!name?.trim() || !email?.trim() || !password) {
    return NextResponse.json({ success: false, message: "Please enter enough info" }, { status: 400 });
  }

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    return NextResponse.json({ success: false, message: "Email has existed" }, { status: 409 });
  }

  // 2. Tạo User trong Database
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({
    name: name.trim(),
    email: email.toLowerCase(),
    password: hashed,
    role: role || "patient",
  });

  // 3. LOGIC QUAN TRỌNG: Nếu là doctor, tạo thêm bản ghi ở bảng Doctor
  if (user.role === "doctor") {
    try {
      const defaultSpecialty =
        await Specialty.findOne() ||
        { _id: new mongoose.Types.ObjectId() };

      const doctor = await Doctor.create({
        userId: user._id,
        specialtyId: defaultSpecialty._id,
        experience: 0,
        bio: "No info provided",
        rating: { average: 0, count: 0 }
      });

      // Create default slots
      const defaultSlots = [
        { date: "Monday", time: "09:00" },
        { date: "Monday", time: "10:00" },
        { date: "Tuesday", time: "09:00" },
        { date: "Wednesday", time: "14:00" },
        { date: "Friday", time: "15:00" },
      ];

      await Slot.insertMany(
        defaultSlots.map((slot) => ({
          doctorId: doctor._id,
          date: slot.date,
          time: slot.time,
          isBooked: false,
        }))
      );

    } catch (err) {
      console.error("Error creating Doctor:", err);
    }
  }

  return NextResponse.json(
    { 
      success: true, 
      message: "Sign up successfully", 
      data: { name: user.name, email: user.email, role: user.role } 
    },
    { status: 201 }
  );
}