// Cars Service
export interface Car {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  image: string;
  category: "economy" | "comfort" | "luxury" | "suv";
  transmission: "manual" | "automatic";
  fuelType: "petrol" | "diesel" | "hybrid" | "electric";
  seats: number;
  doors: number;
  baggage: number;
  features: string[];
  rating: number;
  reviews: number;
  available: boolean;
}

const API_BASE = "/api/cars";

export const carsService = {
  async getAllCars(filters?: {
    category?: string;
    priceMin?: number;
    priceMax?: number;
    search?: string;
  }): Promise<Car[]> {
    const params = new URLSearchParams();
    if (filters?.category) params.append("category", filters.category);
    if (filters?.priceMin)
      params.append("priceMin", filters.priceMin.toString());
    if (filters?.priceMax)
      params.append("priceMax", filters.priceMax.toString());
    if (filters?.search) params.append("search", filters.search);

    const response = await fetch(`${API_BASE}?${params.toString()}`);

    if (!response.ok) {
      throw new Error("Failed to fetch cars");
    }

    return await response.json();
  },

  async getCarById(carId: string): Promise<Car> {
    const response = await fetch(`${API_BASE}/${carId}`);

    if (!response.ok) {
      throw new Error("Failed to fetch car");
    }

    return await response.json();
  },

  async getFeaturedCars(): Promise<Car[]> {
    const response = await fetch(`${API_BASE}/featured`);

    if (!response.ok) {
      throw new Error("Failed to fetch featured cars");
    }

    return await response.json();
  },

  async checkAvailability(
    carId: string,
    startDate: string,
    endDate: string,
  ): Promise<boolean> {
    const response = await fetch(`${API_BASE}/${carId}/availability`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ startDate, endDate }),
    });

    if (!response.ok) {
      throw new Error("Failed to check availability");
    }

    const data = await response.json();
    return data.available;
  },
};
