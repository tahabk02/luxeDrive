export const calculateRentalPrice = (
  dailyRate: number,
  startDate: Date,
  endDate: Date,
  insuranceIncluded: boolean = false
): number => {
  const days = Math.ceil(
    (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
  );
  
  const basePrice = dailyRate * Math.max(days, 1);
  const insurance = insuranceIncluded ? basePrice * 0.1 : 0;
  
  return basePrice + insurance;
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
};

export const calculateDaysRental = (startDate: Date, endDate: Date): number => {
  return Math.ceil(
    (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
  );
};
