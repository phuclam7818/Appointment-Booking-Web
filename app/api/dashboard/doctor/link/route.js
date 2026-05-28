import { connectDB } from "@/lib/db";
import Doctor from "@/models/Doctor";
import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function POST(request) {
  await connectDB();
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });

  if (!token || token.role !== "doctor") {
    return NextResponse.json({ success: false, message: "Không có quyền" }, { status: 403 });
  }

  const { doctorId } = await request.json();
  const doctor = await Doctor.findById(doctorId);

  if (!doctor) {
    return NextResponse.json({ success: false, message: "Không tìm thấy bác sĩ" }, { status: 404 });
  }

  if (doctor.email && doctor.email !== token.email) {
    return NextResponse.json({ success: false, message: "Bác sĩ này đã được liên kết với tài khoản khác" }, { status: 409 });
  }

  doctor.email = token.email;
  await doctor.save();

  return NextResponse.json({ success: true, message: "Liên kết thành công!" });
}

export async function GET(request) {
  await connectDB();
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });

  if (!token || token.role !== "doctor") {
    return NextResponse.json({ success: false, data: [] }, { status: 403 });
  }

  // Trả về danh sách bác sĩ chưa được link
  const doctors = await Doctor.find({ $or: [{ email: null }, { email: token.email }] });
  return NextResponse.json({ success: true, data: doctors });
}