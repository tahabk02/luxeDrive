import { RequestHandler } from "express";

// Mock cars data
const CARS = [
  {
    id: "1",
    name: "911 Carrera",
    brand: "Porsche",
    model: "911",
    year: 2024,
    price: 250,
    image: "https://via.placeholder.com/400x300?text=Porsche+911",
    category: "luxury",
    transmission: "automatic",
    fuelType: "petrol",
    seats: 4,
    doors: 2,
    baggage: 120,
    features: ["Leather Seats", "Sunroof", "Navigation", "Premium Sound"],
    rating: 4.9,
    reviews: 156,
    available: true,
  },
  {
    id: "2",
    name: "BMW 7 Series",
    brand: "BMW",
    model: "7 Series",
    year: 2024,
    price: 200,
    image: "https://via.placeholder.com/400x300?text=BMW+7+Series",
    category: "luxury",
    transmission: "automatic",
    fuelType: "hybrid",
    seats: 5,
    doors: 4,
    baggage: 500,
    features: [
      "All-Wheel Drive",
      "Adaptive Suspension",
      "Night Vision",
      "Panoramic Roof",
    ],
    rating: 4.8,
    reviews: 234,
    available: true,
  },
  {
    id: "3",
    name: "Mercedes-AMG S-Class",
    brand: "Mercedes",
    model: "S-Class",
    year: 2024,
    price: 220,
    image: "https://via.placeholder.com/400x300?text=Mercedes+S-Class",
    category: "luxury",
    transmission: "automatic",
    fuelType: "petrol",
    seats: 5,
    doors: 4,
    baggage: 510,
    features: [
      "Burmester Sound",
      "Airmatic Suspension",
      "Augmented Reality Display",
    ],
    rating: 4.9,
    reviews: 189,
    available: true,
  },
  {
    id: "4",
    name: "Range Rover Sport",
    brand: "Range Rover",
    model: "Sport",
    year: 2024,
    price: 180,
    image: "https://via.placeholder.com/400x300?text=Range+Rover+Sport",
    category: "suv",
    transmission: "automatic",
    fuelType: "diesel",
    seats: 5,
    doors: 4,
    baggage: 900,
    features: ["All-Terrain Response", "Air Suspension", "Meridian Sound"],
    rating: 4.7,
    reviews: 145,
    available: true,
  },
  {
    id: "5",
    name: "Tesla Model S",
    brand: "Tesla",
    model: "Model S",
    year: 2024,
    price: 150,
    image: "https://via.placeholder.com/400x300?text=Tesla+Model+S",
    category: "comfort",
    transmission: "automatic",
    fuelType: "electric",
    seats: 5,
    doors: 4,
    baggage: 900,
    features: [
      "Autopilot",
      "Supercharging Ready",
      "Glass Roof",
      "Premium Sound",
    ],
    rating: 4.8,
    reviews: 312,
    available: true,
  },
  {
    id: "6",
    name: "Audi A4",
    brand: "Audi",
    model: "A4",
    year: 2024,
    price: 100,
    image: "https://via.placeholder.com/400x300?text=Audi+A4",
    category: "comfort",
    transmission: "automatic",
    fuelType: "diesel",
    seats: 5,
    doors: 4,
    baggage: 460,
    features: ["Quattro AWD", "Virtual Cockpit", "Bang & Olufsen Sound"],
    rating: 4.6,
    reviews: 234,
    available: true,
  },
];

export const handleGetAllCars: RequestHandler = (req, res) => {
  try {
    const { category, priceMin, priceMax, search } = req.query;

    let filteredCars = [...CARS];

    if (category && category !== "all") {
      filteredCars = filteredCars.filter((car) => car.category === category);
    }

    if (priceMin) {
      filteredCars = filteredCars.filter(
        (car) => car.price >= parseInt(priceMin as string),
      );
    }

    if (priceMax) {
      filteredCars = filteredCars.filter(
        (car) => car.price <= parseInt(priceMax as string),
      );
    }

    if (search) {
      const searchLower = (search as string).toLowerCase();
      filteredCars = filteredCars.filter(
        (car) =>
          car.name.toLowerCase().includes(searchLower) ||
          car.brand.toLowerCase().includes(searchLower),
      );
    }

    return res.json(filteredCars);
  } catch (error) {
    console.error("Get cars error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch cars",
    });
  }
};

export const handleGetFeaturedCars: RequestHandler = (req, res) => {
  try {
    const featured = CARS.slice(0, 3); // Return first 3 cars as featured
    return res.json(featured);
  } catch (error) {
    console.error("Get featured cars error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch featured cars",
    });
  }
};

export const handleGetCarById: RequestHandler = (req, res) => {
  try {
    const { carId } = req.params;
    const car = CARS.find((c) => c.id === carId);

    if (!car) {
      return res.status(404).json({
        success: false,
        message: "Car not found",
      });
    }

    return res.json(car);
  } catch (error) {
    console.error("Get car error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch car",
    });
  }
};

export const handleCheckAvailability: RequestHandler = (req, res) => {
  try {
    const { carId } = req.params;
    const { startDate, endDate } = req.body;

    const car = CARS.find((c) => c.id === carId);

    if (!car) {
      return res.status(404).json({
        success: false,
        message: "Car not found",
      });
    }

    // Simple availability check - always available in demo
    return res.json({
      available: car.available,
      carId,
      startDate,
      endDate,
    });
  } catch (error) {
    console.error("Check availability error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to check availability",
    });
  }
};
