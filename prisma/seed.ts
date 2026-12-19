import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

console.log(
  "Database URL:",
  process.env.DATABASE_URL?.replace(/:[^:@/]+@/, ":****@"),
);
const pool = new Pool({
  connectionString: process.env.DATABASE_URL!,
});

const adapter = new PrismaPg(pool);
export const prisma = new PrismaClient({ adapter });

const cars = [
  {
    name: "Corolla",
    brand: "Toyota",
    type: "sedan",
    seats: 5,
    transmission: "automatic",
    fuelType: "petrol",
    pricePerDay: 45.0,
    imageUrl:
      "https://images.unsplash.com/photo-1638618164682-12b986ec2a75?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    location: "Pretoria",
    description:
      "Reliable, fuel-efficient sedan perfect for city driving and commutes.",
  },
  {
    name: "RAV4",
    brand: "Toyota",
    type: "suv",
    seats: 5,
    transmission: "automatic",
    fuelType: "hybrid",
    pricePerDay: 75.0,
    imageUrl:
      "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=800",
    location: "Pretoria",
    description:
      "Spacious hybrid SUV, great for family trips and light off-road use.",
  },
  {
    name: "Model 3",
    brand: "Tesla",
    type: "electric",
    seats: 5,
    transmission: "automatic",
    fuelType: "electric",
    pricePerDay: 120.0,
    imageUrl: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800",
    location: "Johannesburg",
    description:
      "All-electric sedan with autopilot features and zero emissions.",
  },
  {
    name: "3 Series",
    brand: "BMW",
    type: "luxury",
    seats: 5,
    transmission: "automatic",
    fuelType: "petrol",
    pricePerDay: 110.0,
    imageUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
    location: "Johannesburg",
    description: "Premium sedan with a smooth ride, ideal for business travel.",
  },
  {
    name: "Civic",
    brand: "Honda",
    type: "sedan",
    seats: 5,
    transmission: "manual",
    fuelType: "petrol",
    pricePerDay: 40.0,
    imageUrl:
      "https://images.unsplash.com/photo-1578659258511-4a4e7dee7344?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    location: "Cape Town",
    description:
      "Compact and economical, a solid choice for budget-conscious renters.",
  },
  {
    name: "Hilux",
    brand: "Toyota",
    type: "suv",
    seats: 5,
    transmission: "manual",
    fuelType: "diesel",
    pricePerDay: 85.0,
    imageUrl:
      "https://images.unsplash.com/photo-1778263726438-fc328b33c884?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    location: "Pretoria",
    description:
      "Rugged double-cab bakkie, built for road trips and rough terrain.",
  },
  {
    name: "A-Class",
    brand: "Mercedes-Benz",
    type: "luxury",
    seats: 5,
    transmission: "automatic",
    fuelType: "petrol",
    pricePerDay: 100.0,
    imageUrl:
      "https://images.unsplash.com/photo-1615228939096-9ead6c74008e?q=80&w=415&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    location: "Cape Town",
    description:
      "Compact luxury hatchback with premium interior and tech features.",
  },
  {
    name: "Polo Vivo",
    brand: "Volkswagen",
    type: "sedan",
    seats: 5,
    transmission: "manual",
    fuelType: "petrol",
    pricePerDay: 35.0,
    imageUrl:
      "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    location: "Durban",
    description:
      "Affordable, easy-to-drive hatchback, great for first-time renters.",
  },
  {
    name: "X5",
    brand: "BMW",
    type: "suv",
    seats: 7,
    transmission: "automatic",
    fuelType: "petrol",
    pricePerDay: 150.0,
    imageUrl:
      "https://images.unsplash.com/photo-1653227158553-ddaa680cdd65?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    location: "Johannesburg",
    description:
      "Full-size luxury SUV with seating for 7, ideal for larger groups.",
  },
  {
    name: "Leaf",
    brand: "Nissan",
    type: "electric",
    seats: 5,
    transmission: "automatic",
    fuelType: "electric",
    pricePerDay: 90.0,
    imageUrl:
      "https://images.unsplash.com/photo-1551817280-6d59c77ce1b8?q=80&w=1551&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    location: "Cape Town",
    description: "Practical electric hatchback, affordable and easy to charge.",
  },
];

const main = async () => {
  console.log("Seeding database...");

  for (const car of cars) {
    const existing = await prisma.car.findFirst({
      where: { brand: car.brand, name: car.name },
    });

    if (existing) {
      await prisma.car.update({ where: { id: existing.id }, data: car });
    } else {
      await prisma.car.create({ data: car });
    }
  }

  console.log(`Synced ${cars.length} cars.`);
};

main()
  .catch((event) => {
    console.error(event);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
