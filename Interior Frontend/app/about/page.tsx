"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Clock,
  ShieldCheck,
  Flame,
  Layers,
  Users,
  Target,
  Compass
} from "lucide-react";
import { brandPhilosophy } from "@/data/mockData";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const values = [
  {
    icon: Flame,
    title: "Form Follows Function",
    desc: "Every architectural line we outline serves a functional purpose, maximizing liveability, acoustic balance, and human circulation efficiency."
  },
  {
    icon: Layers,
    title: "Simplicity with Substance",
    desc: "Luxury is found in organic textures and minimalist patterns, not excessive ornamentation. We celebrate stone, wood grain, and natural daylight."
  },
  {
    icon: ShieldCheck,
    title: "Integrity First",
    desc: "Completely transparent procurement, locked-in BOQ pricing, and zero surprise hidden billing. Our promises are backed by structural guarantees."
  },
  {
    icon: Compass,
    title: "Client-Centric Synergy",
    desc: "We coordinate site logistics and custom material requirements in synergy with our clients' schedules, providing premium peace of mind."
  }
];

const milestones = [
  { year: "2018", title: "Inception of ELARC", desc: "Vikram Rawat leaves elite multinational engineering firm to start ELARC with a vision of high-precision turnkey execution." },
  { year: "2020", title: "First 50,000 Sqft Office", desc: "Delivered first massive corporate tech space, proving our direct material factory procurement pipeline." },
  { year: "2022", title: "Elite Residential Venture", desc: "Launched private high-rise villas and custom beachfront penthouse design division across coastal districts." },
  { year: "2024", title: "150,000+ Sqft Mark", desc: "Completed milestone scale deliverables for multinational brand headquarters, maintaining 100% cost-capped execution." },
  { year: "2026", title: "Bespoke Factory Expansion", desc: "Opened secondary custom millwork and wardrobe engineering workshop to offer faster turnkey delivery standards." }
];

export default function AboutPage() {
  return (
    <div className="bg-warm pt-32 pb-20 relative overflow-hidden">
      {/* Background elegant lines */}
      <div className="absolute left-[8%] top-0 h-full w-[1px] bg-sand/10 pointer-events-none" />
      <div className="absolute right-[8%] top-0 h-full w-[1px] bg-sand/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Page title */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <span className="text-sm uppercase tracking-[0.45em] font-bold text-gold block mb-3 animate-[fadeIn_0.6s_ease-out]">
            Our Architectural Identity
          </span>
          <h1 className="font-serif text-5xl md:text-7xl tracking-tight text-charcoal leading-none font-bold">
            Form follows function, <br />
            <span className="font-display italic font-light text-[#B39A74]  bg-gradient-to-r from-[#C8A96E] via-[#E8D5A3] to-[#A67C52] bg-clip-text text-transparent">simplicity</span> with substance.
          </h1>
        </div>


        {/* 2. Mission & Vision */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24 md:mb-36">
          <div className="bg-warm-dark p-8 md:p-12 border border-sand/20 rounded-sm">
            <div className="w-12 h-12 bg-gold/10 text-gold flex items-center justify-center rounded-full mb-6">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-4">Our Mission</h2>
            <p className="text-sm md:text-base text-stone leading-relaxed font-normal">
              {brandPhilosophy.mission}
            </p>
          </div>

          <div className="bg-warm-dark p-8 md:p-12 border border-sand/20 rounded-sm">
            <div className="w-12 h-12 bg-gold/10 text-gold flex items-center justify-center rounded-full mb-6">
              <Compass className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-4">Our Vision</h2>
            <p className="text-sm md:text-base text-stone leading-relaxed font-normal">
              {brandPhilosophy.vision}
            </p>
          </div>
        </section>

        {/* 4. Core Values Grid */}
        <section className="mb-24 md:mb-36">
          <div className="text-center mb-16 max-w-xl mx-auto">
            <span className="text-sm uppercase tracking-[0.4em] font-bold text-gold">Our Code of Craft</span>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal tracking-tight mt-4 font-bold">Brand Core Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="p-10 bg-warm border-2 border-sand/30 hover:border-gold hover:bg-warm-dark transition-all duration-300 rounded-sm shadow-sm">
                  <div className="w-10 h-10 bg-gold/10 text-gold flex items-center justify-center rounded-full mb-6">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-charcoal mb-3">{v.title}</h3>
                  <p className="text-sm text-stone leading-relaxed font-normal">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. Founder Story */}
        <section className="bg-gradient-to-br from-charcoal via-charcoal-lighter to-stone-dark text-warm p-8 md:p-16 rounded-sm mb-24 md:mb-36">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 relative h-[380px] md:h-[480px] rounded-sm overflow-hidden border border-sand/10">
              <img
                src={brandPhilosophy.founder.image}
                alt={brandPhilosophy.founder.name}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-xs uppercase tracking-widest text-gold block font-bold">Founder & Lead Architect</span>
                <span className="font-serif text-3xl font-bold text-warm mt-1 block">Ritesh Patil</span>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 space-y-6">
              <span className="text-sm uppercase tracking-[0.35em] text-gold font-bold">Visionary Leadership</span>
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight leading-tight font-bold">
                Architecting Trust in Execution
              </h2>
              <p className="text-base font-normal text-stone leading-relaxed">
                {brandPhilosophy.founder.bio}
              </p>
              <div className="grid grid-cols-2 gap-6 border-t border-sand/15 pt-6 text-sm text-stone tracking-wide">
                <div>
                  <span className="font-serif text-3xl font-extrabold text-warm block">12+ Years</span>
                  <span className="block mt-1 font-normal uppercase text-xs tracking-widest">Industry Stewardship</span>
                </div>
                <div>
                  <span className="font-serif text-3xl font-extrabold text-warm block">200K+ Sqft</span>
                  <span className="block mt-1 font-normal uppercase text-xs tracking-widest">Premium Spaces Delivered</span>
                </div>
              </div>
            </div>
          </div>
        </section>



        {/* 5. Company Achievements Timeline */}
        <section className="mb-24 md:mb-36 py-20 bg-warm-dark border-y border-sand/20 rounded-sm">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-sm uppercase tracking-[0.4em] font-bold text-gold">Chronological Legacy</span>
              <h2 className="font-serif text-4xl md:text-5xl text-charcoal tracking-tight mt-4 font-bold">Corporate Milestones</h2>
            </div>

            <div className="relative border-l border-sand/30 ml-4 md:ml-32 space-y-12">
              {milestones.map((m, idx) => (
                <div key={idx} className="relative pl-8 md:pl-12 group">
                  {/* Timeline bullet */}
                  <div className="absolute -left-[9px] top-1.5 w-4 h-4 bg-warm border-2 border-gold rounded-full group-hover:bg-gold transition-colors duration-300" />

                  {/* Timeline label (year) */}
                  <div className="md:absolute md:-left-24 md:top-1 font-serif text-xl font-extrabold text-gold">
                    {m.year}
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-charcoal">{m.title}</h3>
                  <p className="text-sm md:text-base text-stone mt-2 font-normal leading-relaxed max-w-xl">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Consultation Prompt */}
        <div className="text-center mt-20 border-t border-sand/25 pt-12">
          <Link
            href="/contact"
            className="group inline-flex items-center space-x-3 text-sm uppercase tracking-[0.2em] font-bold py-4 px-8 bg-charcoal hover:bg-gold text-warm hover:text-charcoal transition-all duration-300 rounded-sm"
          >
            <span>Discuss your layout constraints</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
