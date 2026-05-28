import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function GET(request: Request) {
  await connectDB();

  const token = await getToken({
    req: request as any,
    secret: process.env.NEXTAUTH_SECRET,
  });

  if (!token?.email) {
    return NextResponse.json({ success: false }, { status: 401 });
  }

  const user = await User.findOne({ email: token.email }).select("-password");

  return NextResponse.json({ success: true, data: user });
}

export async function PUT(request: Request) {
  await connectDB();

  const token = await getToken({
    req: request as any,
    secret: process.env.NEXTAUTH_SECRET,
  });

  if (!token?.email) {
    return NextResponse.json({ success: false }, { status: 401 });
  }

  const body = await request.json();

  const updatedUser = await User.findOneAndUpdate(
    { email: token.email },
    {
      name: body.name,
      phone: body.phone,
      avatar: body.avatar,
      address: body.address,
    },
    { new: true },
  ).select("-password");

  return NextResponse.json({ success: true, data: updatedUser });
}
