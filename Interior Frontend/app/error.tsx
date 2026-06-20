"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, RefreshCw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="bg-warm min-h-screen flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center space-y-8">
        {/* Icon */}
        <div className="w-20 h-20 bg-gold/10 text-gold flex items-center justify-center rounded-full mx-auto">
          <AlertTriangle className="w-10 h-10" />
        </div>

        {/* Message */}
        <div className="space-y-3">
          <h1 className="font-serif text-4xl font-bold text-charcoal">
            Something Went Wrong
          </h1>
          <p className="text-sm text-stone leading-relaxed max-w-sm mx-auto">
            We encountered an unexpected error while loading this page. Please
            try again or return to the homepage.
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={reset}
            className="group inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold py-3 px-6 bg-charcoal hover:bg-gold text-warm hover:text-charcoal transition-all duration-300 rounded-sm"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="group inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold py-3 px-6 border border-sand/30 hover:border-gold text-charcoal hover:text-gold transition-all duration-300 rounded-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
