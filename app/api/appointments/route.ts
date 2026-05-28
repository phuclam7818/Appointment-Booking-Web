import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { connectDB } from "@/lib/db";
import Appointment from "@/models/Appointment";
import Slot from "@/models/AvailableSlot";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    });

    // Check if user is logged in
    if (!token?.id) {
      return NextResponse.json(
        { success: false, message: "Please sign in first!" },
        { status: 401 },
      );
    }

    // Fetch only appointments for the logged-in patient, with populated references
    const appointments = await Appointment.find({ patientId: token.id })
      .populate({
        path: "doctorId",
        select: "userId specialtyId avatar experience",
        populate: {
          path: "userId",
          select: "name",
        },
      })
      .populate("slotId", "date time")
      .sort({ createdAt: -1 });

    return NextResponse.json(
      { success: true, data: appointments },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error GET appointments:", error);
    return NextResponse.json(
      { success: false, message: "System error, please try again later" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    });
    const body = await request.json();

    // 1. Get the correct variables from body
    const { patientName, phone, doctorId, slotId, reason } = body;

    // 2. Check login (patientId is required)
    if (!token?.id) {
      return NextResponse.json(
        { success: false, message: "You need to log in" },
        { status: 401 },
      );
    }

    if (!reason || reason.trim().length < 5) {
      return NextResponse.json(
        { success: false, message: "The reason must be more detailed!" },
        { status: 400 },
      );
    }

    // 3. Kiểm tra trùng lịch (Logic quan trọng)
    const slot = await Slot.findById(slotId);

    if (!slot) {
      return NextResponse.json(
        { success: false, message: "Slot does not exist" },
        { status: 404 },
      );
    }

    // 4. Tạo Appointment (Khớp chính xác với Model)
    if (slot.isBooked) {
      return NextResponse.json(
        {
          success: false,
          message: "This slot has been booked, please choose another one",
        },
        { status: 409 },
      );
    }

    const existingPatient = await Appointment.findOne({
      slotId,
      patientId: token.id,
      status: "confirmed",
    });

    if (existingPatient) {
      return NextResponse.json(
        { success: false, message: "You have already booked this slot" },
        { status: 409 },
      );
    }

    const appointment = await Appointment.create({
      doctorId,
      patientId: token.id,
      slotId,
      reason,
      patientName,
      phone,
      status: "confirmed",
    });

    // 7. Mark slot as booked
    slot.isBooked = true;
    await slot.save();

    return NextResponse.json(
      { success: true, message: "Book slot successfully!", data: appointment },
      { status: 201 },
    );
  } catch (error: any) {
    console.error("Error creating slot:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
}
