const { Client } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

const client = new Client({
  connectionString: process.env.DIRECT_URL, // use direct url to bypass pgbouncer for DDL/Seeding if needed
});

async function run() {
  try {
    await client.connect();
    console.log("Connected to DB for seeding.");

    // Clear existing cars
    await client.query(`TRUNCATE TABLE atta_cars CASCADE;`);

    const cars = [
      {
        make: "Toyota",
        model: "Land Cruiser V8",
        year: 2020,
        price: 45000000,
        status: "available",
        description: "Immaculate condition V8. Fully loaded with premium options, leather interior, and advanced safety features. Perfect for luxury off-roading.",
        mileage: 35000,
        engine: "4.5L V8",
        transmission: "Automatic",
        color: "Pearl White",
        fuelType: "Diesel",
        imageUrls: [
          "https://images.unsplash.com/photo-1579624536762-b91c06283dbb?auto=format&fit=crop&q=80&w=800",
          "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800",
          "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=800"
        ]
      },
      {
        make: "Honda",
        model: "Civic Oriel",
        year: 2022,
        price: 7800000,
        status: "available",
        description: "Latest shape Civic Oriel. Sunroof, leather seats, original paint, totally genuine condition.",
        mileage: 12000,
        engine: "1.8L i-VTEC",
        transmission: "CVT",
        color: "Crystal Black",
        fuelType: "Petrol",
        imageUrls: [
          "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=800",
          "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=800",
          "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800"
        ]
      },
      {
        make: "Toyota",
        model: "Corolla Altis Grande",
        year: 2021,
        price: 6500000,
        status: "available",
        description: "Excellent family car, first owner, fully maintained by authorized dealership. Smooth drive.",
        mileage: 28000,
        engine: "1.8L",
        transmission: "CVT",
        color: "Super White",
        fuelType: "Petrol",
        imageUrls: [
          "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=800",
          "https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=800",
          "https://images.unsplash.com/photo-1619682817481-e994891cd1f5?auto=format&fit=crop&q=80&w=800"
        ]
      },
      {
        make: "Suzuki",
        model: "Alto VXL",
        year: 2023,
        price: 3200000,
        status: "available",
        description: "Zero meter condition, unregistered, perfect for city driving and excellent fuel economy.",
        mileage: 500,
        engine: "660cc",
        transmission: "AGS",
        color: "Graphite Grey",
        fuelType: "Petrol",
        imageUrls: [
          "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=800",
          "https://images.unsplash.com/photo-1619682817481-e994891cd1f5?auto=format&fit=crop&q=80&w=800"
        ]
      },
      {
        make: "Hyundai",
        model: "Tucson AWD",
        year: 2022,
        price: 8500000,
        status: "available",
        description: "Luxury SUV with panoramic sunroof, AWD capability, and premium leather interior.",
        mileage: 18000,
        engine: "2.0L",
        transmission: "Automatic",
        color: "Aqua Silver",
        fuelType: "Petrol",
        imageUrls: [
          "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800",
          "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=800",
          "https://images.unsplash.com/photo-1579624536762-b91c06283dbb?auto=format&fit=crop&q=80&w=800"
        ]
      }
    ];

    for (const car of cars) {
      await client.query(
        `INSERT INTO atta_cars (make, model, year, price, status, description, mileage, engine, transmission, color, "fuelType", image_urls, created_at, updated_at) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, NOW(), NOW())`,
        [car.make, car.model, car.year, car.price, car.status, car.description, car.mileage, car.engine, car.transmission, car.color, car.fuelType, car.imageUrls]
      );
    }

    console.log("Seeded cars with detailed specs successfully!");
  } catch (error) {
    console.error("Seeding error:", error);
  } finally {
    await client.end();
  }
}

run();
