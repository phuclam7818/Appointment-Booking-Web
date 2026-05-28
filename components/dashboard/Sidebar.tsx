"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarClock,
  UserCog,
  ClipboardList,
  LogOut,
} from "lucide-react";
import LogOutModal from "../LogOutModal";
import { useSession, signOut } from "next-auth/react";

const Sidebar = ({ onClose }: { onClose?: () => void }) => {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const menuItems = [
    {
      id: "overview",
      name: "Overview",
      href: "/dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      id: "appointment",
      name: "Appointments",
      href: "/dashboard/appointment-management",
      icon: <ClipboardList size={20} />,
    },
    {
      id: "timeline",
      name: "Config Timeline",
      href: "/dashboard/timeline",
      icon: <CalendarClock size={20} />,
    },
    {
      id: "profile",
      name: "Profile Management",
      href: "/dashboard/profile",
      icon: <UserCog size={20} />,
    },
  ];

  const handleNavigation = () => {
    if (onClose) onClose();
  };

  return (
    <>
      <div className="h-screen w-64 bg-white border-r border-gray-200 flex flex-col shadow-lg">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-blue-600">MediBook</h1>
          <p className="text-xs text-gray-400 font-medium">DOCTOR DASHBOARD</p>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {menuItems.map((item) => {
            // check the active item based on URL
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={handleNavigation}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* User Info at Bottom */}
        <div className="px-4 py-3 border-t border-gray-100 bg-slate-50">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0">
              {session?.user?.name?.[0] || "U"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-slate-900 truncate">
                {session?.user?.name || "User"}
              </p>
              <p className="text-[10px] text-slate-500 truncate">
                {session?.user?.email || ""}
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-gray-100">
          <button
            onClick={() => {
              setShowLogoutModal(true);
            }}
            className="cursor-pointer w-full flex items-center space-x-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>

      <LogOutModal
        isOpen={showLogoutModal}
        title="Logout?"
        message="Are you sure you want to sign out?"
        confirmText="Yes, Sign Out"
        cancelText="Stay logged in"
        onConfirm={() => signOut({ callbackUrl: "/" })}
        onCancel={() => setShowLogoutModal(false)}
        type="danger"
      />
    </>
  );
};

export default Sidebar;
