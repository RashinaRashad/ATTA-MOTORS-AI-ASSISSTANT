import { PrismaClient } from "./lib/generated/prisma";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding dummy V8...");
  
  const v8 = await prisma.car.create({
    data: {
      make: "Toyota",
      model: "Land Cruiser V8",
      year: 2021,
      price: 45000000,
      status: "available",
      description: "Immaculate condition Toyota Land Cruiser V8 ZX. First owner, driven mostly in DHA. Unbelievable comfort and power.",
      mileage: 35000,
      engine: "4600cc",
      transmission: "Automatic",
      color: "Attitude Black",
      fuelType: "Petrol",
      imageUrls: [
        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1503371471593-9c8be71420d4?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&q=80&w=800"
      ]
    }
  });

  console.log("Seeded successfully!", v8);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
