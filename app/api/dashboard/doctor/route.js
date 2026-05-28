import { connectDB } from "@/lib/db";
import Appointment from "@/models/Appointment";
import Doctor from "@/models/Doctor";
import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function GET(request) {
  await connectDB();
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });

  if (!token || token.role !== "doctor") {
    return NextResponse.json({ success: false, message: "Cannot access" }, { status: 403 });
  }

  // Tìm doctor profile theo email
  const doctorProfile = await Doctor.findOne({ email: token.email });

  let appointments = [];
  if (doctorProfile) {
    appointments = await Appointment.find({ doctorId: doctorProfile._id.toString() })
      .sort({ date: 1, time: 1 });
  }

  // Thống kê
  const today = new Date().toISOString().split("T")[0];
  const stats = {
    total: appointments.length,
    today: appointments.filter((a) => a.date === today && a.status === "confirmed").length,
    confirmed: appointments.filter((a) => a.status === "confirmed").length,
    cancelled: appointments.filter((a) => a.status === "cancelled").length,
  };

  return NextResponse.json({
    success: true,
    data: { appointments, stats, doctorProfile },
  });
}