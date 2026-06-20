"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Home,
  Building2,
  Briefcase,
  Clock,
  Map,
  Eye,
  Armchair,
  Settings
} from "lucide-react";
import { servicesData } from "@/data/mockData";

const iconsMap: Record<string, React.ComponentType<any>> = {
  residential: Home,
  commercial: Building2,
  corporate: Briefcase,
  turnkey: Clock,
  "space-planning": Map,
  "3d-visualization": Eye,
  "furniture-design": Armchair,
  "project-management": Settings
};

export default function ServicesPage() {
  return (
    <div className="bg-warm pt-32 pb-20 relative overflow-hidden">
      {/* Background elegant lines */}
      <div className="absolute left-[8%] top-0 h-full w-[1px] bg-sand/10 pointer-events-none" />
      <div className="absolute right-[8%] top-0 h-full w-[1px] bg-sand/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Page Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <span className="text-xs uppercase tracking-[0.45em] font-semibold text-gold block mb-3">
            Bespoke Formulations
          </span>
          <h1 className="font-serif text-5xl md:text-7xl tracking-tight text-charcoal leading-none">
            Turnkey Services & <br />
            <span className="font-display italic font-light text-[#B39A74]">Spatial</span> Engineering.
          </h1>
          <p className="text-sm md:text-base text-stone mt-6 max-w-xl mx-auto font-light leading-relaxed">
            Eliminating coordination friction through a fully unified design-to-build pipeline, backed by locked budgets, direct factory pricing, and structural warranty support.
          </p>
        </div>

        {/* Services List Grid */}
        <div className="space-y-24 md:space-y-36">
          {servicesData.map((service, index) => {
            const IconComponent = iconsMap[service.id] || Settings;
            const isEven = index % 2 === 0;

            return (
              <section
                key={service.id}
                id={service.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative"
              >
                {/* Horizontal dividing line */}
                {index !== 0 && (
                  <div className="absolute -top-12 lg:-top-16 left-0 w-full h-[1px] bg-sand/20" />
                )}

                {/* Content block */}
                <div className={`lg:col-span-6 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="font-serif text-xs font-semibold text-gold uppercase tracking-widest block">
                      0{index + 1}
                    </span>
                    <div className="h-[1px] w-8 bg-sand/50" />
                    <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-stone">
                      {service.subtitle}
                    </span>
                  </div>

                  <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-charcoal tracking-tight mb-6">
                    {service.title}
                  </h2>

                  <p className="text-xs md:text-sm text-stone-dark font-light leading-relaxed mb-8">
                    {service.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    {service.details.map((detail, idx) => (
                      <div key={idx} className="flex items-start space-x-3 text-xs md:text-sm text-stone">
                        <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                        <span className="font-light">{detail}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center space-x-3 text-xs uppercase tracking-[0.2em] font-semibold text-charcoal hover:text-gold transition-colors"
                  >
                    <span>Request spatial brief</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Visual Image block */}
                <div className={`lg:col-span-5 ${isEven ? "lg:col-start-8 lg:order-2" : "lg:col-start-2 lg:order-1"} relative h-[300px] md:h-[420px] rounded-sm overflow-hidden border border-sand/25 group shadow-sm`}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/45 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-6 left-6 w-12 h-12 bg-warm/95 backdrop-blur text-gold flex items-center justify-center rounded-sm">
                    <IconComponent className="w-5 h-5" />
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* FAQ redirection CTA */}
        <section className="mt-32 p-8 md:p-16 bg-charcoal text-warm rounded-sm border border-sand/15 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 relative z-10">
          <div className="max-w-xl">
            <span className="text-[10px] uppercase tracking-widest text-gold block font-semibold mb-2">Have specific criteria?</span>
            <h3 className="font-serif text-2xl md:text-3xl font-semibold leading-snug">
              We engineer bespoke layouts with guaranteed locked-in parameters.
            </h3>
          </div>
          <Link
            href="/contact"
            className="group flex items-center space-x-3 text-xs uppercase tracking-[0.2em] font-semibold py-4 px-8 bg-gold hover:bg-gold-dark text-charcoal transition-all duration-300 rounded-sm"
          >
            <span>Book Consultation Workspace</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </Link>
        </section>
      </div>
    </div>
  );
}
