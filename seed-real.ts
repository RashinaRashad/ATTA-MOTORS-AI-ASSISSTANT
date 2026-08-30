import { PrismaClient } from "./lib/generated/prisma";

const prisma = new PrismaClient();

async function main() {
  console.log("Cleaning up old inventory...");
  await prisma.car.deleteMany({}); // Optional: clear existing cars to avoid duplicates if desired, or just add new ones. We will clear to keep it clean.

  console.log("Seeding real inventory...");

  const carsData = [
    {
      make: "Toyota",
      model: "Corolla Altis Grande",
      year: 2022,
      price: 6500000,
      status: "available",
      description: "Well maintained Toyota Corolla Altis Grande. Excellent family car with premium features.",
      mileage: 45000,
      engine: "1800cc",
      transmission: "Automatic",
      color: "White",
      fuelType: "Petrol",
      imageUrls: [
        "/images/cars/ALtis grandae/back.PNG",
        "/images/cars/ALtis grandae/room.PNG",
        "/images/cars/ALtis grandae/steering.PNG"
      ]
    },
    {
      make: "Honda",
      model: "Civic RS",
      year: 2021,
      price: 7200000,
      status: "available",
      description: "Sporty Honda Civic with turbo engine. Clean interior and aggressive styling.",
      mileage: 38000,
      engine: "1500cc Turbo",
      transmission: "Automatic",
      color: "Black",
      fuelType: "Petrol",
      imageUrls: [
        "/images/cars/Civic/front.PNG",
        "/images/cars/Civic/back.PNG",
        "/images/cars/Civic/gear box.PNG",
        "/images/cars/Civic/stering.PNG"
      ]
    },
    {
      make: "Toyota",
      model: "Corolla Cross HEV",
      year: 2023,
      price: 9500000,
      status: "available",
      description: "Hybrid efficiency meets SUV practicality. Toyota Corolla Cross HEV.",
      mileage: 12000,
      engine: "1800cc Hybrid",
      transmission: "Automatic",
      color: "Grey",
      fuelType: "Hybrid",
      imageUrls: [
        "/images/cars/cross HEV/front.PNG",
        "/images/cars/cross HEV/straight front.PNG",
        "/images/cars/cross HEV/back.PNG",
        "/images/cars/cross HEV/interior.PNG",
        "/images/cars/cross HEV/engine.PNG"
      ]
    },
    {
      make: "Toyota",
      model: "Fortuner Sigma 4",
      year: 2022,
      price: 18500000,
      status: "available",
      description: "Robust and powerful Toyota Fortuner Sigma 4. Perfect for off-roading.",
      mileage: 25000,
      engine: "2800cc",
      transmission: "Automatic",
      color: "White",
      fuelType: "Diesel",
      imageUrls: [
        "/images/cars/fortuner sigma/front.PNG",
        "/images/cars/fortuner sigma/back.PNG",
        "/images/cars/fortuner sigma/room.PNG",
        "/images/cars/fortuner sigma/interior.PNG",
        "/images/cars/fortuner sigma/engine.PNG"
      ]
    },
    {
      make: "Toyota",
      model: "Land Cruiser ZX",
      year: 2020,
      price: 45000000,
      status: "available",
      description: "Ultimate luxury and dominance. Land Cruiser ZX.",
      mileage: 50000,
      engine: "4600cc",
      transmission: "Automatic",
      color: "Black",
      fuelType: "Petrol",
      imageUrls: [
        "/images/cars/Landcrause/landcrauser_zx.jpg",
        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800"
      ]
    },
    {
      make: "Toyota",
      model: "Prado TX",
      year: 2018,
      price: 22000000,
      status: "available",
      description: "Comfortable and spacious Toyota Prado TX.",
      mileage: 65000,
      engine: "2700cc",
      transmission: "Automatic",
      color: "White",
      fuelType: "Petrol",
      imageUrls: [
        "/images/cars/parado/front.PNG",
        "/images/cars/parado/back.PNG",
        "/images/cars/parado/interior.PNG",
        "/images/cars/parado/back seat.PNG"
      ]
    },
    {
      make: "Toyota",
      model: "Hilux Vigo",
      year: 2014,
      price: 5500000,
      status: "available",
      description: "Reliable workhorse. Toyota Hilux Vigo.",
      mileage: 120000,
      engine: "3000cc",
      transmission: "Automatic",
      color: "Silver",
      fuelType: "Diesel",
      imageUrls: [
        "/images/cars/vigo/front stearing.PNG",
        "/images/cars/vigo/pasenger seat.PNG"
      ]
    },
    {
      make: "Toyota",
      model: "Corolla GLI",
      year: 2019,
      price: 4200000,
      status: "available",
      description: "Economical and reliable Toyota Corolla GLI.",
      mileage: 80000,
      engine: "1300cc",
      transmission: "Manual",
      color: "White",
      fuelType: "Petrol",
      imageUrls: [
        "/images/cars/GLI/front.PNG",
        "/images/cars/GLI/back.PNG",
        "/images/cars/GLI/sterring.PNG"
      ]
    }
  ];

  for (const car of carsData) {
    // @ts-ignore
    await prisma.car.create({ data: car });
  }

  console.log("Seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
