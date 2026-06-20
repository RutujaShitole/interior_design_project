"use client";

import React from "react";
import { motion } from "framer-motion";

const trustPoints = [
  "10-Year Warranty",
  "Own Factory",
  "40-Day Delivery",
  "156-Point Quality Check",
  "Premium Partners",
];

const stats = [
  { value: "8+", label: "Years Experience" },
  { value: "50K+", label: "Residential Sqft Executed" },
  { value: "100%", label: "Cost-Capped Guarantee" },
  { value: "5-Yr", label: "Structural Warranty" },
  { value: "24/7", label: "PM Support" },
];

export default function TrustMetricsSection() {
  return (
    <section className="bg-warm py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span
            className="uppercase tracking-[0.45em] text-[11px] font-semibold"
            style={{ color: "#B39A74" }}
          >
            TRUST • QUALITY • COMMITMENT
          </span>

          <h2 className="mt-5 font-serif text-4xl md:text-5xl text-charcoal tracking-tight">
            Built on Trust. Backed by Results.
          </h2>
        </motion.div>

        {/* Hero Trust Block */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[32px]"
          style={{
            background:
              "linear-gradient(135deg, #15221F 0%, #2F4A45 50%, #6B6B65 100%)",
          }}
        >
          <div className="grid lg:grid-cols-2">
            {/* Left Hero Stat */}
            <div className="p-10 md:p-16 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-white/10">
              <span
                className="text-[11px] uppercase tracking-[0.45em] mb-5 block"
                style={{ color: "#D8C3A3" }}
              >
                EXECUTION SCALE
              </span>
              <h3 className="text-6xl md:text-8xl lg:text-7xl font-bold leading-none text-white">
                150K+
              </h3>

              <p
                className="mt-5 text-sm md:text-base leading-7 max-w-xs"
                style={{ color: "#E6DED2" }}
              >
                Commercial square feet successfully designed and executed across
                diverse projects.
              </p>
            </div>

            {/* Trust Credentials */}
            <div className="p-10 md:p-16 flex flex-col justify-center">
              <div className="space-y-5">
                {trustPoints.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                    }}
                    className="flex items-center gap-4 group"
                  >
                    <div
                      className="w-2 h-2 rounded-full transition-all duration-300 group-hover:scale-150"
                      style={{ backgroundColor: "#B39A74" }}
                    />

                    <span className="text-lg md:text-xl text-white font-medium">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Supporting Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-10">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              whileHover={{
                y: -6,
              }}
              className="
                text-center
                py-8
                px-4
                rounded-2xl
              "
              style={{
                background:
                  "linear-gradient(to bottom, rgba(255,255,255,0.5), rgba(255,255,255,0.15))",
                border: "1px solid rgba(179,154,116,0.12)",
              }}
            >
              <h3
                className="text-4xl md:text-5xl font-bold leading-none"
                style={{ color: "#B39A74" }}
              >
                {stat.value}
              </h3>

              <p className="mt-3 text-[11px] uppercase tracking-[0.22em] text-stone leading-relaxed">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Footer Statement */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <p
            className="uppercase tracking-[0.25em] text-sm"
            style={{ color: "#B39A74" }}
          >
            Precision in Planning • Excellence in Execution
          </p>
        </motion.div>
      </div>
    </section>
  );
}