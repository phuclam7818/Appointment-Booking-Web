// app/api/doctors/[id]/route.ts
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Doctor } from "@/models";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const { id } = await params;

    const doctor = await Doctor.findById(id).populate(
      [
        {
          path: "userId",     
          select: "name email image", 
        },
        {
          path: "specialtyId",
          select: "name"
        }
      ]);

    if (!doctor) {
      return NextResponse.json(
        { success: false, message: "Doctor not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: doctor });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}