"use client";

import React from "react";
import Link from "next/link";
import { 
  Search, 
  Calendar, 
  Star, 
  ArrowRight, 
  CheckCircle2, 
  Users, 
  ShieldCheck, 
  MapPin,
  Stethoscope,
  Activity
} from "lucide-react";
import { UserCheck, CalendarDays, CheckCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="w-full bg-white text-slate-900 selection:bg-blue-100 selection:text-blue-700">
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Trang trí nền (Gradient nhạt) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-blue-50 via-transparent to-transparent -z-10" />
        
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-8 animate-fade-in">
            <Activity className="w-4 h-4" />
            <span>Next-Gen Healthcare Booking</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
            Find and book your <br />
            <span className="text-blue-600 italic font-medium">perfect doctor</span> instantly.
          </h1>

          <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Skip the waiting room. Access over 500+ verified specialists with real-time availability and instant confirmation.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/doctors"
              className="w-full sm:w-auto bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
            >
              Find a Doctor <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/about"
              className="w-full sm:w-auto bg-white text-slate-600 border border-slate-200 px-8 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all duration-300"
            >
              How it works
            </Link>
          </div>

          {/* Trust Elements */}
          <div className="mt-16 flex flex-wrap justify-center items-center gap-8 text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-green-500" />
              <span className="text-sm font-medium">HIPAA Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span className="text-sm font-medium">Verified Professionals</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION (Glassmorphism) --- */}
      <section className="px-6 -mt-16 relative z-20">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 bg-white border border-slate-100 shadow-2xl shadow-slate-200/50 rounded-[2.5rem] p-8 md:p-12">
          {[
            { label: "Active Doctors", val: "15+", icon: <Stethoscope className="text-blue-500" /> },
            { label: "Happy Patients", val: "100+", icon: <Users className="text-indigo-500" /> },
            { label: "Specialties", val: "5+", icon: <Activity className="text-rose-500" /> },
            { label: "Average Rating", val: "4.9/5", icon: <Star className="text-amber-500 fill-amber-500" /> },
          ].map((item, i) => (
            <div key={i} className="text-center md:text-left space-y-1">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                {item.icon}
                <span className="text-2xl md:text-3xl font-black text-slate-900">{item.val}</span>
              </div>
              <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- FEATURES SECTION --- */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Core Features</h2>
              <h3 className="text-4xl md:text-5xl font-bold leading-tight">Modern solutions for <br/> healthcare access</h3>
            </div>
            <p className="text-slate-500 text-lg max-w-sm">
              We've simplified the entire process so you can focus on what matters: your recovery.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Search className="w-8 h-8 text-blue-600" />,
                title: "Smart Discovery",
                desc: "Filter by specialty, location, insurance, and hospital affiliation in milliseconds.",
                color: "bg-blue-50"
              },
              {
                icon: <Calendar className="w-8 h-8 text-indigo-600" />,
                title: "Real-time Booking",
                desc: "No more phone calls. See exact open slots and book 24/7 from any device.",
                color: "bg-indigo-50"
              },
              {
                icon: <Star className="w-8 h-8 text-amber-600" />,
                title: "Verified Feedback",
                desc: "Trust 100% authentic patient reviews verified through our appointment system.",
                color: "bg-amber-50"
              }
            ].map((f, i) => (
              <div key={i} className="group p-8 rounded-[2rem] border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-50 transition-all duration-300">
                <div className={`${f.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                  {f.icon}
                </div>
                <h4 className="text-xl font-bold mb-4 text-slate-900">{f.title}</h4>
                <p className="text-slate-500 leading-relaxed text-sm md:text-base">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- PROCESS SECTION --- */}
      <section className="py-10 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">How it works</h2>
            <h3 className="text-4xl font-bold text-slate-900 mb-6">Simple 4-step process to <br /> get your medical care</h3>
            <p className="text-slate-500 text-lg">We’ve streamlined the medical booking experience to be as smooth as possible.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-12 relative">
            {/* Nối các bước bằng đường kẻ ngang (chỉ hiện trên desktop) */}
            <div className="hidden md:block absolute top-1/4 left-0 w-full h-[2px] bg-slate-100 -z-10" />

            {[
              {
                icon: <Search className="w-6 h-6" />,
                step: "01",
                title: "Search Doctor",
                desc: "Search by specialty, location, or clinic name."
              },
              {
                icon: <UserCheck className="w-6 h-6" />,
                step: "02",
                title: "View Profile",
                desc: "Check experience, reviews, and past patient feedback."
              },
              {
                icon: <CalendarDays className="w-6 h-6" />,
                step: "03",
                title: "Book Slot",
                desc: "Choose a real-time available slot that fits you."
              },
              {
                icon: <CheckCircle className="w-4 h-4" />,
                step: "04",
                title: "Done!",
                desc: "Receive instant confirmation and reminders."
              }
            ].map((item, i) => (
              <div key={i} className="group flex flex-col items-center text-center">
                {/* Circle Icon Container */}
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-white border-2 border-slate-100 rounded-full flex items-center justify-center text-blue-600 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-xl shadow-slate-100 group-hover:shadow-blue-200">
                    {item.icon}
                  </div>
                  {/* Step Badge */}
                  <div className="absolute -top-2 -right-2 bg-slate-900 text-white text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
                    {item.step}
                  </div>
                </div>

                <h4 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h4>
                <p className="text-slate-500 text-sm leading-relaxed px-4">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
          
          {/* Nút Call to Action phụ */}
          <div className="mt-20 text-center">
            <button className="text-slate-400 text-sm font-medium hover:text-blue-600 transition-colors flex items-center gap-2 mx-auto">
              Need help? Contact our support team 24/7
            </button>
          </div>
        </div>
      </section>

      {/* --- STEPS SECTION --- */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-blue-600 rounded-[3rem] overflow-hidden relative shadow-2xl">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
            
            <div className="relative z-10 grid lg:grid-cols-2 items-center">
              <div className="p-12 md:p-20 text-white">
                <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to take control of your health?</h2>
                <div className="space-y-8">
                  {[
                    { n: "01", t: "Find Specialist", d: "Search our directory for the right expert for you." },
                    { n: "02", t: "Pick a Time", d: "Choose a slot that fits your busy schedule." },
                    { n: "03", t: "Get Notified", d: "Receive instant SMS & Email confirmations." },
                  ].map((s, i) => (
                    <div key={i} className="flex gap-6">
                      <span className="text-blue-300 font-mono text-xl">{s.n}</span>
                      <div>
                        <h5 className="text-xl font-bold mb-1">{s.t}</h5>
                        <p className="text-blue-100/80">{s.d}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link
                  href="/doctors"
                  className="mt-12 inline-flex bg-white text-blue-600 px-10 py-4 rounded-2xl font-bold hover:bg-blue-50 transition-colors"
                >
                  Start Booking Now
                </Link>
              </div>
              <div className="hidden lg:block relative h-full min-h-[600px]">
                <img 
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000" 
                  alt="Doctor" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}