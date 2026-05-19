"use client";

import { useState } from "react";

interface Props {
  symbol: string;
  label: string;
  description: string;
  color: "blue" | "purple" | "pink";
  animation: "spin-slow" | "spin-medium" | "pulse-soft";
  hoverEffect: "scale" | "rotate" | "pulse";
}

const colorClasses = {
  blue: "text-blue-400",
  purple: "text-purple-400",
  pink: "text-pink-400",
};

const animationClasses = {
  "spin-slow": "animate-spin-slow",
  "spin-medium": "animate-spin-medium",
  "pulse-soft": "animate-pulse-soft",
};

export default function SymbolAnimation({
  symbol,
  label,
  description,
  color,
  animation,
  hoverEffect,
}: Props) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="flex flex-col items-center cursor-pointer transition-transform"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transform: isHovered ? "scale(1.1)" : "scale(1)",
      }}
    >
      <div
        className={`text-6xl md:text-7xl mb-2 ${colorClasses[color]} ${animationClasses[animation]}`}
      >
        {symbol}
      </div>
      <div className="text-sm text-slate-400 text-center">
        {label}
      </div>
      {isHovered && (
        <div className="text-xs text-slate-500 text-center mt-1 max-w-[120px]">
          {description}
        </div>
      )}
    </div>
  );
}
