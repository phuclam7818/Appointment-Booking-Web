import { connectDB } from "@/lib/db";
import Slot from "@/models/AvailableSlot";
import { NextResponse } from "next/server";
import mongoose from "mongoose";

export async function GET(request: Request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const doctorId = searchParams.get("doctorId");
    const day = searchParams.get("day");
    const days = searchParams.get("days");
    const timeOfDay = searchParams.get("timeOfDay");
    const limit = parseInt(searchParams.get("limit") || "10");

    if (!doctorId) {
      return NextResponse.json({ success: false, message: "doctorId is required" }, { status: 400 });
    }

    let filter: any = { 
      doctorId: new mongoose.Types.ObjectId(doctorId), 
      isBooked: false 
    };

    // Nếu truyền day (Monday, Tuesday...) thì lọc chính xác thứ đó
  if (days) {
      filter.date = { $in: days.split(",").map((d) => d.trim()) };
    } else if (day) {
      filter.date = day;
    }

    if (timeOfDay) {
      let hourMin = 0, hourMax = 24;
      if (timeOfDay === "morning")   { hourMin = 6;  hourMax = 12; }
      if (timeOfDay === "afternoon") { hourMin = 12; hourMax = 17; }
      if (timeOfDay === "evening")   { hourMin = 17; hourMax = 21; }
      filter.$expr = {
        $and: [
          { $gte: [{ $toInt: { $substr: ["$time", 0, 2] } }, hourMin] },
          { $lt:  [{ $toInt: { $substr: ["$time", 0, 2] } }, hourMax] },
        ],
      };
    }

    const slots = await Slot.find(filter)
      .sort({ date: 1, time: 1 }) // Lưu ý: Sort string "Monday" sẽ theo bảng chữ cái, bạn nên cân nhắc logic sort nếu cần
      .limit(limit);

    return NextResponse.json({
      success: true,
      data: slots,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to fetch slots" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();
    const { doctorId, date, times } = body;
    // times = ["09:00", "09:30", ...]

    const slots = times.map((time: string) => ({
      doctorId,
      date,
      time,
      isBooked: false,
    }));

    await Slot.insertMany(slots);

    return NextResponse.json({
      success: true,
      count: slots.length,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    await connectDB();

    const body = await req.json();
    const { slotId, isBooked } = body;

    await Slot.findByIdAndUpdate(slotId, {
      isBooked,
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}