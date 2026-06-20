"use client";

import React from "react";

export default function ClienteleSection() {
  return (
    <section className="py-20 md:py-28 bg-warm border-t border-sand/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center mb-12">
        <span className="text-xs uppercase tracking-[0.4em] font-semibold text-gold">
          Our Partners
        </span>
        <h2 className="font-serif text-4xl md:text-5xl tracking-tight mt-4 text-charcoal">
          Our Clientele
        </h2>
      </div>
      <div className="w-full overflow-hidden py-8 bg-pearl/40 border-y border-sand/15 relative">
        <div className="animate-marquee flex space-x-10 items-center">
          {/* First Set of Logos */}
          <div key="c1" className="flex flex-col items-center justify-center p-6 border border-sand/20 rounded-xl bg-pearl shadow-sm min-w-[200px] h-[120px]">
            <svg width="120" height="50" viewBox="0 0 200 80" className="mb-2">
              <path d="M40 40 C35 30 50 25 55 20 C60 25 75 30 70 40" stroke="#00C853" strokeWidth="3" fill="none" />
              <path d="M110 40 C105 30 120 25 125 20 C130 25 145 30 140 40" stroke="#2962FF" strokeWidth="3" fill="none" />
              <circle cx="55" cy="20" r="4" fill="#00C853" />
              <circle cx="125" cy="20" r="4" fill="#2962FF" />
              <text x="50%" y="60" textAnchor="middle" fill="#00C853" fontSize="18" fontWeight="bold" letterSpacing="2">INFINITY</text>
              <text x="50%" y="74" textAnchor="middle" fill="#15221F" fontSize="10" fontWeight="bold" letterSpacing="3">INVESTMENTS</text>
            </svg>
          </div>
          <div key="c2" className="flex flex-col items-center justify-center p-6 border border-sand/20 rounded-xl bg-pearl shadow-sm min-w-[200px] h-[120px]">
            <svg width="120" height="50" viewBox="0 0 200 80" className="mb-2">
              <path d="M75 15 L100 45 L125 15 L115 15 L100 35 L85 15 Z" fill="#B39A74" />
              <text x="50%" y="60" textAnchor="middle" fill="#B39A74" fontSize="15" fontWeight="bold" letterSpacing="3">VAASTU</text>
              <text x="50%" y="70" textAnchor="middle" fill="#15221F" fontSize="7" fontWeight="bold" letterSpacing="1">CONSTRUCTION</text>
              <text x="50%" y="76" textAnchor="middle" fill="#B39A74" fontSize="4.5" letterSpacing="0.5">We Build Your Dreams</text>
            </svg>
          </div>
          <div key="c3" className="flex flex-col items-center justify-center p-6 border border-sand/20 rounded-xl bg-pearl shadow-sm min-w-[200px] h-[120px]">
            <svg width="120" height="50" viewBox="0 0 200 80" className="mb-2">
              <polygon points="100,10 105,25 120,25 108,35 112,50 100,40 88,50 92,35 80,25 95,25" fill="#1A237E" />
              <path d="M90 35 L100 25 L110 35" stroke="#FF3D00" strokeWidth="3" fill="none" />
              <text x="50%" y="64" textAnchor="middle" fill="#1A237E" fontSize="16" fontWeight="bold" fontStyle="italic" letterSpacing="1">INVEONS</text>
              <text x="50%" y="74" textAnchor="middle" fill="#15221F" fontSize="6.5" letterSpacing="1">Investments for generations</text>
            </svg>
          </div>
          <div key="c4" className="flex flex-col items-center justify-center p-6 border border-sand/20 rounded-xl bg-pearl shadow-sm min-w-[200px] h-[120px]">
            <svg width="120" height="50" viewBox="0 0 200 80" className="mb-2">
              <polygon points="100,15 125,45 75,45" fill="none" stroke="#B39A74" strokeWidth="3" />
              <circle cx="100" cy="33" r="8" fill="#B39A74" />
              <circle cx="100" cy="33" r="5" fill="#15221F" />
              <text x="50%" y="62" textAnchor="middle" fill="#880E4F" fontSize="11" fontWeight="bold" letterSpacing="1">INFINITY ARTHVISHVA</text>
              <text x="50%" y="73" textAnchor="middle" fill="#15221F" fontSize="8" fontWeight="bold" letterSpacing="1">Advisory Pvt. Ltd.</text>
            </svg>
          </div>
          <div key="c5" className="flex flex-col items-center justify-center p-6 border border-sand/20 rounded-xl bg-pearl shadow-sm min-w-[200px] h-[120px]">
            <svg width="120" height="50" viewBox="0 0 200 80" className="mb-2">
              <rect x="75" y="20" width="8" height="20" fill="#1565C0" />
              <rect x="88" y="15" width="8" height="25" fill="#1565C0" />
              <rect x="101" y="10" width="8" height="30" fill="#1565C0" />
              <path d="M70 35 C75 38 85 30 95 28 L115 15" stroke="#00E676" strokeWidth="3" fill="none" />
              <text x="50%" y="62" textAnchor="middle" fill="#1565C0" fontSize="16" fontWeight="bold" letterSpacing="2">INFINITE</text>
              <text x="50%" y="73" textAnchor="middle" fill="#15221F" fontSize="7" fontWeight="bold" letterSpacing="1.5">FINANCIAL SERVICES</text>
            </svg>
          </div>
          <div key="c6" className="flex flex-col items-center justify-center p-6 border border-sand/20 rounded-xl bg-pearl shadow-sm min-w-[200px] h-[120px]">
            <svg width="120" height="50" viewBox="0 0 200 80" className="mb-2">
              <text x="50%" y="42" textAnchor="middle" fill="#B39A74" fontSize="32" fontWeight="bold" letterSpacing="2">AS</text>
              <text x="50%" y="62" textAnchor="middle" fill="#15221F" fontSize="12" fontWeight="bold" letterSpacing="5">— ASTRO —</text>
              <text x="50%" y="73" textAnchor="middle" fill="#B39A74" fontSize="8" fontWeight="bold" letterSpacing="2">INVESTMENTS</text>
            </svg>
          </div>

          {/* Duplicated Set for Infinite Loop */}
          <div key="c1-dup" className="flex flex-col items-center justify-center p-6 border border-sand/20 rounded-xl bg-pearl shadow-sm min-w-[200px] h-[120px]">
            <svg width="120" height="50" viewBox="0 0 200 80" className="mb-2">
              <path d="M40 40 C35 30 50 25 55 20 C60 25 75 30 70 40" stroke="#00C853" strokeWidth="3" fill="none" />
              <path d="M110 40 C105 30 120 25 125 20 C130 25 145 30 140 40" stroke="#2962FF" strokeWidth="3" fill="none" />
              <circle cx="55" cy="20" r="4" fill="#00C853" />
              <circle cx="125" cy="20" r="4" fill="#2962FF" />
              <text x="50%" y="60" textAnchor="middle" fill="#00C853" fontSize="18" fontWeight="bold" letterSpacing="2">INFINITY</text>
              <text x="50%" y="74" textAnchor="middle" fill="#15221F" fontSize="10" fontWeight="bold" letterSpacing="3">INVESTMENTS</text>
            </svg>
          </div>
          <div key="c2-dup" className="flex flex-col items-center justify-center p-6 border border-sand/20 rounded-xl bg-pearl shadow-sm min-w-[200px] h-[120px]">
            <svg width="120" height="50" viewBox="0 0 200 80" className="mb-2">
              <path d="M75 15 L100 45 L125 15 L115 15 L100 35 L85 15 Z" fill="#B39A74" />
              <text x="50%" y="60" textAnchor="middle" fill="#B39A74" fontSize="15" fontWeight="bold" letterSpacing="3">VAASTU</text>
              <text x="50%" y="70" textAnchor="middle" fill="#15221F" fontSize="7" fontWeight="bold" letterSpacing="1">CONSTRUCTION</text>
              <text x="50%" y="76" textAnchor="middle" fill="#B39A74" fontSize="4.5" letterSpacing="0.5">We Build Your Dreams</text>
            </svg>
          </div>
          <div key="c3-dup" className="flex flex-col items-center justify-center p-6 border border-sand/20 rounded-xl bg-pearl shadow-sm min-w-[200px] h-[120px]">
            <svg width="120" height="50" viewBox="0 0 200 80" className="mb-2">
              <polygon points="100,10 105,25 120,25 108,35 112,50 100,40 88,50 92,35 80,25 95,25" fill="#1A237E" />
              <path d="M90 35 L100 25 L110 35" stroke="#FF3D00" strokeWidth="3" fill="none" />
              <text x="50%" y="64" textAnchor="middle" fill="#1A237E" fontSize="16" fontWeight="bold" fontStyle="italic" letterSpacing="1">INVEONS</text>
              <text x="50%" y="74" textAnchor="middle" fill="#15221F" fontSize="6.5" letterSpacing="1">Investments for generations</text>
            </svg>
          </div>
          <div key="c4-dup" className="flex flex-col items-center justify-center p-6 border border-sand/20 rounded-xl bg-pearl shadow-sm min-w-[200px] h-[120px]">
            <svg width="120" height="50" viewBox="0 0 200 80" className="mb-2">
              <polygon points="100,15 125,45 75,45" fill="none" stroke="#B39A74" strokeWidth="3" />
              <circle cx="100" cy="33" r="8" fill="#B39A74" />
              <circle cx="100" cy="33" r="5" fill="#15221F" />
              <text x="50%" y="62" textAnchor="middle" fill="#880E4F" fontSize="11" fontWeight="bold" letterSpacing="1">INFINITY ARTHVISHVA</text>
              <text x="50%" y="73" textAnchor="middle" fill="#15221F" fontSize="8" fontWeight="bold" letterSpacing="1">Advisory Pvt. Ltd.</text>
            </svg>
          </div>
          <div key="c5-dup" className="flex flex-col items-center justify-center p-6 border border-sand/20 rounded-xl bg-pearl shadow-sm min-w-[200px] h-[120px]">
            <svg width="120" height="50" viewBox="0 0 200 80" className="mb-2">
              <rect x="75" y="20" width="8" height="20" fill="#1565C0" />
              <rect x="88" y="15" width="8" height="25" fill="#1565C0" />
              <rect x="101" y="10" width="8" height="30" fill="#1565C0" />
              <path d="M70 35 C75 38 85 30 95 28 L115 15" stroke="#00E676" strokeWidth="3" fill="none" />
              <text x="50%" y="62" textAnchor="middle" fill="#1565C0" fontSize="16" fontWeight="bold" letterSpacing="2">INFINITE</text>
              <text x="50%" y="73" textAnchor="middle" fill="#15221F" fontSize="7" fontWeight="bold" letterSpacing="1.5">FINANCIAL SERVICES</text>
            </svg>
          </div>
          <div key="c6-dup" className="flex flex-col items-center justify-center p-6 border border-sand/20 rounded-xl bg-pearl shadow-sm min-w-[200px] h-[120px]">
            <svg width="120" height="50" viewBox="0 0 200 80" className="mb-2">
              <text x="50%" y="42" textAnchor="middle" fill="#B39A74" fontSize="32" fontWeight="bold" letterSpacing="2">AS</text>
              <text x="50%" y="62" textAnchor="middle" fill="#15221F" fontSize="12" fontWeight="bold" letterSpacing="5">— ASTRO —</text>
              <text x="50%" y="73" textAnchor="middle" fill="#B39A74" fontSize="8" fontWeight="bold" letterSpacing="2">INVESTMENTS</text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
