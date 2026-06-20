"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projectsData } from "@/data/mockData";
import { cn, formatSqft } from "@/lib/utils";
import { fadeInUp, scaleUp } from "@/lib/motion";

export default function FeaturedProjectsSection() {
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const featuredProjects = projectsData.filter(p => p.featured);

  if (featuredProjects.length === 0) return null;

  return (
    <section className="py-20 md:py-32 bg-pearl text-charcoal overflow-hidden border-y border-sand/20">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
        className="max-w-3xl mx-auto text-center mb-16 flex flex-col items-center space-y-4"
      >
        <div>
          <span className="text-xs uppercase tracking-[0.4em] font-semibold text-gold block">
            Exquisite Craftsmanship
          </span>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight leading-none mt-4 text-charcoal">
            Featured Creations
          </h2>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Active project info */}
        <div className="lg:col-span-4 flex flex-col space-y-6">
          <div className="flex space-x-2">
            {featuredProjects.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveProjectIdx(idx)}
                className={cn(
                  "h-1.5 transition-all duration-300 rounded-full",
                  activeProjectIdx === idx ? "w-8 bg-gold" : "w-2 bg-sand"
                )}
                aria-label={`Show slide ${idx + 1}`}
              />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProjectIdx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col space-y-6"
            >
              <span className="text-xs uppercase tracking-[0.25em] text-gold font-medium">
                {featuredProjects[activeProjectIdx].category}
              </span>

              <h3 className="font-serif text-3xl md:text-4xl tracking-tight text-charcoal font-semibold leading-tight">
                {featuredProjects[activeProjectIdx].title}
              </h3>

              <p className="text-sm font-light text-stone-dark leading-relaxed">
                {featuredProjects[activeProjectIdx].description}
              </p>

              <div className="grid grid-cols-2 gap-4 text-xs tracking-wider border-t border-sand/40 pt-6">
                <div>
                  <span className="block text-stone uppercase text-[9px] tracking-widest">Location</span>
                  <span className="font-medium text-charcoal mt-1 block">{featuredProjects[activeProjectIdx].location}</span>
                </div>
                <div>
                  <span className="block text-stone uppercase text-[9px] tracking-widest">Scale (Sqft)</span>
                  <span className="font-medium text-charcoal mt-1 block">{formatSqft(featuredProjects[activeProjectIdx].sqft)}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <Link
                  href={`/portfolio/${featuredProjects[activeProjectIdx].slug}`}
                  className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-gold hover:text-charcoal transition-colors"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <span className="text-sand/60">|</span>
                <Link
                  href="/portfolio"
                  className="group inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-stone-dark hover:text-gold transition-colors"
                >
                  <span>Explore All Projects</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Panoramic Image display */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={scaleUp}
          className="lg:col-span-8 relative h-[450px] md:h-[550px] overflow-hidden rounded-sm group"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={activeProjectIdx}
              src={featuredProjects[activeProjectIdx].mainImage}
              alt={featuredProjects[activeProjectIdx].title}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-transparent pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
}
