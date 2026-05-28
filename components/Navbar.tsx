"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";
import { Menu, MenuButton, MenuItem, MenuItems, Transition, Dialog, DialogPanel } from "@headlessui/react";
import { Fragment } from "react";
import { Menu as MenuIcon, X, User, Calendar, LogOut, ChevronDown } from "lucide-react";
import LogOutModal from "./LogOutModal";

type UserRole = "doctor" | "patient";

interface CustomUser {
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role?: UserRole;
}

export default function Navbar() {
  const { data: session } = useSession();
  const user = session?.user as CustomUser | undefined;
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-blue-600">
            🏥 <span>MediBook</span>
          </Link>

          {/* Menu chính */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <Link href="/doctors" className="hover:text-blue-600 transition">Find Doctors</Link>
            <Link href="/about" className="hover:text-blue-600 transition">About</Link>
            <Link href="/contact" className="hover:text-blue-600 transition">Contact us</Link>
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {session ? (
              <Menu as="div" className="relative inline-block text-left">
                {/* Nút bấm mở Menu */}
                <MenuButton className="flex items-center gap-2 bg-gray-50 hover:bg-gray-100 px-3 py-1.5 rounded-full border border-gray-200 transition">
                  <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-semibold">
                    {user?.name?.charAt(0) || "U"}
                  </div>
                  <span className="text-sm font-medium text-gray-700 hidden sm:block">
                    {user?.name}
                  </span>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </MenuButton>

                {/* Danh sách các item trong Menu */}
                <Transition
                  as={Fragment}
                  enter="transition ease-out duration-100"
                  enterFrom="transform opacity-0 scale-95"
                  enterTo="transform opacity-100 scale-100"
                  leave="transition ease-in duration-75"
                  leaveFrom="transform opacity-100 scale-100"
                  leaveTo="transform opacity-0 scale-95"
                >
                  <MenuItems className="absolute right-0 mt-2 w-52 origin-top-right divide-y divide-gray-100 rounded-xl bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-[60]">
                    <div className="px-1 py-1">
                      <MenuItem>
                        {({ focus }) => (
                          <Link
                            href="/profile"
                            className={`${
                              focus ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                            } group flex w-full items-center rounded-lg px-3 py-2 text-sm transition`}
                          >
                            My Profile
                          </Link>
                        )}
                      </MenuItem>
                      <MenuItem>
                        {({ focus }) => (
                          <Link
                            href="/appointments"
                            className={`${
                              focus ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                            } group flex w-full items-center rounded-lg px-3 py-2 text-sm transition`}
                          >
                            My Appointments
                          </Link>
                        )}
                      </MenuItem>
                    </div>

                    <div className="px-1 py-1">
                      {user?.role === "doctor" && (
                        <MenuItem>
                          {({ focus }) => (
                            <Link
                              href="/dashboard"
                              className={`${
                                focus ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                              } group flex w-full items-center rounded-lg px-3 py-2 text-sm transition`}
                            >
                              Dashboard
                            </Link>
                          )}
                        </MenuItem>
                      )}
                      <MenuItem>
                        {({ focus }) => (
                          <button
                            onClick={() => setShowLogoutModal(true)}
                            className={`${
                              focus ? 'bg-red-50 text-red-600' : 'text-red-500'
                              } group flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium transition`}
                          >
                            Sign out
                          </button>
                        )}
                      </MenuItem>
                    </div>
                  </MenuItems>
                </Transition>
              </Menu>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-blue-600">Sign in</Link>
                <Link href="/register" className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-blue-700 transition">Get Started</Link>
              </div>
            )}
          </div>

          <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
            >
              <MenuIcon className="w-6 h-6" />
          </button>
        </div>
      </nav>

      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="relative z-[100]">
        {/* Backdrop (Lớp phủ mờ) */}
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm transition-opacity" />

        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <Transition
                show={mobileMenuOpen}
                as={Fragment}
                enter="transform transition ease-in-out duration-300"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transform transition ease-in-out duration-300"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
              >
                <DialogPanel className="pointer-events-auto w-screen max-w-xs">
                  <div className="flex h-full flex-col bg-white shadow-2xl">
                    {/* Header Sidebar */}
                    <div className="flex items-center justify-between px-6 py-5 border-b border-gray-50">
                      <span className="font-bold text-blue-600 text-lg">Menu</span>
                      <button onClick={() => setMobileMenuOpen(false)} className="p-2 -mr-2 text-gray-400 hover:text-gray-500">
                        <X className="w-6 h-6" />
                      </button>
                    </div>

                    {/* Links Sidebar */}
                    <div className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                      {session && (
                        <div className="mb-6 px-2 flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
                           <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                            {user?.name?.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-gray-900">{user?.name}</p>
                            <p className="text-xs text-gray-500">{user?.email}</p>
                          </div>
                        </div>
                      )}
                      
                      <Link href="/doctors" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-lg">Find Doctors</Link>
                      <Link href="/appointments" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-lg">My Appointments</Link>
                      <Link href="/profile" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-lg">Profile Settings</Link>
                      {user?.role === "doctor" && (
                        <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-base font-medium text-blue-600 hover:bg-blue-50 rounded-lg">Dashboard</Link>
                      )}
                    </div>

                    {/* Bottom Sidebar */}
                    <div className="border-t border-gray-100 p-6">
                      {session ? (
                        <button
                          onClick={() => { setMobileMenuOpen(false); setShowLogoutModal(true); }}
                          className="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 py-3 rounded-xl font-semibold hover:bg-red-100 transition"
                        >
                          <LogOut className="w-5 h-5" /> Sign out
                        </button>
                      ) : (
                        <div className="grid grid-cols-2 gap-4">
                          <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center py-3 text-sm font-bold text-gray-700 border border-gray-200 rounded-xl">Sign in</Link>
                          <Link href="/register" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center py-3 text-sm font-bold text-white bg-blue-600 rounded-xl">Join Now</Link>
                        </div>
                      )}
                    </div>
                  </div>
                </DialogPanel>
              </Transition>
            </div>
          </div>
        </div>
      </Dialog>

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
}