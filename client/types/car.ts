export interface Car {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  image: string;
  images: string[];
  price: number;
  pricePerDay: number;
  category: CarCategory;
  transmission: "automatic" | "manual";
  fuelType: "electric" | "petrol" | "diesel" | "hybrid";
  seats: number;
  luggage: number;
  mileage?: number;
  acceleration?: string;
  topSpeed?: string;
  power?: string;
  featured?: boolean;
  available: boolean;
  description: string;
  features: string[];
  rating?: number;
  reviews?: number;
}

export type CarCategory = "economy" | "comfort" | "luxury" | "sport" | "suv" | "exotic";

export interface CarFilter {
  brand?: string;
  category?: CarCategory;
  priceRange?: [number, number];
  fuelType?: string;
  transmission?: string;
  seats?: number;
}
