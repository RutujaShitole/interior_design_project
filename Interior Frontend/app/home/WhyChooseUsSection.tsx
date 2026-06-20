"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Clock3,
  Building2,
  ShieldCheck,
  Compass,
  Award,
  UserCheck,
} from "lucide-react";

const features = [
  {
    icon: Clock3,
    title: "Prompt Delivery",
    desc: "Strict milestone tracking ensuring timely fulfillment with zero project lag.",
  },
  {
    icon: Building2,
    title: "One-Stop Turnkey",
    desc: "End-to-end design, construction and carpentry managed under a single contract.",
  },
  {
    icon: ShieldCheck,
    title: "Cost-Capped Lock",
    desc: "No price hikes, hidden charges or unexpected costs from project commencement.",
  },
  {
    icon: Compass,
    title: "Estimate Backed",
    desc: "Every square inch mapped to itemized calculations before execution begins.",
  },
  {
    icon: Award,
    title: "Material Integrity",
    desc: "Authentic certified materials sourced directly from trusted premium partners.",
  },
  {
    icon: UserCheck,
    title: "Warranty Protection",
    desc: "Extended structural warranty with responsive support beyond handover.",
  },
];

export default function WhyChooseUsSection() {
  return (<section className="relative py-24 md:py-28 bg-warm overflow-hidden">
    {/* Background Glow */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background:
          "radial-gradient(circle at center, rgba(179,154,116,0.06) 0%, transparent 70%)",
      }}
    />


    <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <span
          className="uppercase tracking-[0.45em] text-[11px] font-semibold"
          style={{ color: "#B39A74" }}
        >
          THE ELARC ADVANTAGE
        </span>

        <h2 className="mt-5 font-serif text-4xl md:text-5xl text-charcoal tracking-tight">
          Why Choose ELARC
        </h2>

        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 80 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="h-px mx-auto mt-6"
          style={{
            backgroundColor: "#B39A74",
          }}
        />

        <p className="mt-6 max-w-2xl mx-auto text-stone leading-8">
          Excellence built through precision, transparency, craftsmanship and
          an unwavering commitment to delivering timeless spaces.
        </p>
      </motion.div>

      {/* Features */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              whileHover={{
                y: -8,
              }}
              className="
              group
              relative
              overflow-hidden
              p-7
              md:p-8
              transition-all
              duration-500
              hover:shadow-[0_20px_40px_rgba(179,154,116,0.08)]
            "
              style={{
                background:
                  "linear-gradient(to bottom, rgba(255,255,255,0.55), rgba(255,255,255,0.20))",
                border: "1px solid rgba(179,154,116,0.14)",
              }}
            >
              {/* Hover Glow */}
              <div
                className="
                absolute
                inset-0
                opacity-0
                group-hover:opacity-100
                transition-opacity
                duration-500
              "
                style={{
                  background:
                    "radial-gradient(circle at top, rgba(179,154,116,0.08), transparent 70%)",
                }}
              />

              <div className="relative z-10 text-center">
                {/* Icon */}
                <motion.div
                  whileHover={{
                    scale: 1.08,
                    rotate: 4,
                  }}
                  transition={{
                    duration: 0.3,
                  }}
                  className="flex justify-center mb-6"
                >
                  <div
                    className="
    w-16
    h-16
    rounded-full
    flex
    items-center
    justify-center
    shadow-lg
    group-hover:scale-110
    transition-all
    duration-500
  "
                    style={{
                      background:
                        "linear-gradient(135deg, #15221F 0%, #2F4A45 50%, #6B6B65 100%)",
                    }}
                  >
                    <Icon
                      size={28}
                      strokeWidth={1.8}
                      style={{
                        color: "#F3ECE2",
                      }}
                    />
                  </div>
                </motion.div>

                {/* Title */}
                <h3
                  className="
                  font-serif
                  text-xl
                  md:text-2xl
                  text-charcoal
                  mb-3
                  transition-colors
                  duration-300
                  group-hover:text-[#B39A74]
                "
                >
                  {feature.title}
                </h3>

                {/* Accent Line */}
                <div
                  className="
                  mx-auto
                  h-px
                  w-10
                  mb-4
                  transition-all
                  duration-500
                  group-hover:w-20
                "
                  style={{
                    backgroundColor: "#B39A74",
                  }}
                />

                {/* Description */}
                <p className="text-sm text-stone leading-6">
                  {feature.desc}
                </p>
              </div>

              {/* Bottom Accent */}
              <div
                className="
                absolute
                left-0
                bottom-0
                h-[2px]
                w-0
                group-hover:w-full
                transition-all
                duration-500
              "
                style={{
                  backgroundColor: "#B39A74",
                }}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>


  );
}
