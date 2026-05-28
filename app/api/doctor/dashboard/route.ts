import { connectDB } from "@/lib/db";
import Doctor from "@/models/Doctor";
import Appointment from "@/models/Appointment";
import User from "@/models/User";
import Specialty from "@/models/Specialty";
import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    });

    if (!token?.id) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    // 1. Tìm Doctor Profile
    let doctor = await Doctor.findOne({ userId: token.id });
    if (!doctor) {
      const defaultSpecialty = await Specialty.findOne();
      doctor = await Doctor.create({
        userId: token.id,
        specialtyId: defaultSpecialty?._id || new mongoose.Types.ObjectId(),
        experience: 0,
        bio: "Medical Professional",
      });
    }

    // 2. Thiết lập mốc thời gian (Hôm nay)
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    
    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);

    const todayName = new Intl.DateTimeFormat('en-US', { 
      weekday: 'long', 
      timeZone: 'Asia/Ho_Chi_Minh' 
    }).format(new Date());

    // 3. Fetch Data & Insights song song
    const [statsData, recentAppointments, todayStats, newPatientsCount] = await Promise.all([
      // Tổng quát (All time)
      Appointment.aggregate([
        { $match: { doctorId: doctor._id } },
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            confirmed: { $sum: { $cond: [{ $eq: ["$status", "confirmed"] }, 1, 0] } },
            completed: { $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] } },
          }
        }
      ]),
      // 10 lịch hẹn gần nhất
      Appointment.find({ doctorId: doctor._id })
        .populate("patientId", "name email avatar")
        .populate("slotId", "date time")
        .sort({ createdAt: -1 })
        .limit(10)
        .lean(),
      // Thống kê riêng cho hôm nay (để tính Workload)
      Appointment.aggregate([
        { 
          $lookup: {
            from: "availableslots", // Đảm bảo tên collection chính xác trong DB
            localField: "slotId",
            foreignField: "_id",
            as: "slot"
          }
        },
        { $unwind: "$slot" },
        { 
          $match: { 
            doctorId: doctor._id, 
            "slot.date": todayName,
            status: { $ne: "cancelled" }
          } 
        },
        {
          $group: {
            _id: null,
            totalToday: { $sum: 1 },
            completedToday: { $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] } }
          }
        }
      ]),
      // Đếm bệnh nhân mới (đăng ký hôm nay)
      User.countDocuments({
        role: "patient",
        createdAt: { $gte: startOfToday, $lte: endOfToday }
      })
    ]);

    // 4. Xử lý logic Insights
    const stats = statsData[0] || { total: 0, confirmed: 0, completed: 0 };
    const tStats = todayStats[0] || { totalToday: 0, completedToday: 0 };

    // Tính % Workload: (Đã xong / Tổng ca hôm nay)
    const workload = tStats.totalToday > 0 
      ? Math.round((tStats.completedToday / tStats.totalToday) * 100) 
      : 0;

    return NextResponse.json({
      success: true,
      data: {
        doctor: {
          id: doctor._id,
          name: token.name,
          email: token.email,
          avatar: token.picture,
        },
        appointments: recentAppointments,
        stats: {
          totalAppointments: stats.total,
          pendingAppointments: stats.confirmed,
          todayAppointments: tStats.totalToday,
          completedAppointments: stats.completed,
          // Gửi thêm các chỉ số Insight
          workload: workload,
          newPatients: newPatientsCount,
          efficiency: 95 // Hardcode tạm thời hoặc tính bằng (Tổng time/ca khám)
        },
      },
    });

  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}