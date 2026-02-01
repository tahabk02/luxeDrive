export const ROUTES = {
  HOME: "/",
  CARS: "/cars",
  CAR_DETAILS: "/cars/:id",
  ABOUT: "/about",
  CONTACT: "/contact",
  
  // Auth routes
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
  FORGOT_PASSWORD: "/auth/forgot-password",
  
  // User routes
  DASHBOARD: "/dashboard",
  PROFILE: "/profile",
  BOOKINGS: "/bookings",
  FAVORITES: "/favorites",
  
  // Admin routes
  ADMIN_DASHBOARD: "/admin",
  ADMIN_CARS: "/admin/cars",
  ADMIN_BOOKINGS: "/admin/bookings",
  ADMIN_USERS: "/admin/users",
  ADMIN_ANALYTICS: "/admin/analytics",
  
  // Not found
  NOT_FOUND: "*",
};

export const NAVIGATION_LINKS = [
  { label: "Home", href: ROUTES.HOME },
  { label: "Cars", href: ROUTES.CARS },
  { label: "About", href: ROUTES.ABOUT },
  { label: "Contact", href: ROUTES.CONTACT },
];
