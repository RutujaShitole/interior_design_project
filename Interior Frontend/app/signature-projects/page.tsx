"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

const projects = [
  {
    id: 1,
    src: "/images/1.jpeg",
    title: "Luxe Living Room",
    category: "Living Room",
    description: "A sophisticated living space blending warmth and contemporary elegance.",
  },
  {
    id: 2,
    src: "/images/2.jpeg",
    title: "Elegant Dining Space",
    category: "Dining",
    description: "An intimate dining environment curated for memorable gatherings.",
  },
  {
    id: 3,
    src: "/images/3.jpeg",
    title: "Entertainment Lounge",
    category: "Living Room",
    description: "A curated media wall and lounge designed for modern lifestyle living.",
  },
  {
    id: 4,
    src: "/images/4.jpeg",
    title: "Bespoke Dining Area",
    category: "Dining",
    description: "A modern dining space featuring a clean white dining table, elegant beige upholstered chairs with gold accents, and warm pendant illumination.",
  },
  {
    id: 5,
    src: "/images/5.jpeg",
    title: "Refined Living Room Lounge",
    category: "Living Room",
    description: "A cozy seating corner featuring a leather-finished sofa, premium vertical wood-slat wall panels, and mirror inserts.",
  },
  {
    id: 6,
    src: "/images/6.jpeg",
    title: "Sacred Prayer Alcove",
    category: "Pooja Room",
    description: "A divine home mandir crafted in pristine white wood with intricate jaali patterns and integrated ambient lighting.",
  },
  {
    id: 7,
    src: "/images/7.jpeg",
    title: "Contemporary Kitchen",
    category: "Kitchen",
    description: "A clean, modern modular kitchen with white countertops, sleek dark cabinets, and premium cooking appliances.",
  },
  {
    id: 8,
    src: "/images/8.jpg",
    title: "Luxury Master Bedroom",
    category: "Bedroom",
    description: "A contemporary master bedroom setup with a large tufted headboard, bedside tables, and matching drop pendant lamps.",
  }

];


export default function SignatureProjectsPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);
  const prev = () =>
    setLightboxIndex((i: number | null) =>
      i !== null ? (i - 1 + projects.length) % projects.length : null
    );
  const next = () =>
    setLightboxIndex((i: number | null) =>
      i !== null ? (i + 1) % projects.length : null
    );

  return (
    <div className="min-h-screen bg-warm">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 md:px-12 text-center overflow-hidden">
        {/* Decorative blurs */}
        <div
          className="absolute top-16 left-1/4 w-72 h-72 rounded-full pointer-events-none"
          style={{ background: "rgba(179,154,116,0.08)", filter: "blur(60px)" }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "rgba(179,154,116,0.05)", filter: "blur(80px)" }}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10"
        >
          <span className="inline-block text-[11px] uppercase tracking-[0.35em] text-gold font-semibold mb-4 border border-gold/30 px-4 py-1.5 rounded-full bg-gold/5">
            Portfolio
          </span>
          <h1 className="font-serif text-4xl md:text-6xl text-charcoal mb-5 leading-tight">
            Signature{" "}
            <span className="text-[#B39A74] italic">Projects</span>
          </h1>
          <p className="text-stone text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-sans">
            Each project is a testament to our craft — where vision meets
            precision, and every detail tells a story of timeless elegance.
          </p>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10 mx-auto w-16 h-px bg-gold origin-center"
        />
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              className="group relative cursor-pointer overflow-hidden rounded-xl shadow-md bg-white border border-travertine hover:shadow-xl transition-shadow duration-500"
              onClick={() => openLightbox(idx)}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.src}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Dark overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

                {/* Zoom icon */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                  <div className="w-8 h-8 rounded-full bg-warm/90 flex items-center justify-center shadow-lg">
                    <ZoomIn className="w-4 h-4 text-gold" />
                  </div>
                </div>

                {/* Category badge */}
                <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold bg-gold text-warm px-2.5 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Card Info */}
              <div className="p-4">
                <h3 className="font-serif text-charcoal text-base font-medium mb-1 group-hover:text-gold transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-stone text-xs leading-relaxed line-clamp-2 font-sans">
                  {project.description}
                </p>
              </div>

              {/* Bottom gold bar on hover */}
              <div className="absolute bottom-0 left-0 w-0 group-hover:w-full h-0.5 bg-gold transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[200] flex items-center justify-center px-4"
            style={{ background: "rgba(13,22,20,0.96)" }}
            onClick={closeLightbox}
          >
            {/* Close */}
            <button
              className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center text-warm hover:bg-gold/20 transition-colors z-10 border border-warm/20"
              onClick={closeLightbox}
            >
              <X className="w-5 h-5" />
            </button>

            {/* Prev */}
            <button
              className="absolute left-4 md:left-8 w-11 h-11 rounded-full border border-warm/20 flex items-center justify-center text-warm hover:bg-gold hover:border-gold transition-all duration-300 z-10"
              onClick={(e: React.MouseEvent) => {
                e.stopPropagation();
                prev();
              }}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
            >
              <div className="relative w-full" style={{ maxHeight: "75vh" }}>
                <Image
                  src={projects[lightboxIndex].src}
                  alt={projects[lightboxIndex].title}
                  width={1200}
                  height={900}
                  className="object-contain w-full"
                  style={{ maxHeight: "75vh" }}
                />
              </div>
              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal/90 to-transparent px-6 py-5">
                <span className="text-[10px] uppercase tracking-[0.25em] text-gold font-semibold">
                  {projects[lightboxIndex].category}
                </span>
                <h2 className="font-serif text-warm text-xl mt-1">
                  {projects[lightboxIndex].title}
                </h2>
                <p className="text-warm/60 text-sm mt-1 font-sans">
                  {projects[lightboxIndex].description}
                </p>
              </div>
            </motion.div>

            {/* Next */}
            <button
              className="absolute right-4 md:right-8 w-11 h-11 rounded-full border border-warm/20 flex items-center justify-center text-warm hover:bg-gold hover:border-gold transition-all duration-300 z-10"
              onClick={(e: React.MouseEvent) => {
                e.stopPropagation();
                next();
              }}
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Dot indicators */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
              {projects.map((_, i) => (
                <button
                  key={i}
                  onClick={(e: React.MouseEvent) => {
                    e.stopPropagation();
                    setLightboxIndex(i);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${i === lightboxIndex
                    ? "bg-gold w-5"
                    : "bg-warm/30 w-2 hover:bg-warm/60"
                    }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
