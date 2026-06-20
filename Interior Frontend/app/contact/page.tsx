"use client";

import React, { useState } from "react";
import { 
  PhoneCall, 
  Mail, 
  MapPin, 
  Calendar, 
  ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { submitEnquiry } from "@/app/services/customer/enquiryService";
import { toast } from "sonner";

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState<"inquiry" | "booking">("inquiry");
  
  const [inquiryForm, setInquiryForm] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "Residential",
    message: "",
  });

  const [bookingForm, setBookingForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    timeSlot: "11:00 AM - 01:00 PM",
    meetingType: "In-Person Office Meeting",
  });

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitEnquiry(
        inquiryForm.name,
        inquiryForm.email,
        inquiryForm.phone,
        inquiryForm.projectType,
        inquiryForm.message
      );
      toast.success("Enquiry submitted successfully", {
        description: "Our team will reach out to you shortly.",
      });
      setInquiryForm({ name: "", email: "", phone: "", projectType: "Residential", message: "" });
    } catch (err: any) {
      toast.error("Failed to submit enquiry", {
        description: err.message || "Please check your details and try again.",
      });
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitEnquiry(
        bookingForm.name,
        bookingForm.email,
        bookingForm.phone,
        `Booking - ${bookingForm.meetingType}`,
        `Requested Date: ${bookingForm.date}\nPreferred Slot: ${bookingForm.timeSlot}`
      );
      toast.success("Consultation booked successfully", {
        description: `We've logged your ${bookingForm.meetingType} for ${bookingForm.date}.`,
      });
      setBookingForm({ name: "", email: "", phone: "", date: "", timeSlot: "11:00 AM - 01:00 PM", meetingType: "In-Person Office Meeting" });
    } catch (err: any) {
      toast.error("Failed to book consultation", {
        description: err.message || "Please check your details and try again.",
      });
    }
  };

  return (
    <div className="bg-warm pt-32 pb-20 relative overflow-hidden min-h-screen">
      {/* Background elegant lines */}
      <div className="absolute left-[8%] top-0 h-full w-[1px] bg-sand/10 pointer-events-none" />
      <div className="absolute right-[8%] top-0 h-full w-[1px] bg-sand/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-xl md:text-2xl lg:text-3xl uppercase tracking-[0.45em] font-semibold text-gold block mb-3">
            Get In Touch
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left panel: Info & Office details */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-[0.3em] font-bold text-gold">Direct Channels</span>
              <p className="text-sm font-light text-stone leading-relaxed">
                Connect with our premium spatial delivery cell to schedule project site audits or obtain transparent locked-in cost matrices.
              </p>
            </div>

            <div className="space-y-6 text-sm text-stone-dark leading-relaxed font-light">
              <div className="flex items-start space-x-4 border-l border-sand/30 pl-4 py-1">
                <MapPin className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-serif text-base font-bold text-charcoal">ELARC Studio</h4>
                  <p className="text-xs mt-1 text-stone">1201, 7 Business Square, Shivajinagar, Pune - 411016.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 border-l border-sand/30 pl-4 py-1">
                <PhoneCall className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-serif text-base font-bold text-charcoal">Voice & WhatsApp</h4>
                  <a href="tel:+918605656686" className="text-xs mt-1 block text-stone hover:text-gold transition-colors">
                    +91 8605656686
                  </a>
                  <a 
                    href="https://wa.me/918605656686?text=Hello%20ELARC,%20I%20would%20like%20to%20discuss%20an%20interior%20project." 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-gold hover:text-charcoal block mt-1 transition-all"
                  >
                    Quick WhatsApp Chat ➔
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4 border-l border-sand/30 pl-4 py-1">
                <Mail className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-serif text-base font-bold text-charcoal">Corporate Email</h4>
                  <a href="mailto:elarcinterior@gmail.com" className="text-xs mt-1 block text-stone hover:text-gold transition-colors">
                    elarcinterior@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Google Maps embed */}
            <div className="h-64 w-full border border-sand/20 rounded-sm overflow-hidden relative shadow-sm">
              <iframe
                title="ELARC Pune Office Location"
                src="https://maps.google.com/maps?q=7%20Business%20Square%20Shivajinagar%20Pune%20411016&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="absolute inset-0 w-full h-full border-0 grayscale opacity-80 hover:grayscale-0 transition-all duration-500"
                allowFullScreen={false}
                loading="lazy"
              />
            </div>
          </div>

          {/* Right panel: Tabbed booking/inquiry module */}
          <div className="lg:col-span-6 lg:col-start-7 bg-warm-dark p-8 md:p-10 border border-sand/25 rounded-sm shadow-sm relative">
            
            {/* Tab switch control */}
            <div className="flex border-b border-sand/20 pb-4 mb-8 space-x-6 text-xs uppercase tracking-widest font-semibold text-stone">
              <button
                onClick={() => setActiveTab("inquiry")}
                className={cn("pb-2 transition-all relative", activeTab === "inquiry" && "text-charcoal")}
              >
                <span>Send Inquiry Brief</span>
                {activeTab === "inquiry" && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gold" />}
              </button>

              <button
                onClick={() => setActiveTab("booking")}
                className={cn("pb-2 transition-all relative", activeTab === "booking" && "text-charcoal")}
              >
                <span>Schedule Consultation</span>
                {activeTab === "booking" && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gold" />}
              </button>
            </div>

            {activeTab === "inquiry" ? (
              
              /* Inquiry form element */
              <form onSubmit={handleInquirySubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-stone font-semibold">Your Name</label>
                    <input
                      type="text"
                      required
                      value={inquiryForm.name}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                      placeholder="Vikram Sen"
                      className="w-full bg-warm border border-sand/30 focus:border-gold py-3 px-4 text-sm text-charcoal placeholder:text-stone-dark focus:outline-none transition-colors rounded-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-stone font-semibold">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={inquiryForm.phone}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full bg-warm border border-sand/30 focus:border-gold py-3 px-4 text-sm text-charcoal placeholder:text-stone-dark focus:outline-none transition-colors rounded-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-stone font-semibold">Email Address</label>
                    <input
                      type="email"
                      required
                      value={inquiryForm.email}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                      placeholder="client@monolith.in"
                      className="w-full bg-warm border border-sand/30 focus:border-gold py-3 px-4 text-sm text-charcoal placeholder:text-stone-dark focus:outline-none transition-colors rounded-sm"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-stone font-semibold">Project Scope</label>
                    <select
                      value={inquiryForm.projectType}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, projectType: e.target.value })}
                      className="w-full bg-warm border border-sand/30 focus:border-gold py-3 px-4 text-sm text-charcoal focus:outline-none transition-colors rounded-sm"
                    >
                      <option value="Residential">Residential Villas & Homes</option>
                      <option value="Commercial">Commercial Experience Boutique</option>
                      <option value="Corporate">Corporate Agile Office</option>
                      <option value="Turnkey">Full Turnkey Contracting</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider text-stone font-semibold">Message Description</label>
                  <textarea
                    rows={5}
                    required
                    value={inquiryForm.message}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                    placeholder="Provide footprint scale specifications, site details, and expected deadlines..."
                    className="w-full bg-warm border border-sand/30 focus:border-gold py-3 px-4 text-sm text-charcoal placeholder:text-stone-dark focus:outline-none transition-colors resize-none rounded-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full group flex items-center justify-center space-x-3 text-xs uppercase tracking-[0.2em] font-semibold py-4 bg-charcoal hover:bg-gold text-warm hover:text-charcoal transition-all duration-300 rounded-sm"
                >
                  <span>Submit Inquiry brief</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </button>
              </form>
            ) : (
              
              /* Schedulers consultation Booking form */
              <form onSubmit={handleBookingSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-stone font-semibold">Full Name</label>
                    <input
                      type="text"
                      required
                      value={bookingForm.name}
                      onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                      placeholder="Vikram Sen"
                      className="w-full bg-warm border border-sand/30 focus:border-gold py-3 px-4 text-sm text-charcoal placeholder:text-stone-dark focus:outline-none transition-colors rounded-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-stone font-semibold">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={bookingForm.phone}
                      onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full bg-warm border border-sand/30 focus:border-gold py-3 px-4 text-sm text-charcoal placeholder:text-stone-dark focus:outline-none transition-colors rounded-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-stone font-semibold">Email Address</label>
                    <input
                      type="email"
                      required
                      value={bookingForm.email}
                      onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                      placeholder="client@monolith.in"
                      className="w-full bg-warm border border-sand/30 focus:border-gold py-3 px-4 text-sm text-charcoal placeholder:text-stone-dark focus:outline-none transition-colors rounded-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-stone font-semibold">Consultation Date</label>
                    <input
                      type="date"
                      required
                      value={bookingForm.date}
                      onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                      className="w-full bg-warm border border-sand/30 focus:border-gold py-3 px-4 text-sm text-charcoal focus:outline-none transition-colors rounded-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-stone font-semibold">Time Slot</label>
                    <select
                      value={bookingForm.timeSlot}
                      onChange={(e) => setBookingForm({ ...bookingForm, timeSlot: e.target.value })}
                      className="w-full bg-warm border border-sand/30 focus:border-gold py-3 px-4 text-sm text-charcoal focus:outline-none transition-colors rounded-sm"
                    >
                      <option value="11:00 AM - 01:00 PM">11:00 AM - 01:00 PM (Morning Slot)</option>
                      <option value="02:00 PM - 04:00 PM">02:00 PM - 04:00 PM (Afternoon Slot)</option>
                      <option value="05:00 PM - 07:00 PM">05:00 PM - 07:00 PM (Evening Slot)</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-stone font-semibold">Meeting Format</label>
                    <select
                      value={bookingForm.meetingType}
                      onChange={(e) => setBookingForm({ ...bookingForm, meetingType: e.target.value })}
                      className="w-full bg-warm border border-sand/30 focus:border-gold py-3 px-4 text-sm text-charcoal focus:outline-none transition-colors rounded-sm"
                    >
                      <option value="In-Person Office Meeting">In-Person Office Meeting (Mumbai)</option>
                      <option value="Virtual Video Consultation">Virtual Video Consultation (Zoom)</option>
                      <option value="Project Site Consultation">Project Site Consultation (Audit)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full group flex items-center justify-center space-x-3 text-xs uppercase tracking-[0.2em] font-semibold py-4 bg-charcoal hover:bg-gold text-warm hover:text-charcoal transition-all duration-300 rounded-sm"
                >
                  <Calendar className="w-4 h-4 text-gold" />
                  <span>Lock-in Schedule</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
