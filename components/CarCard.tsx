"use client";

import { Car } from "@/lib/generated/prisma";
import Image from "next/image";

interface CarCardProps {
  car: Car;
  imageUrl: string;
  imageIndex: number;
  totalImages: number;
  onOpenLightbox: (index: number) => void;
}

export default function CarCard({
  car,
  imageUrl,
  imageIndex,
  totalImages,
  onOpenLightbox,
}: CarCardProps) {
  const isAvail = car.status === "available";
  const isRes = car.status === "reserved";

  return (
    <div
      onClick={() => onOpenLightbox(imageIndex)}
      className="w-[260px] shrink-0 rounded-[16px] overflow-hidden relative transition-all duration-300 bg-gradient-to-br from-[#202020] via-[#181818] to-[#1e1e1e] border border-white/10 shadow-[0_8px_28px_rgba(0,0,0,0.6),_inset_0_2px_0_rgba(255,255,255,0.03),_0_0_0_1px_rgba(245,197,24,0.04)] hover:-translate-y-2 hover:scale-[1.03] hover:shadow-[0_20px_50px_rgba(0,0,0,0.8),_0_0_0_1px_rgba(245,197,24,0.3),_0_0_30px_rgba(245,197,24,0.15)] group flex flex-col cursor-pointer select-none"
    >
      {/* Top golden border shine */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#f5c518]/60 to-transparent z-10" />

      {/* Image Container */}
      <div className="relative h-[160px] w-full overflow-hidden bg-black">
        <Image
          src={imageUrl}
          alt={`${car.year} ${car.make} ${car.model} Photo ${imageIndex + 1}`}
          fill
          sizes="260px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#181818]/90 pointer-events-none" />

        {/* Status Badge */}
        <div
          className={`absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-[9px] py-[3px] rounded-full font-heading text-[0.62rem] font-bold uppercase backdrop-blur-md shadow-[0_4px_10px_rgba(0,0,0,0.5)] z-20 ${
            isAvail
              ? "bg-[#22c55e]/20 text-[#22c55e] border border-[#22c55e]/40"
              : isRes
              ? "bg-[#f97316]/20 text-[#f97316] border border-[#f97316]/40"
              : "bg-[#ef4444]/20 text-[#ef4444] border border-[#ef4444]/40"
          }`}
        >
          <div className="w-[5px] h-[5px] rounded-full bg-current" />
          {car.status}
        </div>

        {/* Photo Count Badge */}
        <div className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-md border border-white/15 px-2 py-0.5 rounded-full text-[0.62rem] text-white font-mono z-20">
          Photo {imageIndex + 1}/{totalImages}
        </div>

        {/* Hover Enlarge Prompt Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
          <span className="px-3 py-1.5 rounded-full bg-[#f5c518] text-black font-heading font-extrabold text-[0.75rem] shadow-[0_4px_15px_rgba(245,197,24,0.4)] flex items-center gap-1.5">
            🔍 Click to Enlarge
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 relative flex-1 flex flex-col justify-between">
        <div>
          <div className="font-heading text-[0.95rem] font-bold text-white mb-1 leading-tight line-clamp-1 group-hover:text-[#f5c518] transition-colors">
            {car.year} {car.make} {car.model}
          </div>
          <div className="font-heading text-[1.1rem] font-extrabold bg-gradient-to-br from-[#ffe580] via-[#f5c518] to-[#c89a00] bg-clip-text text-transparent drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)] mb-3">
            PKR {Number(car.price).toLocaleString()}
          </div>
        </div>

        {/* Specs Badges */}
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {car.mileage && (
            <div className="text-[0.64rem] font-medium text-[#ccc] bg-white/5 border border-white/10 px-2 py-0.5 rounded-[6px]">
              ⏱ {car.mileage.toLocaleString()} km
            </div>
          )}
          {car.engine && (
            <div className="text-[0.64rem] font-medium text-[#ccc] bg-white/5 border border-white/10 px-2 py-0.5 rounded-[6px]">
              ⚙️ {car.engine}
            </div>
          )}
          {car.transmission && (
            <div className="text-[0.64rem] font-medium text-[#ccc] bg-white/5 border border-white/10 px-2 py-0.5 rounded-[6px]">
              🕹 {car.transmission}
            </div>
          )}
          {car.fuelType && (
            <div className="text-[0.64rem] font-medium text-[#ccc] bg-white/5 border border-white/10 px-2 py-0.5 rounded-[6px]">
              ⛽ {car.fuelType}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
