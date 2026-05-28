import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { connectDB } from "@/lib/db";
import Appointment from "@/models/Appointment";
import Doctor from "@/models/Doctor";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    });

    if (!token || token.role !== "doctor") {
      return NextResponse.json(
        { success: false, message: "Unauthorized. Doctor access only." },
        { status: 403 }
      );
    }

    // Tìm record Doctor liên kết với User ID này
    const doctorProfile = await Doctor.findOne({ userId: token.id });
    if (!doctorProfile) {
      return NextResponse.json(
        { success: false, message: "Doctor profile not found." },
        { status: 404 }
      );
    }

    // Lấy danh sách lịch hẹn của bác sĩ này
    const appointments = await Appointment.find({ doctorId: doctorProfile._id })
      .populate("slotId", "date time")
      .sort({ createdAt: -1 });

    return NextResponse.json({ success: true, data: appointments });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}