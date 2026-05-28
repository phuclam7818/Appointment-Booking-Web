"use client";

import React, { useState } from "react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  MessageSquare, 
  Send,
  LifeBuoy,
  Globe
} from "lucide-react";

export default function ContactPage() {
  const [pending, setPending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPending(true);
    // Giả lập gửi form
    setTimeout(() => setPending(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* --- HEADER --- */}
      <section className="pt-20 pb-12 bg-slate-50 border-b border-slate-100">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            How can we <span className="text-blue-600">help you?</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Have questions about booking? Our dedicated support team is here to assist you 24/7.
          </p>
        </div>
      </section>

      <section className="py-20 container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16">
          
          {/* --- LEFT SIDE: CONTACT INFO --- */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <h2 className="text-2xl font-bold mb-8 text-slate-900">Contact Information</h2>
              <div className="space-y-6">
                {[
                  { 
                    icon: <Phone className="w-5 h-5" />, 
                    title: "Phone", 
                    detail: "+84 (24) 1234-5678", 
                    sub: "Mon-Fri from 8am to 6pm" 
                  },
                  { 
                    icon: <Mail className="w-5 h-5" />, 
                    title: "Email", 
                    detail: "support@medibook.com", 
                    sub: "Our team will reply within 24h" 
                  },
                  { 
                    icon: <MapPin className="w-5 h-5" />, 
                    title: "Office", 
                    detail: "123 Tech Valley, District 1", 
                    sub: "Ho Chi Minh City, Vietnam" 
                  }
                ].map((item, i) => (
                  <div key={i} className="flex gap-5">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{item.title}</h4>
                      <p className="text-slate-600">{item.detail}</p>
                      <p className="text-sm text-slate-400">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Help Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-6 border border-slate-100 rounded-2xl bg-slate-50/50">
                <LifeBuoy className="w-6 h-6 text-blue-600 mb-4" />
                <h4 className="font-bold mb-2">Help Center</h4>
                <p className="text-sm text-slate-500 mb-4">Find answers to common questions instantly.</p>
                <button className="text-sm font-bold text-blue-600 hover:underline">Go to FAQ &rarr;</button>
              </div>
            </div>
          </div>

          {/* --- RIGHT SIDE: CONTACT FORM --- */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-100 shadow-2xl shadow-slate-200/50 rounded-[2.5rem] p-8 md:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Subject</label>
                  <select className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none">
                    <option>General Inquiry</option>
                    <option>Booking Issue</option>
                    <option>Technical Support</option>
                    <option>Join as Doctor</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
                  <textarea 
                    rows={5}
                    placeholder="Tell us how we can help..."
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
                    required
                  ></textarea>
                </div>

                <button 
                  disabled={pending}
                  className="w-full bg-blue-600 text-white font-bold py-5 rounded-2xl shadow-xl shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:hover:translate-y-0"
                >
                  {pending ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Send Message <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
                <p className="text-center text-xs text-slate-400 mt-4">
                  By clicking send, you agree to our Terms of Service and Privacy Policy.
                </p>
              </form>
            </div>
          </div>

        </div>
      </section>

      {/* --- MAP / GLOBAL SUPPORT --- */}
      <section className="py-20 bg-slate-900 text-white overflow-hidden">
        <div className="container mx-auto px-6 text-center relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-blue-500/10 blur-[120px] -z-0" />
          <Globe className="w-16 h-16 text-blue-500 mx-auto mb-8 opacity-50" />
          <h2 className="text-3xl font-bold mb-6 relative z-10">Supporting patients globally</h2>
          <p className="text-slate-400 max-w-xl mx-auto relative z-10">
            MediBook is expanding rapidly. We currently support clinics across 15+ major cities with a 98.5% customer satisfaction rate.
          </p>
        </div>
      </section>
    </div>
  );
}