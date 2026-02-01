// Booking Service
export interface Booking {
  id: string;
  userId: string;
  carId: string;
  carName: string;
  carBrand: string;
  pickupDate: string;
  dropoffDate: string;
  pickupLocation: string;
  dropoffLocation: string;
  totalCost: number;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  confirmationNumber: string;
  createdAt: string;
}

export interface CreateBookingRequest {
  carId: string;
  pickupDate: string;
  dropoffDate: string;
  pickupLocation: string;
  dropoffLocation: string;
}

const API_BASE = "/api/bookings";

export const bookingService = {
  async getUserBookings(): Promise<Booking[]> {
    const token = localStorage.getItem("authToken");
    if (!token) {
      throw new Error("Not authenticated");
    }

    const response = await fetch(`${API_BASE}/my-bookings`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to fetch bookings");
    }

    return await response.json();
  },

  async getBookingById(bookingId: string): Promise<Booking> {
    const token = localStorage.getItem("authToken");
    if (!token) {
      throw new Error("Not authenticated");
    }

    const response = await fetch(`${API_BASE}/${bookingId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to fetch booking");
    }

    return await response.json();
  },

  async createBooking(data: CreateBookingRequest): Promise<Booking> {
    const token = localStorage.getItem("authToken");
    if (!token) {
      throw new Error("Not authenticated");
    }

    const response = await fetch(API_BASE, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to create booking");
    }

    return await response.json();
  },

  async cancelBooking(
    bookingId: string,
  ): Promise<{ success: boolean; message: string }> {
    const token = localStorage.getItem("authToken");
    if (!token) {
      throw new Error("Not authenticated");
    }

    const response = await fetch(`${API_BASE}/${bookingId}/cancel`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to cancel booking");
    }

    return await response.json();
  },

  async downloadInvoice(bookingId: string): Promise<Blob> {
    const token = localStorage.getItem("authToken");
    if (!token) {
      throw new Error("Not authenticated");
    }

    const response = await fetch(`${API_BASE}/${bookingId}/invoice`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to download invoice");
    }

    return await response.blob();
  },
};
