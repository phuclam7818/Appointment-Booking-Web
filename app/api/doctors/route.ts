// app/api/doctors/route.ts
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Doctor from "@/models/Doctor";
import Slot from "@/models/AvailableSlot";
import mongoose from "mongoose";
import Specialty from "@/models/Specialty";
export async function GET(req: NextRequest) {
  await connectDB();

  const { searchParams } = new URL(req.url);
  const search     = searchParams.get("search"); // Lấy tham số search từ thanh tìm kiếm
  const specialty  = searchParams.get("specialty");
  const rating     = searchParams.get("rating");
  const days       = searchParams.get("days");
  const timeOfDay  = searchParams.get("timeOfDay");
  const available  = searchParams.get("available");

  // ─── Build the doctor filter ───────────────────────────────────────────────
  const filter: Record<string, any> = {};

  // Xử lý logic Tìm kiếm theo Tên Bác sĩ (Bắc cầu qua bảng User sử dụng regex)
  if (search) {
    const mongooseUser = mongoose.models.User || mongoose.model("User");
    const matchingUsers = await mongooseUser.find({
      name: { $regex: search, $options: "i" },
    }).select("_id").lean();
    
    const userIds = matchingUsers.map((u) => u._id);
    filter.userId = { $in: userIds };
  }

 if (specialty) {
    const specialtyDoc = await Specialty.findOne({ name: specialty }).lean() as any;
    if (specialtyDoc) {
      filter.specialtyId = specialtyDoc._id;
    } else {
      return NextResponse.json({ success: true, data: [], pagination: { page: 1, pages: 0, total: 0 } });
    }
  }
  // Sửa từ filter.rating sang filter["rating.average"] khớp chính xác với Mongoose Model thiết kế ban đầu
  if (rating)    filter["rating.average"] = { $gte: parseFloat(rating) };

  // ─── Days filter ───────────────────────────────────────────────────────────
  // Must be done BEFORE other _id-touching filters and merged with $and,
  // because a plain `filter._id = X` would overwrite a previous assignment.
  let dayFilterIds: mongoose.Types.ObjectId[] | null = null;

  if (days) {
    const selectedDays = days.split(",").map((d) => d.trim()).filter(Boolean);

    if (selectedDays.length > 0) {
      const matchingDoctors = await Slot.aggregate([
        {
          // Only look at unbooked slots whose day is one of the selected ones.
          $match: {
            isBooked: false,
            date: { $in: selectedDays },
          },
        },
        {
          // Collect the distinct days each doctor has among the selected ones.
          $group: {
            _id: "$doctorId",
            uniqueDays: { $addToSet: "$date" },
          },
        },
        {
          // Keep only doctors that have EVERY selected day present.
          $match: {
            $expr: {
              $eq: [{ $size: "$uniqueDays" }, selectedDays.length],
            },
          },
        },
        {
          // Return just the doctorId field so we can cast it cleanly.
          $project: { _id: 1 },
        },
      ]);

      // ── Bug fix 1: cast each returned _id to ObjectId ──────────────────────
      // The `doctorId` field in slots may be stored as a plain String instead
      // of an ObjectId. When we hand those raw values to Doctor.find({ _id: $in })
      // the comparison silently fails because String ≠ ObjectId in MongoDB.
      dayFilterIds = matchingDoctors.map((d) => {
        try {
          return new mongoose.Types.ObjectId(d._id.toString());
        } catch {
          return d._id; // already an ObjectId — leave it
        }
      });
    }
  }

  // ── Bug fix 2: don't overwrite filter._id — merge with $and ───────────────
  // If another part of the code (e.g. available-only logic) also sets
  // filter._id, a plain `filter._id = { $in: dayFilterIds }` would overwrite
  // it.  Using $and is the safe way to compose _id constraints.
  if (dayFilterIds !== null) {
    const dayCondition = { _id: { $in: dayFilterIds } };
    if (filter.$and) {
      filter.$and.push(dayCondition);
    } else {
      filter.$and = [dayCondition];
    }
  }

  // ─── Time-of-day filter ────────────────────────────────────────────────────
  // This derives ANOTHER set of qualifying doctorIds, so it must also use $and.
  if (timeOfDay) {
    let hourRange: { $gte?: number; $lt?: number } = {};
    if (timeOfDay === "morning")   hourRange = { $gte: 6,  $lt: 12 };
    if (timeOfDay === "afternoon") hourRange = { $gte: 12, $lt: 17 };
    if (timeOfDay === "evening")   hourRange = { $gte: 17, $lt: 21 };

    const slotQuery: Record<string, any> = { isBooked: false };
    if (Object.keys(hourRange).length) {
      slotQuery.$expr = {
        $and: [
          { $gte: [{ $toInt: { $substr: ["$time", 0, 2] } }, hourRange.$gte ?? 0] },
          { $lt:  [{ $toInt: { $substr: ["$time", 0, 2] } }, hourRange.$lt  ?? 24] },
        ],
      };
    }

    const timeSlots = await Slot.aggregate([
      { $match: slotQuery },
      { $group: { _id: "$doctorId" } },
    ]);

    const timeIds = timeSlots.map((d) => {
      try { return new mongoose.Types.ObjectId(d._id.toString()); }
      catch { return d._id; }
    });

    const timeCondition = { _id: { $in: timeIds } };
    if (filter.$and) {
      filter.$and.push(timeCondition);
    } else {
      filter.$and = [timeCondition];
    }
  }

// ─── Available-only filter ─────────────────────────────────────────────────
  if (available === "true") {
    // Lấy ngày hiện tại định dạng YYYY-MM-DD để tránh hiển thị slot trống trong quá khứ
    const todayStr = new Date().toISOString().split("T")[0];

    const availSlots = await Slot.aggregate([
      { 
        $match: { 
          isBooked: false,
          date: { $gte: todayStr } // Chỉ lấy các lịch trống từ hôm nay trở đi
        } 
      },
      { $group: { _id: "$doctorId" } },
    ]);

    const availIds = availSlots.map((d) => {
      try { return new mongoose.Types.ObjectId(d._id.toString()); }
      catch { return d._id; }
    });

    const availCondition = { _id: { $in: availIds } };
    if (filter.$and) {
      filter.$and.push(availCondition);
    } else {
      filter.$and = [availCondition];
    }
  }

  // ─── Query doctors ─────────────────────────────────────────────────────────
  const page = parseInt(searchParams.get("page") || "1");
  const limit = 9;
  const skip = (page - 1) * limit;

  const total = await Doctor.countDocuments(filter);
  const doctors = await Doctor.find(filter)
    .populate("userId", "name email")
    .populate("specialtyId", "name")
    .skip(skip)
    .limit(limit)
    .lean();
  return NextResponse.json({
    success: true,
    data: doctors,
    pagination: {
      page,
      pages: Math.ceil(total / limit),
      total,
    },
  });
}