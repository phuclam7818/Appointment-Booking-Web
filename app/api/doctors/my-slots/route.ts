import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { connectDB } from "@/lib/db";
import Slot from "@/models/AvailableSlot";
import Doctor from "@/models/Doctor";

export async function GET(request: Request) {
  try {
    await connectDB();
    const token = await getToken({ req: request as any, secret: process.env.NEXTAUTH_SECRET });

    if (!token || token.role !== "doctor") {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    // Tìm profile bác sĩ dựa trên User ID trong token
    const doctorProfile = await Doctor.findOne({ userId: token.id });
    if (!doctorProfile) return NextResponse.json({ success: false, message: "Doctor not found" }, { status: 404 });

    // Lấy tất cả slot của bác sĩ này
    const slots = await Slot.find({ doctorId: doctorProfile._id }).sort({ date: 1, time: 1 });

    return NextResponse.json({ success: true, data: slots });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();
    const token = await getToken({ req: request as any, secret: process.env.NEXTAUTH_SECRET });
    const { date, times } = await request.json();

    if (!token || token.role !== "doctor") {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const doctorProfile = await Doctor.findOne({ userId: token.id });

    // Enforce 45-minute gap
    const toMinutes = (t: string) => {
      const [h, m] = t.split(":").map(Number);
      return h * 60 + m;
    };

    const existingSlots = await Slot.find({ doctorId: doctorProfile._id, date });
    const existingTimes = existingSlots.map((s) => s.time);
    const allTimes = [...existingTimes, ...times].sort();

    for (let i = 1; i < allTimes.length; i++) {
      if (toMinutes(allTimes[i]) - toMinutes(allTimes[i - 1]) < 45) {
        return NextResponse.json({
          success: false,
          message: `Slots "${allTimes[i - 1]}" and "${allTimes[i]}" are less than 45 minutes apart`,
        }, { status: 400 });
      }
    }

    // Tạo danh sách các object để insert
    const slotsToCreate = times.map((t: string) => ({
      doctorId: doctorProfile._id,
      date,
      time: t,
      isBooked: false
    }));

    await Slot.insertMany(slotsToCreate);

    return NextResponse.json({ success: true, message: "Slots created" });
  } catch (error: any) {
    if (error.code === 11000) {
      return NextResponse.json({
        success: false,
        message: "One or more time slots already exist. Please choose different times.",
      }, { status: 400 });
    }
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("slotId");

    if (!id) {
      return NextResponse.json({ success: false, message: "Slot ID required" }, { status: 400 });
    }

    await Slot.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: "Slot deleted successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}