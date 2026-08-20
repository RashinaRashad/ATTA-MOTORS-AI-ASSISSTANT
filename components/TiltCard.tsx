"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MouseEvent, useRef } from "react";

export default function TiltCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // Track mouse position on the card
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  // Smooth the raw mouse values to make the tilt feel heavy/premium
  const springConfig = { damping: 20, stiffness: 100, mass: 1.5 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  // Map 0-1 values to rotation degrees (e.g. -15 to +15)
  const rotateX = useTransform(smoothY, [0, 1], [12, -12]);
  const rotateY = useTransform(smoothX, [0, 1], [-12, 12]);

  // Lighting effect: subtle gradient that follows the mouse
  const lightGradient = useTransform(
    [smoothX, smoothY],
    ([currX, currY]: number[]) => {
      return `radial-gradient(circle at ${currX * 100}% ${currY * 100}%, rgba(245,197,24,0.15) 0%, transparent 60%)`;
    }
  );

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / rect.width);
    y.set(mouseY / rect.height);
  };

  const handleMouseLeave = () => {
    // Return to center when mouse leaves
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full h-full ${className}`}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Light Reflection Layer */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-50 rounded-2xl transition-opacity duration-300 opacity-0 group-hover:opacity-100 mix-blend-screen"
        style={{ background: lightGradient }}
      />
      
      {/* Ensure children can pop out using translateZ */}
      <div 
        className="w-full h-full relative" 
        style={{ transformStyle: "preserve-3d" }}
      >
        {children}
      </div>
    </motion.div>
  );
}
