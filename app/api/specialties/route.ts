import { connectDB } from "@/lib/db";
import Specialty from "@/models/Specialty";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDB();

    const specialties = await Specialty.find();

    return NextResponse.json({
      success: true,
      data: specialties,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch specialties" },
      { status: 500 }
    );
  }
}