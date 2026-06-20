import React from "react";

export default function Logo({ className = "", size = "default" }: { className?: string; size?: "small" | "default" | "large" }) {
  const height = size === "small" ? 80 : size === "large" ? 120 : 90;

  return (
    <div className={`flex items-center ${className}`}>
      <img
        src="/images/logo_image.png"
        alt="ELARC Interior Logo"
        style={{ height: `${height}px`, width: "auto" }}
        className="object-contain"
      />
    </div>
  );
}
