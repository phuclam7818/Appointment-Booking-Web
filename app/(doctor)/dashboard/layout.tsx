"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { useState } from "react";
import { Menu, X, Loader2 } from "lucide-react";
import { useSession } from "next-auth/react";
import { notFound } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { data: session, status } = useSession();

  // 1. Trạng thái Loading
  if (status === "loading") {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4 bg-white">
        <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
        <p className="text-slate-400 font-bold text-xs uppercase tracking-widest animate-pulse">
          Verifying security credentials...
        </p>
      </div>
    );
  }

  // 2. Kiểm tra phân quyền (Ép kiểu as any để xóa bỏ lỗi gạch đỏ trường 'role')
  if (status === "authenticated" && (session?.user as any)?.role === "patient") {
    notFound();
  }

  // 3. Render Giao diện
  return (
    <div className="flex h-screen overflow-hidden bg-white">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-4 left-4 z-40 md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed md:static inset-y-0 left-0 z-30 transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Mobile Overlay - Đã sửa lỗi thừa dấu ngoặc đóng cú pháp cũ */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto bg-white">
        <main className="p-4 sm:p-6 md:p-8">{children}</main>
      </div>
    </div>
  );
}