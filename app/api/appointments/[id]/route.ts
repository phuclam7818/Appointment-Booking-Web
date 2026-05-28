import { connectDB } from "@/lib/db";
import Appointment from "@/models/Appointment";
import Slot from "@/models/AvailableSlot";
import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import "@/models/AvailableSlot";
import "@/models/Doctor";
import "@/models/Specialty";
import "@/models/User";

/**
 * GET: Get appointment details
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await connectDB();
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid ID format" },
        { status: 400 },
      );
    }

    const appointment = await Appointment.findById(id)
      .populate({
        path: "doctorId",
        populate: [
          { path: "userId", select: "name email image avatar phone" },
          { path: "specialtyId", select: "name" },
        ],
      })
      .populate({ path: "patientId", select: "name email avatar phone" })
      .populate({ path: "slotId", select: "date time" });

    if (!appointment) {
      return NextResponse.json(
        { success: false, message: "Cannot find appointment" },
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true, data: appointment });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
}

/**
 * PATCH: Update appointment status (Doctor confirm/reject, Patient cancel)
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await connectDB();
    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    });
    if (!token)
      return NextResponse.json(
        { success: false, message: "Please sign in first" },
        { status: 401 },
      );

    const { id } = await params;
    const { status } = await request.json(); // Get new status from body

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid ID" },
        { status: 400 },
      );
    }

    const appointment = await Appointment.findById(id);
    if (!appointment)
      return NextResponse.json(
        { success: false, message: "Cannot find appointment" },
        { status: 404 },
      );

    // CHECK PERMISSIONS:
    const isPatient = appointment.patientId?.toString() === token.id;
    const isDoctor = token.role === "doctor";
    const isAdmin = token.role === "admin";

    if (!isPatient && !isDoctor && !isAdmin) {
      return NextResponse.json(
        { success: false, message: "No permission to update" },
        { status: 403 },
      );
    }

    // HANDLE SLOT LOGIC WHEN STATUS CHANGES
    if (status === "cancelled" || status === "rejected") {
      if (appointment.slotId) {
        await Slot.findByIdAndUpdate(appointment.slotId, { isBooked: false });
      }
    } else if (status === "confirmed") {
      // If confirmed, ensure slot is marked as booked
      if (appointment.slotId) {
        await Slot.findByIdAndUpdate(appointment.slotId, { isBooked: true });
      }
    }

    appointment.status = status;
    await appointment.save();

    return NextResponse.json({
      success: true,
      message: `Status has been changed to ${status}`,
      data: appointment,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
}

/**
 * PUT: Reschedule appointment
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await connectDB();
    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    });
    if (!token?.id)
      return NextResponse.json(
        { success: false, message: "Session has expired" },
        { status: 401 },
      );

    const { id } = await params;
    const { newSlotId } = await request.json();

    if (
      !mongoose.Types.ObjectId.isValid(id) ||
      !mongoose.Types.ObjectId.isValid(newSlotId)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid ID format" },
        { status: 400 },
      );
    }

    const appointment = await Appointment.findById(id);
    if (!appointment)
      return NextResponse.json(
        { success: false, message: "Appointment does not exist" },
        { status: 404 },
      );

    // CHECK PERMISSIONS FOR RESCHEDULE
    const isPatient = appointment.patientId?.toString() === token.id;
    const isDoctor = token.role === "doctor";
    const isAdmin = token.role === "admin";

    if (!isPatient && !isDoctor && !isAdmin) {
      return NextResponse.json(
        { success: false, message: "No permission to reschedule this appointment" },
        { status: 403 },
      );
    }

    // Kiểm tra slot mới
    const newSlot = await Slot.findById(newSlotId);
    if (!newSlot || newSlot.isBooked) {
      return NextResponse.json(
        {
          success: false,
          message: "This slot has been booked or does not exist",
        },
        { status: 409 },
      );
    }

    // Update old & new slots
    const oldSlotId = appointment.slotId;
    if (oldSlotId) await Slot.findByIdAndUpdate(oldSlotId, { isBooked: false });
    await Slot.findByIdAndUpdate(newSlotId, { isBooked: true });

    appointment.slotId = newSlotId;
    appointment.status = "rescheduled"; // Auto-update status when rescheduling
    await appointment.save();

    // Lấy lại dữ liệu đã update để phản hồi đồng bộ hoàn toàn
    return NextResponse.json({
      success: true,
      message: "Appointment rescheduled successfully",
      data: appointment,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
}

/**
 * DELETE: Permanently delete (Only Admin or Doctor can clean up data)
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await connectDB();
    const { id } = await params;

    const appointment = await Appointment.findById(id);
    if (!appointment)
      return NextResponse.json(
        { success: false, message: "Appointment not found" },
        { status: 404 },
      );

    // When deleting permanently, release slot if not already released
    if (appointment.slotId) {
      await Slot.findByIdAndUpdate(appointment.slotId, { isBooked: false });
    }

    await Appointment.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "Appointment has been deleted permanently",
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
}
