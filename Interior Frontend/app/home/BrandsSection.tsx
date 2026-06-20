"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeInLeft, fadeInUp, staggerContainer } from "@/lib/motion";

const brands = ["MNC Global", "Apex Tech", "Monolith Capital", "Krypton Retail", "Metaspa & Co"];

export default function BrandsSection() {
  return (
    <section className="py-12 md:py-16 bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0"
      >
        <motion.span
          variants={fadeInLeft}
          className="text-[10px] uppercase tracking-[0.35em] font-semibold text-gold"
        >
          Trusted by Elite Brands
        </motion.span>
        <motion.div
          variants={staggerContainer}
          className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-55"
        >
          {brands.map((brand, i) => (
            <motion.span
              key={i}
              variants={fadeInUp}
              custom={i * 0.05}
              className="font-serif text-sm md:text-base tracking-[0.2em] font-medium text-warm"
            >
              {brand}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
