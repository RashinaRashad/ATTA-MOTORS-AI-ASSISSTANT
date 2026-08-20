"use client";

import { Car } from "@/lib/generated/prisma";
import CarCard from "./CarCard";

interface CarCarouselProps {
  cars: Car[];
}

export default function CarCarousel({ cars }: CarCarouselProps) {
  if (!cars || cars.length === 0) return null;

  return (
    <div className="flex gap-4 mx-9 my-1.5 overflow-x-auto pb-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-[#333]">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}
