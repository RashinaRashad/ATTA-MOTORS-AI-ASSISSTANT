"use client";

import { useState } from "react";
import { Car } from "@/lib/generated/prisma";
import CarCard from "./CarCard";
import ImageLightboxModal from "./ImageLightboxModal";

interface CarCarouselProps {
  cars: Car[];
}

export default function CarCarousel({ cars }: CarCarouselProps) {
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    car: Car | null;
    initialIndex: number;
  }>({
    isOpen: false,
    car: null,
    initialIndex: 0,
  });

  if (!cars || cars.length === 0) return null;

  const handleOpenLightbox = (car: Car, index: number) => {
    setLightboxState({
      isOpen: true,
      car,
      initialIndex: index,
    });
  };

  const handleCloseLightbox = () => {
    setLightboxState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <>
      <div className="mx-9 my-2 flex flex-col gap-3">
        {/* Section Header */}
        <div className="flex items-center gap-2">
          <span className="text-[#f5c518] text-xs">✨</span>
          <span className="font-heading text-xs font-bold text-[#aaa] uppercase tracking-wider">
            Recommended Vehicle Photos & Cards ({cars.length} {cars.length === 1 ? "Car" : "Cars"})
          </span>
        </div>

        {/* Scrollable Row of Independent Image Cards */}
        <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-[#333]">
          {cars.map((car) => {
            const images =
              car.imageUrls && car.imageUrls.length > 0
                ? car.imageUrls
                : ["https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=800"];

            return images.map((imageUrl: string, imgIdx: number) => (
              <CarCard
                key={`${car.id}-${imgIdx}`}
                car={car}
                imageUrl={imageUrl}
                imageIndex={imgIdx}
                totalImages={images.length}
                onOpenLightbox={(idx) => handleOpenLightbox(car, idx)}
              />
            ));
          })}
        </div>
      </div>

      {/* Lightbox Modal for Enlarged Photo Viewing */}
      {lightboxState.car && (
        <ImageLightboxModal
          car={lightboxState.car}
          initialIndex={lightboxState.initialIndex}
          isOpen={lightboxState.isOpen}
          onClose={handleCloseLightbox}
        />
      )}
    </>
  );
}
