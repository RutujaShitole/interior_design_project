import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-warm min-h-screen flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center space-y-8">
        {/* Icon */}
        <div className="w-20 h-20 bg-gold/10 text-gold flex items-center justify-center rounded-full mx-auto">
          <Compass className="w-10 h-10" />
        </div>

        {/* 404 Label */}
        <span className="text-xs uppercase tracking-[0.45em] font-bold text-gold block">
          Page Not Found
        </span>

        {/* Message */}
        <div className="space-y-3">
          <h1 className="font-serif text-6xl font-bold text-charcoal">
            404
          </h1>
          <p className="text-sm text-stone leading-relaxed max-w-sm mx-auto">
            The page you are looking for does not exist or has been moved.
            Please navigate back to our homepage.
          </p>
        </div>

        {/* Action */}
        <Link
          href="/"
          className="group inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold py-3 px-6 bg-charcoal hover:bg-gold text-warm hover:text-charcoal transition-all duration-300 rounded-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return Home</span>
        </Link>
      </div>
    </div>
  );
}
