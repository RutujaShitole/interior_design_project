"use client";

import React from 'react';
import Link from 'next/link';
import { Calculator } from 'lucide-react';

export default function FloatingCTA() {
  return (
    <div className="fixed top-1/2 right-0 transform -translate-y-1/2 z-50 flex flex-col items-end">
      <Link 
        href="/quotation"
        className="group relative flex items-center bg-gold text-charcoal shadow-xl py-3 px-3 rounded-l-md hover:bg-gold-dark transition-colors border border-r-0 border-warm/20"
      >
        <Calculator className="w-5 h-5 text-charcoal group-hover:scale-110 transition-transform" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 ease-in-out font-serif font-semibold text-sm pl-0 group-hover:pl-3 group-hover:pr-2">
          Instant Estimate
        </span>
      </Link>
    </div>
  );
}
