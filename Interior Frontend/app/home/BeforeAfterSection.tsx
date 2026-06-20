"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeInUp, scaleUp } from "@/lib/motion";

export default function BeforeAfterSection() {
  return (
    <section className="py-20 bg-charcoal-light border-y border-sand/10 relative">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
        className="max-w-5xl mx-auto px-6 md:px-12 text-center mb-12"
      >
        <span className="text-xs uppercase tracking-[0.4em] font-semibold text-gold">
          Visual Proof
        </span>
        <h2 className="font-serif text-3xl md:text-5xl tracking-tight leading-none mt-4 text-warm">
          Interactive Makeover
        </h2>
        <p className="text-sm font-light text-stone mt-4 leading-relaxed max-w-2xl mx-auto">
          Witness how raw architectural spaces are elevated into premium luxury interiors through our turnkey contracting process.
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={scaleUp}
        className="max-w-6xl mx-auto px-6 md:px-12"
      >
        <div className="relative overflow-hidden rounded-sm border border-sand/20 shadow-2xl">
          <img
            src="/project_images/7.jpeg"
            alt="ELARC luxury interior transformation"
            className="w-full h-[420px] md:h-[580px] object-cover"
          />
          {/* Elegant overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-8 left-8 right-8 md:bottom-10 md:left-12 md:right-12">
            <div className="flex items-end justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-[0.4em] font-semibold text-gold block mb-2">
                  ELARC Finished Interior
                </span>
                <h3 className="font-serif text-2xl md:text-3xl text-warm tracking-tight">
                  Illuminated Master Suite
                </h3>
                <p className="text-xs text-stone mt-1 font-light">Worli, Mumbai — Luxury Bedroom Suite</p>
              </div>
              <div className="hidden md:flex items-center space-x-6 border-l border-sand/20 pl-8">
                <div className="text-right">
                  <span className="text-[9px] uppercase tracking-widest text-stone block">Timeline</span>
                  <span className="text-sm font-semibold text-warm">2 Months</span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] uppercase tracking-widest text-stone block">Scale</span>
                  <span className="text-sm font-semibold text-warm">850 SQFT</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
