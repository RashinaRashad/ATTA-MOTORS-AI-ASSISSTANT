"use client";

import { Car } from "@/lib/generated/prisma";
import Image from "next/image";
import { useState, useEffect } from "react";

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  const isAvail = car.status === "available";
  const isRes = car.status === "reserved";
  
  const [activeImage, setActiveImage] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isHovering && car.imageUrls && car.imageUrls.length > 1) {
      interval = setInterval(() => {
        setActiveImage((prev) => (prev + 1) % car.imageUrls.length);
      }, 1000); // Change image every 1s on hover
    } else {
      setActiveImage(0);
    }
    return () => clearInterval(interval);
  }, [isHovering, car.imageUrls]);

  const images = car.imageUrls?.length > 0 ? car.imageUrls : ["https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=800"];

  return (
    <div 
      className="w-[260px] shrink-0 rounded-[16px] overflow-hidden relative transition-all duration-300 bg-gradient-to-br from-[#202020] via-[#181818] to-[#1e1e1e] border border-white/5 shadow-[0_8px_28px_rgba(0,0,0,0.6),_inset_0_2px_0_rgba(255,255,255,0.03),_inset_0_-2px_0_rgba(0,0,0,0.4),_0_0_0_1px_rgba(245,197,24,0.04)] hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-[0_20px_50px_rgba(0,0,0,0.8),_0_0_0_1px_rgba(245,197,24,0.2),_0_0_30px_rgba(245,197,24,0.1)] group flex flex-col"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Top golden border shine */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#f5c518]/45 to-transparent z-10" />
      
      <div className="relative h-[150px] w-full overflow-hidden bg-black">
        {images.map((imgUrl: string, idx: number) => (
          <Image 
            key={idx}
            src={imgUrl} 
            alt={`${car.year} ${car.make} ${car.model}`}
            fill
            sizes="260px"
            className={`object-cover transition-opacity duration-500 ease-in-out ${idx === activeImage ? "opacity-100 scale-105" : "opacity-0 scale-100"}`}
          />
        ))}
        {/* Shadow gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#181818]/90 pointer-events-none" />
        
        {/* Status Badge */}
        <div className={`absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 px-[10px] py-[4px] rounded-full font-heading text-[0.65rem] font-bold uppercase backdrop-blur-md shadow-[0_4px_10px_rgba(0,0,0,0.5),_0_0_8px_currentColor] z-20 ${
          isAvail ? "bg-[#22c55e]/15 text-[#22c55e] border border-[#22c55e]/30" :
          isRes ? "bg-[#f97316]/15 text-[#f97316] border border-[#f97316]/30" :
          "bg-[#ef4444]/15 text-[#ef4444] border border-[#ef4444]/30"
        }`}>
          <div className="w-[5px] h-[5px] rounded-full bg-current shadow-[0_0_4px_currentColor]" />
          {car.status}
        </div>

        {/* Gallery indicator dots */}
        {images.length > 1 && (
          <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5 z-20">
            {images.map((_: string, idx: number) => (
              <div 
                key={idx} 
                className={`h-1 rounded-full transition-all duration-300 ${idx === activeImage ? "w-4 bg-[#f5c518] shadow-[0_0_5px_#f5c518]" : "w-1.5 bg-white/30"}`} 
              />
            ))}
          </div>
        )}
      </div>
      
      <div className="p-4 relative flex-1 flex flex-col justify-between">
        <div>
          <div className="font-heading text-[1rem] font-bold text-white mb-1 leading-tight line-clamp-1">
            {car.year} {car.make} {car.model}
          </div>
          <div className="font-heading text-[1.1rem] font-extrabold bg-gradient-to-br from-[#ffe580] via-[#f5c518] to-[#c89a00] bg-clip-text text-transparent drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)] mb-3">
            PKR {Number(car.price).toLocaleString()}
          </div>
        </div>

        {/* Specs Glassmorphism Badges */}
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {car.mileage && (
            <div className="text-[0.65rem] font-medium text-[#aaa] bg-white/5 border border-white/10 px-2 py-1 rounded-[6px] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              ⏱ {car.mileage.toLocaleString()} km
            </div>
          )}
          {car.engine && (
            <div className="text-[0.65rem] font-medium text-[#aaa] bg-white/5 border border-white/10 px-2 py-1 rounded-[6px] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              ⚙️ {car.engine}
            </div>
          )}
          {car.transmission && (
            <div className="text-[0.65rem] font-medium text-[#aaa] bg-white/5 border border-white/10 px-2 py-1 rounded-[6px] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              🕹 {car.transmission}
            </div>
          )}
          {car.fuelType && (
            <div className="text-[0.65rem] font-medium text-[#aaa] bg-white/5 border border-white/10 px-2 py-1 rounded-[6px] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              ⛽ {car.fuelType}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
