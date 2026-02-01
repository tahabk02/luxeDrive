export interface Booking {
  id: string;
  carId: string;
  userId: string;
  startDate: Date;
  endDate: Date;
  pickupLocation: string;
  dropoffLocation: string;
  status: BookingStatus;
  totalPrice: number;
  insuranceIncluded: boolean;
  driverAge?: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed" | "in-progress";

export interface BookingRequest {
  carId: string;
  startDate: string;
  endDate: string;
  pickupLocation: string;
  dropoffLocation: string;
  insuranceIncluded: boolean;
  notes?: string;
}
