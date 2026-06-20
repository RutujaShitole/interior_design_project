"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { title: "Consultation & Strategic Briefing", desc: "Aligning on space functionality, branding criteria, scale requirements, aesthetic guidelines, and outline financial limits." },
    { title: "Mathematical Space Optimization", desc: "Formulating ergonomic grid plans and zoning layout options. We engineer efficient spatial patterns before details." },
    { title: "Photorealistic 3D Material Alignment", desc: "Producing highly detailed virtual models and interior visual renders detailing wood grains, stone reflectivity, and circadian lighting plans." },
    { title: "Cost-Capped BOQ Lock-In", desc: "Determining precise quantities and securing pre-negotiated factory rates. Once finalized, the project cost is strictly capped." },
    { title: "Precision Turnkey Execution", desc: "Beginning site transformation with rigid construction auditing, safety monitoring, direct material procurement schedules, and single-point billing." },
    { title: "Bespoke Millwork Integration", desc: "Handcrafting custom wardrobes, veneers, modular kitchens, and custom dining furniture inside our dedicated carpentry factories." },
    { title: "Post-Auditing & Timely Handover", desc: "Executing a rigorous multi-stage audit checklist. Delivering the finished property backed by our comprehensive 5-year structural warranty support." }
  ];

  // Auto-advance timeline steps every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev === steps.length - 1 ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(timer);
  }, [activeStep, steps.length]);

  const handleNext = () => {
    setActiveStep((prev) => (prev === steps.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveStep((prev) => (prev === 0 ? steps.length - 1 : prev - 1));
  };

  return (
    <section className="py-16 md:py-24 bg-warm text-charcoal relative overflow-hidden border-y border-sand/20">
      {/* Background visual grid lines */}
      <div className="absolute left-[8%] top-0 h-full w-[1px] bg-sand/10 pointer-events-none" />
      <div className="absolute right-[8%] top-0 h-full w-[1px] bg-sand/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Heading Section */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.4em] font-semibold text-gold block">
                Precision Blueprint
              </span>
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-charcoal leading-tight">
                Our Turnkey Execution Journey
              </h2>
            </div>
            <p className="text-sm font-light text-stone leading-relaxed max-w-md">
              A streamlined, transparent milestone workflow designed for absolute precision, cost control, and strict schedule compliance.
            </p>
            <div className="w-16 h-[2px] bg-gold" />
          </div>

          {/* Right Column: Steps + Active Card */}
          <div className="lg:col-span-7 flex flex-col space-y-8">

            {/* Horizontal Navigation Steps Track */}
            <div className="relative flex items-center justify-between w-full max-w-2xl px-2">
              {/* Horizontal Track Line Background */}
              <div className="absolute left-6 right-6 top-1/2 transform -translate-y-1/2 h-[2px] bg-sand/30 z-0" />

              {/* Animated Highlight Track Line */}
              <motion.div
                className="absolute left-6 top-1/2 transform -translate-y-1/2 h-[2px] bg-gold z-0 origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: activeStep / (steps.length - 1) }}
                transition={{ duration: 0.3 }}
                style={{ width: "calc(100% - 48px)" }}
              />

              {steps.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className="relative z-10 focus:outline-none"
                  aria-label={`Go to step ${idx + 1}`}
                >
                  <motion.div
                    animate={{
                      scale: activeStep === idx ? 1.15 : 1,
                      backgroundColor: activeStep === idx ? "#D4AF37" : "#FFFFFF",
                      borderColor: activeStep === idx ? "#D4AF37" : "#E2D9C8",
                      color: activeStep === idx ? "#FFFFFF" : "#1A2522"
                    }}
                    transition={{ duration: 0.2 }}
                    className="w-10 h-10 rounded-full border-2 flex items-center justify-center text-xs font-bold shadow-sm hover:border-gold cursor-pointer"
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </motion.div>
                </button>
              ))}
            </div>

            {/* Active Step Content Card with vertical fade-and-rise zoom transition */}
            <div className="relative min-h-[220px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 15, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -15, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white/80 backdrop-blur-sm border border-sand/40 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-gold block mb-2">
                      Milestone Stage {activeStep + 1} of {steps.length}
                    </span>
                    <h3 className="text-xl md:text-2xl text-charcoal font-bold tracking-tight mb-4">
                      {steps[activeStep].title}
                    </h3>
                    <p className="text-sm text-stone leading-relaxed font-light">
                      {steps[activeStep].desc}
                    </p>
                  </div>

                  {/* Navigation Arrows inside Card */}
                  <div className="flex justify-end items-center space-x-4 mt-8 pt-4 border-t border-sand/20">
                    <button
                      onClick={handlePrev}
                      className="p-2 border border-sand/55 hover:border-gold hover:bg-gold/5 rounded-full transition-all text-charcoal hover:text-gold"
                      aria-label="Previous step"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleNext}
                      className="p-2 border border-sand/55 hover:border-gold hover:bg-gold/5 rounded-full transition-all text-charcoal hover:text-gold"
                      aria-label="Next step"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
