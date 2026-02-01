const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const User = require("./models/User");
const Car = require("./models/Car");

dotenv.config();

const cars = [
  {
    name: "911 Turbo",
    brand: "Porsche",
    model: "911 Turbo S",
    year: 2024,
    category: "sports",
    pricePerDay: 1200,
    discount: {
      percentage: 10,
      validUntil: new Date("2024-12-31"),
    },
    images: [
      {
        url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
        isPrimary: true,
      },
    ],
    features: [
      {
        name: "Sport Mode",
        icon: "zap",
        description: "Enhanced performance mode",
      },
      {
        name: "Premium Sound",
        icon: "music",
        description: "Burmester® High-End Surround Sound System",
      },
      {
        name: "Panoramic Roof",
        icon: "sun",
        description: "Glass panoramic roof",
      },
      {
        name: "Heated Seats",
        icon: "thermometer",
        description: "Front and rear heated seats",
      },
    ],
    specifications: {
      engine: "3.8L Twin-Turbo Flat-6",
      horsepower: 640,
      torque: 590,
      acceleration: "2.6s 0-60 mph",
      topSpeed: 205,
      fuelType: "petrol",
      transmission: "automatic",
      seats: 4,
      doors: 2,
      color: "GT Silver Metallic",
      interiorColor: "Black Leather",
    },
    location: {
      city: "Los Angeles",
      address: "123 Luxury Drive, Beverly Hills",
      coordinates: { lat: 34.0522, lng: -118.2437 },
    },
    availability: {
      status: "available",
    },
    isFeatured: true,
  },
  {
    name: "S-Class",
    brand: "Mercedes-Benz",
    model: "S 580",
    year: 2024,
    category: "luxury",
    pricePerDay: 800,
    images: [
      {
        url: "https://images.unsplash.com/photo-1553440569-bcc63803a83d",
        isPrimary: true,
      },
    ],
    features: [
      {
        name: "Massage Seats",
        icon: "heart",
        description: "Energizing massage function",
      },
      {
        name: "Ambient Lighting",
        icon: "lightbulb",
        description: "64-color ambient lighting",
      },
      {
        name: "Air Suspension",
        icon: "wind",
        description: "AIRMATIC air suspension",
      },
      {
        name: "Night Vision",
        icon: "eye",
        description: "Night View Assist Plus",
      },
    ],
    specifications: {
      engine: "4.0L V8 Biturbo",
      horsepower: 496,
      torque: 516,
      acceleration: "4.4s 0-60 mph",
      topSpeed: 130,
      fuelType: "petrol",
      transmission: "automatic",
      seats: 5,
      doors: 4,
      color: "Obsidian Black",
      interiorColor: "Macchiato Beige Leather",
    },
    location: {
      city: "New York",
      address: "456 Park Avenue",
      coordinates: { lat: 40.7128, lng: -74.006 },
    },
    availability: {
      status: "available",
    },
    isFeatured: true,
  },
  {
    name: "Huracán Spyder",
    brand: "Lamborghini",
    model: "Huracán EVO Spyder",
    year: 2024,
    category: "sports",
    pricePerDay: 2500,
    images: [
      {
        url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8",
        isPrimary: true,
      },
    ],
    features: [
      {
        name: "Convertible",
        icon: "droplet",
        description: "Retractable soft top",
      },
      {
        name: "Launch Control",
        icon: "rocket",
        description: "Optimal acceleration system",
      },
      {
        name: "Carbon Ceramic",
        icon: "shield",
        description: "Carbon ceramic brakes",
      },
      {
        name: "Dynamic Steering",
        icon: "navigation",
        description: "Lamborghini Dynamic Steering",
      },
    ],
    specifications: {
      engine: "5.2L V10",
      horsepower: 640,
      torque: 443,
      acceleration: "3.1s 0-60 mph",
      topSpeed: 202,
      fuelType: "petrol",
      transmission: "automatic",
      seats: 2,
      doors: 2,
      color: "Arancio Borealis",
      interiorColor: "Nero Ade Leather",
    },
    location: {
      city: "Miami",
      address: "789 Ocean Drive",
      coordinates: { lat: 25.7617, lng: -80.1918 },
    },
    availability: {
      status: "maintenance",
      nextAvailable: new Date("2024-02-01"),
      maintenanceSchedule: [
        {
          startDate: new Date("2024-01-25"),
          endDate: new Date("2024-01-31"),
          description: "Annual maintenance and inspection",
        },
      ],
    },
  },
  {
    name: "Model S",
    brand: "Tesla",
    model: "Model S Plaid",
    year: 2024,
    category: "electric",
    pricePerDay: 450,
    discount: {
      percentage: 15,
      validUntil: new Date("2024-02-15"),
    },
    images: [
      {
        url: "https://images.unsplash.com/photo-1560958089-b8a1929cea89",
        isPrimary: true,
      },
    ],
    features: [
      {
        name: "Autopilot",
        icon: "cpu",
        description: "Full Self-Driving capability",
      },
      {
        name: "Ludicrous Mode",
        icon: "battery-charging",
        description: "Acceleration from 0-60 mph in 1.99s",
      },
      {
        name: "Plaid Power",
        icon: "zap",
        description: "1,020 horsepower tri-motor setup",
      },
      {
        name: "Yoke Steering",
        icon: "circle",
        description: "Aircraft-style steering yoke",
      },
    ],
    specifications: {
      engine: "Tri-motor",
      horsepower: 1020,
      torque: 1050,
      acceleration: "1.99s 0-60 mph",
      topSpeed: 200,
      fuelType: "electric",
      transmission: "automatic",
      seats: 5,
      doors: 4,
      color: "Pearl White Multi-Coat",
      interiorColor: "Black Premium",
    },
    location: {
      city: "San Francisco",
      address: "101 Silicon Valley Road",
      coordinates: { lat: 37.7749, lng: -122.4194 },
    },
    availability: {
      status: "available",
    },
    isFeatured: true,
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    // Clear existing data
    await User.deleteMany({});
    await Car.deleteMany({});
    console.log("🗑️  Cleared existing data");

    // Create admin user
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("admin123", salt);

    const admin = new User({
      firstName: "Admin",
      lastName: "User",
      email: "admin@luxedrive.com",
      password: hashedPassword,
      phone: "+1234567890",
      licenseNumber: "ADMIN001",
      role: "admin",
      isVerified: true,
      address: {
        street: "123 Admin Street",
        city: "Administration City",
        state: "AC",
        zipCode: "12345",
        country: "Adminland",
      },
    });

    await admin.save();
    console.log("👑 Admin user created");

    // Create regular user
    const userPassword = await bcrypt.hash("user123", salt);
    const user = new User({
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      password: userPassword,
      phone: "+0987654321",
      licenseNumber: "USER001",
      isVerified: true,
      address: {
        street: "456 User Avenue",
        city: "Usertown",
        state: "UT",
        zipCode: "54321",
        country: "Userland",
      },
      stats: {
        totalBookings: 3,
        totalSpent: 4500,
        memberSince: new Date("2023-06-15"),
      },
    });

    await user.save();
    console.log("👤 Regular user created");

    // Insert cars
    await Car.insertMany(cars);
    console.log(`🚗 ${cars.length} cars inserted`);

    console.log("✅ Database seeding completed successfully");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
