"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// Verified filenames from public/project_images/
const ALL_IMAGES = [
  "/project_images/16.jpeg",        // 00 → position 01 — HERO
  "/project_images/2 (2).jpeg",    // 01 → position 02
  "/project_images/3.jpeg",         // 02 → position 03
  "/project_images/1 (2).jpeg",    // 03 → position 04
  "/project_images/5.jpeg",         // 04 → position 05
  "/project_images/5 (2).jpeg",    // 05 → position 06
  "/project_images/6.jpeg",         // 06 → position 07
  "/project_images/7.jpeg",         // 07 → position 08 — wide strip
  "/project_images/12.jpeg",         // 08 → position 09 (replaced 7(2).jpeg)
  "/project_images/8.jpeg",         // 09 → position 10
  "/project_images/9.jpeg",         // 10 → position 11
  "/project_images/10.jpeg",        // 11 → position 12
  "/project_images/4.jpeg",         // 12 → position 13 — image 4 featured again
  "/project_images/11.jpeg",        // 13 → position 14
  "/project_images/4.jpeg",         // 14 → position 15 — image 4 featured again
  "/project_images/14.jpeg",        // 15 → position 16 — wide strip
  "/project_images/15.jpeg",        // 16 → position 17
  "/project_images/4.jpeg",         // 17 → position 18
  "/project_images/17.jpeg",        // 18 → position 19
  "/project_images/18.jpeg",        // 19 → position 20
  "/project_images/13.jpeg",        // 20 → Section E left-top
  "/project_images/office.webp",    // 21 → Section E left-bottom
  "/project_images/19.jpeg",
  "/project_images/20.jpeg",
  "/project_images/21.jpg",
  "/project_images/22.jpg",
];

