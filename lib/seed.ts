import mongoose from "mongoose";
import { connectDB } from "./db";
import { User, Doctor, Slot, Specialty } from "@/models";

const seedDatabase = async () => {
  try {
    await connectDB();
    console.log("🌱 Seeding 20 doctors with custom availability...");

    // 1. Dọn dẹp dữ liệu cũ
    await Promise.all([
      User.deleteMany({}),
      Doctor.deleteMany({}),
      Slot.deleteMany({}),
      Specialty.deleteMany({}),
    ]);

    // 2. Tạo Chuyên khoa
    const specialties = await Specialty.insertMany([
      { name: "Cardiology" }, { name: "Pediatrics" }, { name: "Dermatology" },
      { name: "Neurology" }, { name: "Orthopedics" }
    ]);

    // 3. Danh sách 20 bác sĩ (Rút gọn)
    const doctorNames = [
      "Nguyễn Văn An", "Trần Thị Bình", "Lê Minh Châu", "Phạm Thị Dung", "Hoàng Văn Em",
      "Huỳnh Ngọc Phan", "Đặng Quang Hùng", "Bùi Thị Hương", "Vũ Minh Khánh", "Đỗ Lan Anh",
      "Ngô Gia Bảo", "Lý Thu Thảo", "Trịnh Công Sơn", "Mai Thu Huyền", "Đoàn Nguyên Đức",
      "Lương Bách Chiến", "Quách Gia", "Tạ Đình Phong", "Phan Thanh Hải", "Hồ Xuân Hương"
    ];

    const medicalImages = [
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400",
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400",
      "https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=400",
      "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=400",
      "https://images.unsplash.com/photo-1551076805-e1869033e561?w=400",
    ];

    const usersData = doctorNames.map((name, i) => ({
      name: `Dr. ${name}`,
      email: `doctor${i + 1}@medibook.vn`,
      role: "doctor",
    }));

    const createdUsers = await User.insertMany(usersData);

    const doctorsData = createdUsers.map((user, i) => {
      const specIdx = i % specialties.length;
      return {
        userId: user._id,
        specialtyId: specialties[specIdx]._id,
        experience: 5 + (i % 10),
        avatar: medicalImages[specIdx],
        bio: `Chuyên gia đầu ngành với nhiều năm kinh nghiệm.`,
        rating: { average: 4.5 + (Math.random() * 0.5), count: 20 + i },
      };
    });

    const createdDoctors = await Doctor.insertMany(doctorsData);

    // 4. TẠO SLOTS (Giới hạn Max 6 slots mỗi bác sĩ)
    const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const timePool = ["08:00", "09:00", "10:00", "14:00", "15:00", "16:00"];
    const slots: any[] = [];

    createdDoctors.forEach((doctor, index) => {
      // --- KỊCH BẢN DEMO ---
      
      // Kịch bản A: 2 bác sĩ cuối (index 18, 19) KHÔNG CÓ SLOT NÀO (No Schedule)
      if (index >= 18) return;

      // Kịch bản B: 3 bác sĩ (index 15, 16, 17) CÓ SLOT NHƯNG BỊ BOOK HẾT (Full)
      const isFullyBooked = index >= 15 && index < 18;

      // Tạo ngẫu nhiên 4 đến 6 slots cho mỗi bác sĩ
      const maxSlots = Math.floor(Math.random() * 3) + 4; // 4, 5 hoặc 6
      
      // Xáo trộn thứ và giờ để chọn ngẫu nhiên
      const randomDays = [...weekdays].sort(() => 0.5 - Math.random());
      const randomTimes = [...timePool].sort(() => 0.5 - Math.random());

      for (let i = 0; i < maxSlots; i++) {
        slots.push({
          doctorId: doctor._id,
          date: randomDays[i % randomDays.length],
          time: randomTimes[i % randomTimes.length],
          // Nếu thuộc kịch bản B thì isBooked = true, ngược lại 10% ngẫu nhiên bị book
          isBooked: isFullyBooked ? true : Math.random() < 0.1,
        });
      }
    });

    await Slot.insertMany(slots);

    console.log(`✅ Seed thành công 20 bác sĩ!`);
    console.log(`- Max 6 slots/bác sĩ.`);
    console.log(`- Bác sĩ 16-18: Có lịch nhưng Kín chỗ (isBooked: true).`);
    console.log(`- Bác sĩ 19-20: Hoàn toàn không có lịch trực.`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Lỗi Seed:", err);
    process.exit(1);
  }
};

seedDatabase();