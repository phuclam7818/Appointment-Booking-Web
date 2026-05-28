"use client";

import React from "react";
import Link from "next/link";
import { 
  Target, 
  Zap, 
  ShieldCheck, 
  BarChart3, 
  Cpu, 
  Search, 
  ArrowRight,
  Heart,
  Globe,
  Lock,
  CalendarDays
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      
      {/* --- HERO SECTION --- */}
      <section className="relative py-24 px-10 bg-slate-900 text-white overflow-hidden rounded-xl">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-0">
          <div className="absolute -top-[10%] -right-[10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px]" />
          <div className="absolute -bottom-[10%] -left-[10%] w-[50%] h-[50%] bg-indigo-600/20 rounded-full blur-[120px]" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
              <Zap className="w-3 h-3" /> Our Story
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-[1.1]">
              Redefining the <span className="text-blue-500">Patient</span> Experience.
            </h1>
            <p className="text-lg md:text-xl text-slate-400 leading-relaxed">
              MediBook is a next-generation healthcare ecosystem. We use agentic AI 
              and real-time data to bridge the gap between providers and patients, 
              making quality care accessible to everyone, everywhere.
            </p>
          </div>
        </div>
      </section>

      {/* --- STATS / MISSION --- */}
      <section className="py-24 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-blue-100 rounded-[2rem] -rotate-2 -z-10" />
            <img 
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000" 
              alt="Medical Technology" 
              className="rounded-[2rem] shadow-2xl object-cover h-[400px] w-full"
            />
          </div>
          
          <div>
            <div className="flex items-center gap-3 text-blue-600 font-bold mb-4">
              <Target className="w-5 h-5" />
              <span className="uppercase tracking-widest text-sm">Our Mission</span>
            </div>
            <h2 className="text-4xl font-bold mb-6 text-slate-900">Healthcare scheduling without the friction.</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              We empower patients with transparent choices and provide doctors with 
              autonomous digital tools. By automating the administrative burden, 
              we allow medical professionals to focus on **delivering exceptional care.**
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="block text-4xl font-black text-blue-600 mb-1">99%</span>
                <span className="text-sm font-bold text-slate-500 uppercase tracking-tight">Wait Time Reduction</span>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="block text-4xl font-black text-blue-600 mb-1">24/7</span>
                <span className="text-sm font-bold text-slate-500 uppercase tracking-tight">Instant Scheduling</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES GRID (BENTO STYLE) --- */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">The MediBook Difference</h2>
            <p className="text-slate-500 italic">Focused on efficiency and seamless healthcare access.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1: Seamless Booking */}
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <CalendarDays className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4">Instant Appointment</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                No more phone calls or waiting on hold. View real-time availability 
                of specialists and secure your slot in less than 60 seconds.
              </p>
            </div>

            {/* Feature 2: Provider Ecosystem */}
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4">Clinic Management</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                A robust operating system for clinics to manage shifts, track 
                daily appointments, and streamline patient flow without paperwork.
              </p>
            </div>

            {/* Feature 3: Verified Trust */}
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4">Verified Specialists</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Every doctor on our platform undergoes a rigorous verification 
                process. Review authentic patient feedback to make informed decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CORE VALUES --- */}
      <section className="py-24 container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl font-bold mb-4">The values that drive us.</h2>
            <p className="text-slate-500">How we maintain the highest standards in digital health.</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <Heart className="text-rose-500" />, t: "Patient First", d: "Every line of code is written to improve patient outcomes." },
            { icon: <Lock className="text-blue-500" />, t: "Privacy by Design", d: "End-to-end encryption for all medical records and data." },
            { icon: <Globe className="text-emerald-500" />, t: "Accessibility", d: "Healthcare should be available regardless of location." },
            { icon: <ShieldCheck className="text-amber-500" />, t: "Verified Only", d: "Strict vetting process for all providers on our platform." },
          ].map((v, i) => (
            <div key={i} className="space-y-4">
              <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center">
                {v.icon}
              </div>
              <h4 className="font-bold text-slate-900">{v.t}</h4>
              <p className="text-sm text-slate-500 leading-relaxed">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- TECH STACK --- */}
      <section className="py-20 border-t border-slate-100 bg-white">
        <div className="container mx-auto px-6 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em] mb-10">Built with Enterprise Grade Tech</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all">
            <span className="font-black text-2xl text-slate-900">NEXT.JS</span>
            <span className="font-black text-2xl text-slate-900">TYPESCRIPT</span>
            <span className="font-black text-2xl text-slate-900">MONGODB</span>
            <span className="font-black text-2xl text-slate-900">TAILWIND</span>
            <span className="font-black text-2xl text-slate-900">NODEJS</span>
          </div>
        </div>
      </section>

      {/* --- CALL TO ACTION --- */}
      <section className="py-24 container mx-auto px-6">
        <div className="relative bg-blue-600 rounded-2xl p-12 md:p-20 text-white overflow-hidden shadow-2xl shadow-blue-200">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
          
          <div className="relative z-10 flex flex-col items-center text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 max-w-2xl leading-tight">
              Ready to transform your healthcare experience?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link
                href="/doctors"
                className="bg-white text-blue-600 font-bold py-4 px-10 rounded-2xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
              >
                Find a Doctor <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/login"
                className="bg-blue-700/50 backdrop-blur-md border border-blue-400 text-white font-bold py-4 px-10 rounded-2xl hover:bg-blue-700 transition-all"
              >
                Join as Provider
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}