export default function PortfolioPage() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightboxIdx((i) => (i === null ? 0 : (i - 1 + ALL_IMAGES.length) % ALL_IMAGES.length));
  };
  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightboxIdx((i) => (i === null ? 0 : (i + 1) % ALL_IMAGES.length));
  };

  return (
    <div className="bg-warm min-h-screen pt-32 pb-24">
      {/* Subtle vertical rules */}
      <div className="fixed left-[5%] top-0 h-full w-[1px] bg-sand/8 pointer-events-none" />
      <div className="fixed right-[5%] top-0 h-full w-[1px] bg-sand/8 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-10">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-[10px] uppercase tracking-[0.55em] font-semibold text-gold block mb-3">
            Selected Works
          </span>
          <h1 className="font-serif text-5xl md:text-7xl tracking-tight text-charcoal leading-[1.05]">
            Our Portfolio
          </h1>
          <p className="mt-4 text-sm font-light text-stone max-w-md mx-auto leading-relaxed">
            Luxury residential, commercial, and corporate interior transformations.
          </p>
          <div className="w-10 h-px bg-gold mx-auto mt-5" />
        </motion.div>

        {/* ═══════════════════════════════════════════════
            SECTION A — Split Hero (images 00 & 24)
        ═══════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <ImageCell src={ALL_IMAGES[0]} idx={0} h="h-[280px] md:h-[400px]" open={setLightboxIdx} />
          <ImageCell src={ALL_IMAGES[25]} idx={24} h="h-[280px] md:h-[400px]" open={setLightboxIdx} />
        </div>

        {/* ═══════════════════════════════════════════════
            SECTION B — 2-col + 1-col (images 01–03)
            Left: two stacked portraits | Right: tall landscape
        ═══════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
          {/* Left: 2 portrait-style images stacked */}
          <div className="md:col-span-2 grid grid-cols-2 gap-3">
            <ImageCell src={ALL_IMAGES[1]} idx={1} h="h-[220px] md:h-[280px]" open={setLightboxIdx} />
            <ImageCell src={ALL_IMAGES[2]} idx={2} h="h-[220px] md:h-[280px]" open={setLightboxIdx} />
            <ImageCell src={ALL_IMAGES[3]} idx={3} h="h-[220px] md:h-[280px]" open={setLightboxIdx} />
            <ImageCell src={ALL_IMAGES[4]} idx={4} h="h-[220px] md:h-[280px]" open={setLightboxIdx} />
          </div>
          {/* Right: single tall image */}
          <ImageCell src={ALL_IMAGES[5]} idx={5} h="h-[460px] md:h-[576px]" open={setLightboxIdx} pos="object-top" />
        </div>

        {/* ═══════════════════════════════════════════════
            SECTION C — 3-column equal row (images 06–08)
        ═══════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
          <ImageCell src={ALL_IMAGES[6]} idx={6} h="h-[240px] md:h-[300px]" open={setLightboxIdx} />
          <ImageCell src={ALL_IMAGES[7]} idx={7} h="h-[240px] md:h-[300px]" open={setLightboxIdx} />
          <ImageCell src={ALL_IMAGES[8]} idx={8} h="h-[240px] md:h-[300px]" open={setLightboxIdx} pos="object-top" />
        </div>

        {/* ═══════════════════════════════════════════════
            SECTION D — Two equal blocks side by side (images 19 & 20)
        ═══════════════════════════════════════════════ */}
        <div className="grid grid-cols-2 gap-3 mt-3">
          <ImageCell src={ALL_IMAGES[22]} idx={22} h="h-[260px] md:h-[360px]" open={setLightboxIdx} />
          <ImageCell src={ALL_IMAGES[23]} idx={23} h="h-[260px] md:h-[360px]" open={setLightboxIdx} />
        </div>

        {/* ═══════════════════════════════════════════════
            SECTION E — 2-stacked left + 2-col right (images 11–14)
        ═══════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
          {/* Left column: 2 stacked blocks — 13.jpeg & office.webp */}
          <div className="flex flex-col gap-3">
            <ImageCell src={ALL_IMAGES[20]} idx={20} h="h-[210px]" open={setLightboxIdx} />
            <ImageCell src={ALL_IMAGES[21]} idx={21} h="h-[210px]" open={setLightboxIdx} />
          </div>
          <div className="md:col-span-2 grid grid-cols-2 gap-3">
            {/* Left column: two stacked cells */}
            <div className="flex flex-col gap-3">
              <ImageCell src={ALL_IMAGES[11]} idx={11} h="h-[210px]" open={setLightboxIdx} />
              <ImageCell src={ALL_IMAGES[13]} idx={13} h="h-[210px]" open={setLightboxIdx} />
            </div>
            {/* Right column: merged 13+15 → single tall block showing 4.jpeg once */}
            <ImageCell src={ALL_IMAGES[12]} idx={12} h="h-[433px]" open={setLightboxIdx} />
          </div>
        </div>

        {/* ═══════════════════════════════════════════════
            SECTION F — Full-width accent (image 15)
        ═══════════════════════════════════════════════ */}
        <div className="mt-3">
          <ImageStrip src={ALL_IMAGES[24]} idx={15} h="h-[260px] md:h-[380px]" open={setLightboxIdx} />
        </div>

        {/* ═══════════════════════════════════════════════
            SECTION G — 4-column closing row (images 16–19)
        ═══════════════════════════════════════════════ */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
          <ImageCell src={ALL_IMAGES[16]} idx={16} h="h-[200px] md:h-[240px]" open={setLightboxIdx} />
          <ImageCell src={ALL_IMAGES[17]} idx={17} h="h-[200px] md:h-[240px]" open={setLightboxIdx} />
          <ImageCell src={ALL_IMAGES[18]} idx={18} h="h-[200px] md:h-[240px]" open={setLightboxIdx} />
          <ImageCell src={ALL_IMAGES[19]} idx={19} h="h-[200px] md:h-[240px]" open={setLightboxIdx} />
        </div>

      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 bg-charcoal/97 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
          >
            <button onClick={() => setLightboxIdx(null)} className="absolute top-5 right-5 p-2 text-warm hover:text-gold z-10" aria-label="Close">
              <X className="w-7 h-7" />
            </button>
            <button onClick={prev} className="absolute left-4 md:left-6 p-2.5 border border-sand/20 text-warm hover:text-gold hover:border-gold rounded-full z-10 transition-all" aria-label="Prev">
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="relative max-w-5xl w-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={lightboxIdx}
                  src={ALL_IMAGES[lightboxIdx]}
                  alt="Project detail"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="max-w-full max-h-[82vh] object-contain rounded-sm border border-sand/10 shadow-2xl"
                />
              </AnimatePresence>
              <p className="mt-4 text-[10px] uppercase tracking-[0.4em] text-gold font-semibold">
                {lightboxIdx + 1} &nbsp;/&nbsp; {ALL_IMAGES.length}
              </p>
            </div>

            <button onClick={next} className="absolute right-4 md:right-6 p-2.5 border border-sand/20 text-warm hover:text-gold hover:border-gold rounded-full z-10 transition-all" aria-label="Next">
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Reusable: fixed-height image card ──────────────────
interface CellProps {
  src: string;
  idx: number;
  h: string;
  open: (i: number) => void;
  pos?: string;
}

function ImageCell({ src, idx, h, open, pos = "object-center" }: CellProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4 }}
      onClick={() => open(idx)}
      className={`overflow-hidden rounded-sm cursor-pointer group relative ${h}`}
    >
      <img
        src={src}
        alt={`Interior project ${idx + 1}`}
        className={`w-full h-full object-cover ${pos} group-hover:scale-[1.05] transition-transform duration-700`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none flex items-end p-3">
        <span className="text-[8px] uppercase tracking-[0.45em] font-semibold text-gold">
          {String(idx + 1).padStart(2, "0")}
        </span>
      </div>
    </motion.div>
  );
}

// ── Reusable: full-width cinematic strip ───────────────
function ImageStrip({ src, idx, h, open }: CellProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.99 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55 }}
      onClick={() => open(idx)}
      className={`w-full overflow-hidden rounded-sm cursor-pointer group relative ${h}`}
    >
      <img
        src={src}
        alt={`Interior project ${idx + 1}`}
        className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-800"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none flex items-end p-5">
        <span className="text-[8px] uppercase tracking-[0.45em] font-semibold text-gold">
          {String(idx + 1).padStart(2, "0")}
        </span>
      </div>
    </motion.div>
  );
}
