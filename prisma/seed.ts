import { PrismaClient, CarStatus } from "../lib/generated/prisma";

const prisma = new PrismaClient();

const cars = [
  {
    make: "Toyota",
    model: "Camry",
    year: 2022,
    price: 2850000,
    status: CarStatus.available,
    description:
      "A sleek and reliable mid-size sedan with a powerful 2.5L 4-cylinder engine, smooth ride quality, and a premium interior. Perfect for daily commuting and long drives alike. Comes loaded with Toyota Safety Sense, adaptive cruise control, and an 8-inch touchscreen infotainment system.",
    imageUrl:
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80",
  },
  {
    make: "Honda",
    model: "Civic",
    year: 2023,
    price: 3100000,
    status: CarStatus.available,
    description:
      "The all-new 2023 Honda Civic Sport redefines sporty elegance. Features a turbocharged 1.5L engine, aggressive styling with a bold front grille, Honda Sensing suite, wireless Apple CarPlay/Android Auto, and a rear camera. Fuel-efficient and incredibly fun to drive.",
    imageUrl:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
  },
  {
    make: "Hyundai",
    model: "Tucson",
    year: 2021,
    price: 3450000,
    status: CarStatus.available,
    description:
      "The Hyundai Tucson 2021 offers a bold, distinctive design with parametric hidden lights and a spacious, tech-forward interior. Available in 2.0L petrol, this SUV comes with Hyundai SmartSense safety features, a panoramic sunroof, and rear-view camera. Excellent for urban and off-road adventures.",
    imageUrl:
      "https://images.unsplash.com/photo-1633078654544-61b3455b9161?w=800&q=80",
  },
  {
    make: "Kia",
    model: "Sportage",
    year: 2023,
    price: 3750000,
    status: CarStatus.reserved,
    description:
      "The 2023 Kia Sportage is a head-turner with its dramatic 'Opposites United' design language. Powered by a 1.6L turbocharged engine, it features a dual panoramic display, harman/kardon audio, Kia DriveWise safety tech, and a spacious split-level trunk. This one is currently reserved — enquire for next availability.",
    imageUrl:
      "https://images.unsplash.com/photo-1619767886558-efdc259b9a42?w=800&q=80",
  },
  {
    make: "Toyota",
    model: "Fortuner",
    year: 2020,
    price: 5200000,
    status: CarStatus.available,
    description:
      "The Toyota Fortuner 2020 is the king of Pakistani roads — a powerful body-on-frame 4x4 SUV with a 2.7L petrol engine, 7-seat configuration, and legendary off-road capability. Features include multi-terrain select, a large 8-inch display, leather seats, and Toyota's renowned reliability. Perfect for large families or adventurers.",
    imageUrl:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800&q=80",
  },
];

async function main() {
  console.log("🌱 Seeding ATTA Motors database...");

  // Clear existing cars
  await prisma.car.deleteMany();
  console.log("  ✓ Cleared existing cars");

  // Insert sample cars
  for (const car of cars) {
    await prisma.car.create({ data: car });
    console.log(`  ✓ Created: ${car.year} ${car.make} ${car.model}`);
  }

  console.log(`\n🚗 Seeded ${cars.length} cars successfully!`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
