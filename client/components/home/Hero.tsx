import { Link } from "react-router-dom";
import { ROUTES } from "@/utils/constants/routes";
import { Car } from "@/types/car";
import { formatPrice } from "@/utils/helpers/priceCalculator";
import {
  ArrowRight,
  Fuel,
  Users,
  Zap,
  Calendar,
  MapPin,
  Star,
  Shield,
  Sparkles,
  Car as CarIcon,
  Gauge,
  Wind,
  Battery,
  Wifi,
  Music,
  Thermometer,
  Navigation,
  CheckCircle,
  Clock,
  Heart,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";

interface CarGalleryProps {
  cars: Car[];
  isLoading?: boolean;
  viewMode?: "grid" | "list";
}

// Real luxury car data
const REAL_LUXURY_CARS = [
  {
    id: "1",
    name: "911 Turbo S",
    brand: "Porsche",
    model: "911 Turbo S",
    year: 2024,
    category: "sports",
    pricePerDay: 1299,
    discountedPrice: 1199,
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?https://turbochiron.com/2025/05/bugatti-chiron-super-sport-pinnacle-of_23.html=80&w=2070&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-https://turbochiron.com/2025/05/bugatti-chiron-super-sport-pinnacle-of_23.html-7e6692767b70",
      "https://images.unsplash.com/photo-https://turbochiron.com/2025/05/bugatti-chiron-super-sport-pinnacle-of_23.html-15c6c0565c9b",
      "https://images.unsplash.com/photo-1580273916550-https://turbochiron.com/2025/05/bugatti-chiron-super-sport-pinnacle-of_23.html",
    ],
    description:
      "Experience ultimate performance with the 2024 Porsche 911 Turbo S. Featuring a 3.8L twin-turbo flat-6 engine producing 640 horsepower, this masterpiece accelerates from 0-60 mph in just 2.6 seconds.",
    rating: 4.9,
    reviews: 128,
    seats: 4,
    fuelType: "premium",
    transmission: "8-speed PDK",
    mileage: "Unlimited",
    features: [
      "Sport Chrono Package",
      "Burmester Sound System",
      "Adaptive Sport Seats",
      "Night Vision Assist",
      "InnoDrive with Adaptive Cruise",
      "Porsche Ceramic Composite Brakes",
    ],
    specifications: {
      engine: "3.8L Twin-Turbo Flat-6",
      horsepower: 640,
      torque: 590,
      acceleration: "2.6s 0-60 mph",
      topSpeed: 205,
      fuelEconomy: "20 city / 26 highway",
    },
    availability: {
      status: "available",
      nextAvailable: "Immediate",
      location: "Los Angeles, CA",
    },
    isFeatured: true,
    safetyFeatures: [
      "Lane Keep Assist",
      "Adaptive Cruise",
      "Night Vision",
      "Park Assist",
      "360 Camera",
    ],
    entertainment: [
      "Apple CarPlay",
      "Android Auto",
      "WiFi Hotspot",
      "Premium Audio",
    ],
    included: ["Insurance", "Unlimited Miles", "24/7 Roadside", "Car Delivery"],
    bookingsCount: 45,
  },
  {
    id: "2",
    name: "S 580 4MATIC",
    brand: "Mercedes-Benz",
    model: "S-Class S 580",
    year: 2024,
    category: "luxury",
    pricePerDay: 899,
    discountedPrice: null,
    image:
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=2070&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d",
      "https://images.unsplash.com/photo-1555212697-194d092e3b8f",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537",
    ],
    description:
      "The epitome of luxury and technology. The Mercedes-Benz S-Class offers first-class comfort with massage seats, ambient lighting, and the latest MBUX infotainment system.",
    rating: 4.8,
    reviews: 94,
    seats: 5,
    fuelType: "premium",
    transmission: "9G-Tronic",
    mileage: "Unlimited",
    features: [
      "Executive Rear Seat Package",
      "Energizing Comfort Control",
      "Burmester 4D Surround Sound",
      "Magic Body Control",
      "Digital Light Headlights",
      "MBUX Interior Assistant",
    ],
    specifications: {
      engine: "4.0L V8 Biturbo",
      horsepower: 496,
      torque: 516,
      acceleration: "4.4s 0-60 mph",
      topSpeed: 130,
      fuelEconomy: "19 city / 28 highway",
    },
    availability: {
      status: "available",
      nextAvailable: "Immediate",
      location: "Beverly Hills, CA",
    },
    isFeatured: true,
    safetyFeatures: [
      "Active Distance Assist",
      "Active Steering Assist",
      "Pre-Safe Sound",
      "Rear Airbags",
    ],
    entertainment: [
      "MBUX with AI",
      "Augmented Reality Navigation",
      "5G Connectivity",
      "Rear Seat Entertainment",
    ],
    included: [
      "Chauffeur Service Option",
      "Valet Parking",
      "Luxury Amenities Kit",
    ],
    bookingsCount: 62,
  },
  {
    id: "3",
    name: "Huracán EVO Spyder",
    brand: "Lamborghini",
    model: "Huracán EVO RWD Spyder",
    year: 2024,
    category: "supercar",
    pricePerDay: 2499,
    discountedPrice: 2299,
    image:
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=2070&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8",
      "https://images.unsplash.com/photo-1507136566006-cfc505b114fc",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537",
    ],
    description:
      "Pure Italian supercar emotion. The Huracán EVO Spyder combines breathtaking design with a naturally aspirated V10 engine and retractable soft top for the ultimate open-air driving experience.",
    rating: 4.9,
    reviews: 76,
    seats: 2,
    fuelType: "premium",
    transmission: "7-speed LDF",
    mileage: "100 miles/day",
    features: [
      "ALA 2.0 Aerodynamics",
      "Lamborghini Dinamica Veicolo Integrata",
      "Carbon Ceramic Brakes",
      "Forged Composite Interior",
      "Anima Selector",
      "Launch Control",
    ],
    specifications: {
      engine: "5.2L V10",
      horsepower: 610,
      torque: 413,
      acceleration: "3.3s 0-60 mph",
      topSpeed: 201,
      fuelEconomy: "13 city / 18 highway",
    },
    availability: {
      status: "booked",
      nextAvailable: "2024-02-15",
      location: "Miami, FL",
    },
    isFeatured: true,
    safetyFeatures: [
      "Electronic Stability Control",
      "Traction Control",
      "Carbon Ceramic Brakes",
      "Rear Camera",
    ],
    entertainment: [
      "Apple CarPlay",
      "Lamborghini Infotainment",
      "Navigation",
      "Premium Audio",
    ],
    included: [
      "Track Day Experience",
      "Professional Photography",
      "Concierge Service",
    ],
    bookingsCount: 38,
  },
  {
    id: "4",
    name: "Model S Plaid",
    brand: "Tesla",
    model: "Model S Plaid",
    year: 2024,
    category: "electric",
    pricePerDay: 599,
    discountedPrice: 549,
    image:
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=2070&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89",
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537",
    ],
    description:
      "The fastest production car in the world. With 1,020 horsepower and a 0-60 mph time of 1.99 seconds, the Model S Plaid redefines electric performance with unmatched technology.",
    rating: 4.7,
    reviews: 203,
    seats: 5,
    fuelType: "electric",
    transmission: "Tri-motor AWD",
    mileage: "350 miles",
    features: [
      "Full Self-Driving Capability",
      "Plaid Power Train",
      "Yoke Steering",
      "22 Speaker Audio System",
      "Game Mode with Steam",
      "Smart Air Suspension",
    ],
    specifications: {
      engine: "Tri-motor",
      horsepower: 1020,
      torque: 1050,
      acceleration: "1.99s 0-60 mph",
      topSpeed: 200,
      range: "396 miles",
    },
    availability: {
      status: "available",
      nextAvailable: "Immediate",
      location: "San Francisco, CA",
    },
    isFeatured: true,
    safetyFeatures: [
      "Autopilot",
      "Automatic Emergency Braking",
      "Blind Spot Monitoring",
      "8 Cameras",
    ],
    entertainment: [
      "Tesla Arcade",
      "Netflix & YouTube",
      "Caraoke",
      "Premium Connectivity",
    ],
    included: [
      "Supercharging",
      "Mobile Connector",
      "Premium Connectivity",
      "Over-the-air Updates",
    ],
    bookingsCount: 71,
  },
  {
    id: "5",
    name: "Cullinan",
    brand: "Rolls-Royce",
    model: "Cullinan",
    year: 2024,
    category: "suv",
    pricePerDay: 1999,
    discountedPrice: null,
    image:
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=2070&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d",
      "https://images.unsplash.com/photo-1555212697-194d092e3b8f",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537",
    ],
    description:
      "The ultimate luxury SUV. Rolls-Royce Cullinan offers unparalleled comfort, bespoke craftsmanship, and effortless capability for the most discerning clients.",
    rating: 4.9,
    reviews: 42,
    seats: 5,
    fuelType: "premium",
    transmission: "8-speed Auto",
    mileage: "Unlimited",
    features: [
      "Bespoke Audio System",
      "Starlight Headliner",
      "Viewing Suite",
      "Picnic Boot",
      "Executive Lounge Seating",
      "RR Signature Umbrellas",
    ],
    specifications: {
      engine: "6.75L V12",
      horsepower: 563,
      torque: 627,
      acceleration: "5.0s 0-60 mph",
      topSpeed: 155,
      fuelEconomy: "12 city / 20 highway",
    },
    availability: {
      status: "available",
      nextAvailable: "Immediate",
      location: "New York, NY",
    },
    isFeatured: false,
    safetyFeatures: [
      "Night Vision",
      "Surround View Cameras",
      "Active Cruise Control",
      "Lane Departure Warning",
    ],
    entertainment: [
      "Rear Seat Entertainment",
      "Gesture Control",
      "WiFi Hotspot",
      "Naim Audio System",
    ],
    included: [
      "Personal Driver Option",
      "VIP Airport Service",
      "24/7 Concierge",
    ],
    bookingsCount: 28,
  },
  {
    id: "6",
    name: "DB12 Volante",
    brand: "Aston Martin",
    model: "DB12 Volante",
    year: 2024,
    category: "convertible",
    pricePerDay: 1499,
    discountedPrice: 1399,
    image:
      "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?q=80&w=2070&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1507136566006-cfc505b114fc",
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537",
    ],
    description:
      "British elegance meets modern performance. The DB12 Volante offers a perfect blend of grand touring comfort, convertible freedom, and exhilarating V8 power.",
    rating: 4.8,
    reviews: 56,
    seats: 4,
    fuelType: "premium",
    transmission: "8-speed Auto",
    mileage: "150 miles/day",
    features: [
      "Fabric Soft Top",
      "Bowers & Wilkins Audio",
      "Sports Seats",
      "Carbon Fiber Accents",
      "Launch Control",
      "Electronic Rear Differential",
    ],
    specifications: {
      engine: "4.0L V8 Biturbo",
      horsepower: 671,
      torque: 590,
      acceleration: "3.6s 0-60 mph",
      topSpeed: 202,
      fuelEconomy: "18 city / 24 highway",
    },
    availability: {
      status: "maintenance",
      nextAvailable: "2024-02-10",
      location: "Las Vegas, NV",
    },
    isFeatured: false,
    safetyFeatures: [
      "Traction Control",
      "Stability Control",
      "Parking Sensors",
      "Rear Camera",
    ],
    entertainment: [
      "Apple CarPlay",
      "Android Auto",
      "Navigation",
      "Premium Audio",
    ],
    included: ["Wind Deflector", "Premium Car Care Kit", "Valet Service"],
    bookingsCount: 34,
  },
];

