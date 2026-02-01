export const API_ENDPOINTS = {
  // Auth
  AUTH_LOGIN: "/api/auth/login",
  AUTH_REGISTER: "/api/auth/register",
  AUTH_LOGOUT: "/api/auth/logout",
  AUTH_ME: "/api/auth/me",
  
  // Cars
  CARS_LIST: "/api/cars",
  CARS_FEATURED: "/api/cars/featured",
  CAR_DETAILS: (id: string) => `/api/cars/${id}`,
  
  // Bookings
  BOOKINGS_LIST: "/api/bookings",
  BOOKINGS_CREATE: "/api/bookings",
  BOOKING_DETAILS: (id: string) => `/api/bookings/${id}`,
  BOOKING_CANCEL: (id: string) => `/api/bookings/${id}/cancel`,
  
  // Users
  USER_PROFILE: "/api/users/profile",
  USER_UPDATE: "/api/users/profile",
  
  // Admin
  ADMIN_CARS: "/api/admin/cars",
  ADMIN_BOOKINGS: "/api/admin/bookings",
  ADMIN_USERS: "/api/admin/users",
};
