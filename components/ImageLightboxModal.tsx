"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Car } from "@/lib/generated/prisma";

interface LightboxProps {
  car: Car;
  initialIndex: number;
  isOpen: boolean;
  onClose: () => void;
}

export default function ImageLightboxModal({ car, initialIndex, isOpen, onClose }: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentIndex, car.imageUrls]);

  if (!isOpen || !car.imageUrls || car.imageUrls.length === 0) return null;

  const images = car.imageUrls;
  const currentUrl = images[currentIndex] || images[0];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 transition-all duration-300 animate-fadeIn">
      {/* Overlay Background Click to Close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 z-50 w-11 h-11 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center text-xl font-bold hover:bg-[#f5c518] hover:text-black hover:scale-110 transition-all shadow-[0_0_20px_rgba(0,0,0,0.8)] cursor-pointer"
        title="Close (Esc)"
      >
        ✕
      </button>

      {/* Main Content Modal Container */}
      <div className="relative z-10 max-w-[1000px] w-full bg-[#141414] border border-white/10 rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9),_0_0_30px_rgba(245,197,24,0.15)] flex flex-col">
        {/* Top Header */}
        <div className="p-4 bg-gradient-to-r from-[#1c1c1c] via-[#222] to-[#1c1c1c] border-b border-white/10 flex items-center justify-between">
          <div>
            <h3 className="font-heading text-lg font-bold text-white leading-tight">
              {car.year} {car.make} {car.model}
            </h3>
            <p className="text-xs text-[#f5c518] font-bold">
              PKR {Number(car.price).toLocaleString()} • {car.engine ?? "Standard"} • {car.transmission ?? "Automatic"}
            </p>
          </div>
          <div className="px-3 py-1 bg-white/10 border border-white/15 rounded-full text-xs font-mono font-semibold text-[#ddd]">
            Photo {currentIndex + 1} of {images.length}
          </div>
        </div>

        {/* Image Display Area */}
        <div className="relative h-[65vh] min-h-[350px] w-full bg-black flex items-center justify-center overflow-hidden">
          <Image
            src={currentUrl}
            alt={`${car.make} ${car.model} photo ${currentIndex + 1}`}
            fill
            priority
            className="object-contain transition-all duration-300"
          />

          {/* Previous Button */}
          {images.length > 1 && (
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center text-2xl hover:bg-[#f5c518] hover:text-black hover:scale-110 transition-all cursor-pointer shadow-lg"
              title="Previous Photo"
            >
              ‹
            </button>
          )}

          {/* Next Button */}
          {images.length > 1 && (
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center text-2xl hover:bg-[#f5c518] hover:text-black hover:scale-110 transition-all cursor-pointer shadow-lg"
              title="Next Photo"
            >
              ›
            </button>
          )}
        </div>

        {/* Thumbnail Selector Strip */}
        {images.length > 1 && (
          <div className="p-3 bg-[#111] border-t border-white/5 flex justify-center gap-2 overflow-x-auto">
            {images.map((img: string, idx: number) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`relative w-16 h-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                  idx === currentIndex
                    ? "border-[#f5c518] scale-105 shadow-[0_0_10px_rgba(245,197,24,0.5)]"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <Image src={img} alt="thumbnail" fill className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