export const CarGallery = ({
  cars: propCars,
  isLoading,
  viewMode = "list",
}: CarGalleryProps) => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [hoveredCar, setHoveredCar] = useState<string | null>(null);

  // Use real cars if no cars provided
  const cars = propCars.length > 0 ? propCars : REAL_LUXURY_CARS;

  const toggleFavorite = (carId: string) => {
    setFavorites((prev) =>
      prev.includes(carId)
        ? prev.filter((id) => id !== carId)
        : [...prev, carId],
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-100 text-green-800 border-green-200";
      case "booked":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "maintenance":
        return "bg-amber-100 text-amber-800 border-amber-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "available":
        return <CheckCircle className="w-3 h-3" />;
      case "booked":
        return <Clock className="w-3 h-3" />;
      case "maintenance":
        return <Sparkles className="w-3 h-3" />;
      default:
        return <Clock className="w-3 h-3" />;
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="card-luxury overflow-hidden animate-pulse"
          >
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
              <div className="lg:col-span-2 h-64 lg:h-auto bg-gradient-to-br from-slate-200 to-slate-300" />
              <div className="lg:col-span-2 p-8">
                <div className="h-6 bg-slate-200 rounded w-1/4 mb-4" />
                <div className="h-8 bg-slate-200 rounded w-1/2 mb-6" />
                <div className="space-y-2">
                  <div className="h-4 bg-slate-200 rounded w-full" />
                  <div className="h-4 bg-slate-200 rounded w-3/4" />
                </div>
              </div>
              <div className="border-t lg:border-t-0 lg:border-l border-slate-200 p-8">
                <div className="h-8 bg-slate-200 rounded w-1/2 mb-6" />
                <div className="h-12 bg-slate-200 rounded w-full" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    );
  }

  if (cars.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card-luxury p-16 text-center"
      >
        <CarIcon className="w-16 h-16 text-slate-300 mx-auto mb-6" />
        <h3 className="text-2xl font-bold text-slate-900 mb-3">
          No Luxury Vehicles Found
        </h3>
        <p className="text-slate-600 max-w-md mx-auto mb-8">
          We couldn't find any vehicles matching your criteria. Try adjusting
          your filters or explore our full collection.
        </p>
        <Link to={ROUTES.CARS}>
          <Button className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600">
            Browse All Cars
          </Button>
        </Link>
      </motion.div>
    );
  }

  return (
    <div className="space-y-8">
      {cars.map((car, index) => (
        <motion.div
          key={car.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          onMouseEnter={() => setHoveredCar(car.id)}
          onMouseLeave={() => setHoveredCar(null)}
        >
          <div className="card-luxury overflow-hidden group hover:shadow-2xl transition-all duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
              {/* Image Section */}
              <div className="lg:col-span-2 relative overflow-hidden">
                <div className="relative h-64 lg:h-full">
                  <img
                    src={car.image}
                    alt={`${car.brand} ${car.name}`}
                    className={`w-full h-full object-cover transition-all duration-700 ${
                      hoveredCar === car.id ? "scale-110" : "scale-100"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Status Badge */}
                  <div className="absolute top-4 left-4">
                    <Badge
                      className={`flex items-center gap-1.5 px-3 py-1.5 font-medium ${getStatusColor(car.availability?.status || "available")}`}
                    >
                      {getStatusIcon(car.availability?.status || "available")}
                      {(car.availability?.status || "available")
                        .charAt(0)
                        .toUpperCase() +
                        (car.availability?.status || "available").slice(1)}
                    </Badge>
                  </div>

                  {/* Favorite Button */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleFavorite(car.id);
                    }}
                    className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all duration-300 hover:scale-110"
                  >
                    <Heart
                      className={`w-5 h-5 transition-colors ${
                        favorites.includes(car.id)
                          ? "text-red-500 fill-red-500"
                          : "text-slate-600"
                      }`}
                    />
                  </button>

                  {/* Location */}
                  <div className="absolute bottom-4 left-4">
                    <Badge
                      variant="secondary"
                      className="flex items-center gap-1.5 bg-white/90 backdrop-blur-sm"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      {car.availability?.location || "Multiple Locations"}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Details Section */}
              <div className="lg:col-span-2 p-6 lg:p-8 flex flex-col justify-between">
                <div>
                  {/* Brand and Rating */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold tracking-widest text-amber-600 uppercase">
                        {car.brand}
                      </span>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                        <span className="font-bold text-slate-900">
                          {car.rating || 4.5}
                        </span>
                        <span className="text-sm text-slate-500">
                          ({car.reviews || 50}+ reviews)
                        </span>
                      </div>
                    </div>

                    {/* Featured Badge */}
                    {car.isFeatured && (
                      <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0">
                        <Sparkles className="w-3 h-3 mr-1" />
                        Featured
                      </Badge>
                    )}
                  </div>

                  {/* Car Name */}
                  <h3 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-3">
                    {car.name}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 mb-6 line-clamp-2">
                    {car.description}
                  </p>

                  {/* Specifications Grid */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                    <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg">
                      <Users className="w-4 h-4 text-slate-600" />
                      <div>
                        <p className="text-xs text-slate-500">Seats</p>
                        <p className="font-semibold text-slate-900">
                          {car.seats}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg">
                      <Fuel className="w-4 h-4 text-slate-600" />
                      <div>
                        <p className="text-xs text-slate-500">Fuel</p>
                        <p className="font-semibold text-slate-900 capitalize">
                          {car.fuelType === "electric" ? "Electric" : "Premium"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg">
                      <Zap className="w-4 h-4 text-slate-600" />
                      <div>
                        <p className="text-xs text-slate-500">Transmission</p>
                        <p className="font-semibold text-slate-900">
                          {car.transmission}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg">
                      <Gauge className="w-4 h-4 text-slate-600" />
                      <div>
                        <p className="text-xs text-slate-500">Bookings</p>
                        <p className="font-semibold text-slate-900">
                          {car.bookingsCount || 0}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {car.features?.slice(0, 3).map((feature, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                    {car.features && car.features.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{car.features.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Pricing and CTA Section */}
              <div className="border-t lg:border-t-0 lg:border-l border-slate-200 p-6 lg:p-8 flex flex-col justify-between bg-gradient-to-b from-white to-slate-50">
                <div>
                  {/* Pricing */}
                  <div className="mb-6">
                    <p className="text-sm text-slate-500 uppercase tracking-wider font-medium mb-2">
                      Daily Rate
                    </p>
                    <div className="flex items-baseline gap-2">
                      {car.discountedPrice ? (
                        <>
                          <span className="text-4xl lg:text-5xl font-bold text-amber-600">
                            ${car.discountedPrice}
                          </span>
                          <span className="text-xl text-slate-400 line-through">
                            ${car.pricePerDay}
                          </span>
                          <Badge className="bg-green-100 text-green-800 border-green-200 ml-2">
                            Save ${car.pricePerDay - car.discountedPrice}/day
                          </Badge>
                        </>
                      ) : (
                        <span className="text-4xl lg:text-5xl font-bold text-amber-600">
                          ${car.pricePerDay}
                        </span>
                      )}
                      <span className="text-slate-500 text-lg">/day</span>
                    </div>
                  </div>

                  {/* Included Services */}
                  <div className="space-y-3 mb-6">
                    <p className="text-sm font-medium text-slate-700">
                      Includes:
                    </p>
                    <div className="space-y-2">
                      {car.included?.slice(0, 3).map((item, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 text-sm text-slate-600"
                        >
                          <Shield className="w-4 h-4 text-green-500" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="space-y-3">
                  <Link to={`${ROUTES.CARS}/${car.id}`}>
                    <Button className="w-full bg-gradient-to-r from-slate-900 to-slate-800 hover:from-slate-800 hover:to-slate-700 h-14 text-lg font-semibold group">
                      View Full Details
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>

                  <Link to={`${ROUTES.BOOKING}/${car.id}`}>
                    <Button className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 h-14 text-lg font-semibold shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40">
                      <Calendar className="w-5 h-5 mr-2" />
                      Book Now
                    </Button>
                  </Link>

                  <p className="text-xs text-slate-500 text-center pt-2">
                    Free cancellation • 24/7 support • Instant booking
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

// Grid View Component
export const CarGridView = ({ cars: propCars, isLoading }: CarGalleryProps) => {
  const cars = propCars.length > 0 ? propCars : REAL_LUXURY_CARS;

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="card-luxury h-80 bg-gradient-to-r from-slate-200 to-slate-300 animate-pulse rounded-xl"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cars.map((car, index) => (
        <motion.div
          key={car.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05 }}
          whileHover={{ y: -8 }}
        >
          <Link to={`${ROUTES.CARS}/${car.id}`}>
            <div className="card-luxury overflow-hidden h-full group hover:shadow-2xl transition-all duration-300">
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={car.image}
                  alt={`${car.brand} ${car.name}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <Badge className="bg-white/90 backdrop-blur-sm text-slate-900 font-medium">
                    {car.brand}
                  </Badge>
                </div>
                <div className="absolute top-3 right-3">
                  <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white">
                    <Star className="w-3 h-3 mr-1" />
                    {car.rating}
                  </Badge>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-amber-600 transition-colors">
                  {car.name}
                </h3>
                <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                  {car.description}
                </p>

                {/* Quick Specs */}
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{car.seats}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Fuel className="w-4 h-4" />
                    <span className="capitalize">
                      {car.fuelType === "electric" ? "Electric" : "Petrol"}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Zap className="w-4 h-4" />
                    <span>{car.transmission.split(" ")[0]}</span>
                  </div>
                </div>

                {/* Price */}
                <div className="border-t border-slate-200 pt-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">From</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-amber-600">
                        ${car.discountedPrice || car.pricePerDay}
                      </span>
                      {car.discountedPrice && (
                        <span className="text-sm text-slate-400 line-through">
                          ${car.pricePerDay}
                        </span>
                      )}
                      <span className="text-slate-500">/day</span>
                    </div>
                  </div>
                  <Button size="sm" className="bg-slate-900 hover:bg-slate-800">
                    Book Now
                  </Button>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
};

// Main component that renders based on view mode
export default function EnhancedCarGallery(props: CarGalleryProps) {
  return props.viewMode === "grid" ? (
    <CarGridView {...props} />
  ) : (
    <CarGallery {...props} />
  );
}
