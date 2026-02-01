import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  Search,
  MapPin,
  Calendar,
  Phone,
  Mail,
  Star,
  Shield,
  Zap,
  Clock,
  Award,
  Sparkles,
  Play,
  Pause,
  ArrowRight,
  ChevronLeft,
  ChevronRight as RightIcon,
  Heart,
  Share2,
  Filter,
  TrendingUp,
  Users,
  CheckCircle,
  Car as CarIcon,
  Navigation,
  PhoneCall,
  MessageSquare,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Linkedin,
  Globe,
  Menu,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Car } from "@/types/car";
import { carsService } from "@/services/carsService";
import { LocationMap } from "@/components/home/LocationMap";

// Mock premium cars data with high-quality images
const premiumCars = [
  {
    id: "bugatti-chiron",
    brand: "Bugatti",
    model: "Chiron",
    name: "Bugatti Chiron Super Sport",
    year: 2023,
    price: 5000,
    dailyPrice: 5000,
    category: "hypercar",
    fuel: "gasoline",
    transmission: "Automatic",
    seats: 2,
    rating: 5.0,
    description:
      "Hypercar légendaire avec 1500 chevaux. Vitesse maximale 490km/h.",
    features: [
      "Quad Turbo W16",
      "Carbon Fiber",
      "Top Speed 490km/h",
      "0-100km/h: 2.4s",
    ],
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&h=800&fit=crop&q=80",
    location: "Casablanca",
    color: "Noir Profond",
    horsepower: 1500,
    acceleration: 2.4,
    topSpeed: 490,
    availability: true,
    bookings: 8,
    featured: true,
  },
  {
    id: "ferrari-sf90",
    brand: "Ferrari",
    model: "SF90 Stradale",
    name: "Ferrari SF90 Stradale",
    year: 2024,
    price: 3500,
    dailyPrice: 3500,
    category: "supercar",
    fuel: "hybrid",
    transmission: "Automatic",
    seats: 2,
    rating: 4.9,
    description: "Supercar hybride plug-in V8 biturbo avec 1000 chevaux.",
    features: ["Hybrid V8", "4WD", "0-100km/h: 2.5s", "E-Drive"],
    image:
      "https://images.unsplash.chttps://turbochiron.com/2025/05/bugatti-chiron-super-sport-pinnacle-of_23.htmlom/photo-1570829460005-c840387bb1ca?w=1200&h=800&fit=crop&q=80",
    location: "Marrakech",
    color: "Rouge Corsa",
    horsepower: 1000,
    acceleration: 2.5,
    topSpeed: 340,
    availability: true,
    bookings: 12,
    featured: true,
  },
  {
    id: "lamborghini-urus",
    brand: "Lamborghini",
    model: "Urus Performante",
    name: "Lamborghini Urus Performante",
    year: 2024,
    price: 2500,
    dailyPrice: 2500,
    category: "suv",
    fuel: "gasoline",
    transmission: "Automatic",
    seats: 5,
    rating: 4.8,
    description: "SUV le plus rapide au monde avec des performances extrêmes.",
    features: ["V8 Twin-Turbo", "666 CV", "0-100km/h: 3.3s", "All Terrain"],
    image:
      "https://images.unsplash.com/photo-https://turbochiron.com/2025/05/bugatti-chiron-super-sport-pinnacle-of_23.html-e323be2ae537?w=1200&h=800&fit=crop&q=80",
    location: "Rabat",
    color: "Verde Mantis",
    horsepower: 666,
    acceleration: 3.3,
    topSpeed: 306,
    availability: true,
    bookings: 15,
    featured: true,
  },
  {
    id: "rolls-royce-ghost",
    brand: "Rolls-Royce",
    model: "Ghost",
    name: "Rolls-Royce Ghost Extended",
    year: 2024,
    price: 4500,
    dailyPrice: 4500,
    category: "luxury",
    fuel: "gasoline",
    transmission: "Automatic",
    seats: 5,
    rating: 4.9,
    description:
      "L'ultime expression du luxe automobile silencieux et puissant.",
    features: [
      "V12 Twin-Turbo",
      "Starlight Headliner",
      "Air Suspension",
      "Bespoke Audio",
    ],
    image:
      "https://images.unsplash.com/photo-https://turbochiron.com/2025/05/bugatti-chiron-super-sport-pinnacle-of_23.html-194d092e3b8f?w=1200&h=800&fit=crop&q=80",
    location: "Casablanca",
    color: "Diamond Black",
    horsepower: 563,
    acceleration: 4.8,
    topSpeed: 250,
    availability: true,
    bookings: 6,
    featured: true,
  },
  {
    id: "mercedes-g63",
    brand: "Mercedes-Benz",
    model: "G 63 AMG",
    name: "Mercedes-AMG G 63",
    year: 2024,
    price: 1800,
    dailyPrice: 1800,
    category: "suv",
    fuel: "gasoline",
    transmission: "Automatic",
    seats: 5,
    rating: 4.7,
    description:
      "L'icône du SUV de luxe avec des performances AMG exceptionnelles.",
    features: [
      "V8 Biturbo",
      "AMG Performance",
      "Off-Road Package",
      "Burmester Sound",
    ],
    image:
      "https://images.unsplash.com/photo-https://turbochiron.com/2025/05/bugatti-chiron-super-sport-pinnacle-of_23.html-bcc63803a83d?w=1200&h=800&fit=crop&q=80",
    location: "Fès",
    color: "Magno White",
    horsepower: 585,
    acceleration: 4.5,
    topSpeed: 220,
    availability: true,
    bookings: 22,
    featured: true,
  },
  {
    id: "porsche-911",
    brand: "Porsche",
    model: "911 Turbo S",
    name: "Porsche 911 Turbo S",
    year: 2024,
    price: 2000,
    dailyPrice: 2000,
    category: "sport",
    fuel: "gasoline",
    transmission: "PDK",
    seats: 4,
    rating: 4.9,
    description:
      "911 la plus performante de tous les temps avec une accélération explosive.",
    features: ["Turbo Flat-6", "AWD", "0-100km/h: 2.7s", "Ceramic Brakes"],
    image:
      "https://images.unsplash.com/photo-https://turbochiron.com/2025/05/bugatti-chiron-super-sport-pinnacle-of_23.html-8ac41f1ce891?w=1200&h=800&fit=crop&q=80",
    location: "Marrakech",
    color: "GT Silver",
    horsepower: 650,
    acceleration: 2.7,
    topSpeed: 330,
    availability: true,
    bookings: 18,
    featured: true,
  },
];

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const scaleIn = {
  initial: { scale: 0.9, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { duration: 0.5 },
};

const slideIn = {
  initial: { x: -100, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  transition: { duration: 0.6 },
};

const rotateIn = {
  initial: { rotate: -10, opacity: 0 },
  animate: { rotate: 0, opacity: 1 },
  transition: { duration: 0.5 },
};

const pulseAnimation = {
  initial: { scale: 1 },
  animate: {
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const floatAnimation = {
  animate: {
    y: [0, -20, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export function Header() {
  const [featuredCars, setFeaturedCars] = useState<Car[]>(premiumCars);
  const [loading, setLoading] = useState(false);
  const [pickupLocation, setPickupLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [activeCarIndex, setActiveCarIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [stats, setStats] = useState({
    totalCars: 156,
    happyClients: 25400,
    locations: 12,
    rating: 4.9,
  });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadFeaturedCars();

    // Auto-rotate featured cars
    const interval = setInterval(() => {
      if (autoPlay) {
        setActiveCarIndex(
          (prev) => (prev + 1) % Math.min(3, featuredCars.length),
        );
      }
    }, 5000);

    // Mouse parallax effect
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setMousePosition({ x, y });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      clearInterval(interval);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [autoPlay, featuredCars.length]);

  const loadFeaturedCars = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setLoading(false);
    } catch (error) {
      console.error("Error loading cars:", error);
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Enhanced search with animation
    const searchBtn = e.currentTarget.querySelector('button[type="submit"]');
    if (searchBtn) {
      searchBtn.classList.add("animate-pulse");
      setTimeout(() => {
        searchBtn.classList.remove("animate-pulse");
        const params = new URLSearchParams();
        if (pickupLocation) params.append("location", pickupLocation);
        if (pickupDate) params.append("pickupDate", pickupDate);
        if (returnDate) params.append("returnDate", returnDate);
        window.location.href = `/cars?${params.toString()}`;
      }, 500);
    }
  };

  const nextCar = () => {
    setActiveCarIndex((prev) => (prev + 1) % Math.min(3, featuredCars.length));
  };

  const prevCar = () => {
    setActiveCarIndex((prev) =>
      prev === 0 ? Math.min(2, featuredCars.length - 1) : prev - 1,
    );
  };

  const handleBookNow = (carId: string) => {
    // Animation before navigation
    const button = document.querySelector(`[data-car-id="${carId}"]`);
    if (button) {
      button.classList.add("scale-95");
      setTimeout(() => {
        window.location.href = `/car-details/${carId}`;
      }, 300);
    }
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-amber-50/30"></div>
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-amber-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: i * 0.1,
            }}
          />
        ))}
      </div>

      {/* Hero Section - Enhanced */}
      <section
        ref={heroRef}
        className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900/20 flex items-center justify-center overflow-hidden"
        style={{
          backgroundPosition: `${mousePosition.x}% ${mousePosition.y}%`,
        }}
      >
        {/* Animated Background Elements */}
        <motion.div
          className="absolute top-20 left-10 w-96 h-96 bg-amber-600/10 rounded-full mix-blend-overlay filter blur-3xl"
          animate={floatAnimation}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600/10 rounded-full mix-blend-overlay filter blur-3xl"
          animate={{
            ...floatAnimation.animate,
            transition: { ...floatAnimation.animate.transition, delay: 1 },
          }}
        />

        {/* Geometric Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          ></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content with Enhanced Animations */}
            <motion.div
              initial="initial"
              animate="animate"
              variants={staggerContainer}
              className="text-white space-y-8"
            >
              <motion.div variants={fadeInUp}>
                <motion.div
                  className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6"
                  variants={rotateIn}
                >
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <span className="text-sm font-semibold text-amber-400">
                    🇲🇦 LUXURY DRIVE MAROC
                  </span>
                </motion.div>

                <motion.h1
                  className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight tracking-tight"
                  variants={fadeInUp}
                >
                  <span className="block">L'ART DE LA</span>
                  <motion.span
                    className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-600"
                    variants={scaleIn}
                  >
                    CONDUITE D'EXCEPTION
                  </motion.span>
                </motion.h1>

                <motion.p
                  className="text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl"
                  variants={fadeInUp}
                >
                  Vivez l'expérience ultime de la location de voitures de luxe
                  au Maroc. Des supercars aux limousines, chaque véhicule est
                  une œuvre d'art sur roues.
                </motion.p>
              </motion.div>

              {/* Interactive Stats */}
              <motion.div
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
                variants={staggerContainer}
              >
                {[
                  { label: "Véhicules Premium", value: "150+", icon: CarIcon },
                  { label: "Clients Satisfaits", value: "25K+", icon: Users },
                  { label: "Villes Couvertes", value: "12", icon: MapPin },
                  { label: "Note Moyenne", value: "4.9/5", icon: Star },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-amber-500/50 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-amber-500/20 rounded-lg">
                        <stat.icon className="w-5 h-5 text-amber-400" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-white">
                          {stat.value}
                        </p>
                        <p className="text-sm text-slate-400">{stat.label}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* CTA Buttons with Hover Effects */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                variants={fadeInUp}
              >
                <Link to="/cars">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-black bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 rounded-xl hover:shadow-2xl hover:shadow-amber-500/50 transition-all duration-300 overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center">
                      Explorer la Collection
                      <ChevronRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </motion.button>
                </Link>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowVideoModal(true)}
                  className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold border-2 border-white text-white rounded-xl hover:bg-white/10 transition-all duration-300 backdrop-blur-sm overflow-hidden"
                >
                  <span className="relative z-10 flex items-center">
                    <Play className="mr-2 h-5 w-5" />
                    Découvrir LuxeDrive
                  </span>
                  <div className="absolute inset-0 bg-white/5 group-hover:bg-white/10 transition-colors duration-300"></div>
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Right - Interactive Car Showcase */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {/* Carousel Navigation */}
              <div className="flex justify-center gap-4 mb-6">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={prevCar}
                  className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
                >
                  <ChevronLeft className="w-6 h-6 text-white" />
                </motion.button>

                <div className="flex items-center gap-2">
                  {[0, 1, 2].map((index) => (
                    <button
                      key={index}
                      onClick={() => setActiveCarIndex(index)}
                      className={`w-3 h-3 rounded-full transition-all ${
                        index === activeCarIndex
                          ? "bg-amber-400 w-8"
                          : "bg-white/30 hover:bg-white/50"
                      }`}
                    />
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={nextCar}
                  className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
                >
                  <ChevronRight className="w-6 h-6 text-white" />
                </motion.button>
              </div>

              {/* Featured Car Display */}
              <AnimatePresence mode="wait">
                {featuredCars.slice(0, 3).map(
                  (car, index) =>
                    index === activeCarIndex && (
                      <motion.div
                        key={car.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.5 }}
                        className="relative"
                      >
                        {/* Car Card with 3D Effect */}
                        <div className="relative group">
                          {/* Background Glow */}
                          <div className="absolute -inset-4 bg-gradient-to-r from-amber-500/20 to-blue-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                          {/* Main Card */}
                          <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl overflow-hidden border border-slate-700/50 group-hover:border-amber-500/50 transition-all duration-500">
                            {/* Car Image with Parallax */}
                            <div className="relative h-80 overflow-hidden">
                              <motion.img
                                src={car.image}
                                alt={car.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                style={{
                                  transform: `translateX(${(mousePosition.x - 50) * 0.1}px) translateY(${(mousePosition.y - 50) * 0.1}px)`,
                                }}
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

                              {/* Badges */}
                              <div className="absolute top-4 left-4 flex flex-col gap-2">
                                <span className="px-3 py-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full text-xs font-bold text-white">
                                  ⚡ ULTRA PREMIUM
                                </span>
                                <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full text-xs font-bold text-white">
                                  DISPONIBLE
                                </span>
                              </div>

                              {/* Favorite Button */}
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-sm rounded-full hover:bg-black/70 transition-colors"
                              >
                                <Heart className="w-5 h-5 text-white hover:text-red-500 transition-colors" />
                              </motion.button>
                            </div>

                            {/* Car Info */}
                            <div className="p-6">
                              <div className="flex justify-between items-start mb-3">
                                <div>
                                  <h3 className="text-2xl font-bold text-white mb-1">
                                    {car.name}
                                  </h3>
                                  <p className="text-slate-400 text-sm">
                                    {car.brand} {car.model} • {car.year}
                                  </p>
                                </div>
                                <div className="text-right">
                                  <div className="text-3xl font-bold text-amber-400">
                                    DH{car.price.toLocaleString()}
                                    <span className="text-sm text-slate-400">
                                      /jour
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1 text-amber-400">
                                    <Star className="w-4 h-4 fill-amber-400" />
                                    <span className="text-sm">
                                      {car.rating}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Quick Specs */}
                              <div className="grid grid-cols-3 gap-3 mb-4">
                                <div className="bg-slate-800/50 rounded-lg p-3 text-center">
                                  <div className="text-xs text-slate-400 mb-1">
                                    Puissance
                                  </div>
                                  <div className="text-lg font-bold text-white">
                                    {car.horsepower} ch
                                  </div>
                                </div>
                                <div className="bg-slate-800/50 rounded-lg p-3 text-center">
                                  <div className="text-xs text-slate-400 mb-1">
                                    0-100km/h
                                  </div>
                                  <div className="text-lg font-bold text-white">
                                    {car.acceleration}s
                                  </div>
                                </div>
                                <div className="bg-slate-800/50 rounded-lg p-3 text-center">
                                  <div className="text-xs text-slate-400 mb-1">
                                    Vitesse Max
                                  </div>
                                  <div className="text-lg font-bold text-white">
                                    {car.topSpeed}km/h
                                  </div>
                                </div>
                              </div>

                              {/* Action Buttons */}
                              <div className="flex gap-3">
                                <motion.button
                                  data-car-id={car.id}
                                  onClick={() => handleBookNow(car.id)}
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold py-3 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/25"
                                >
                                  Réserver Maintenant
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  className="p-3 border border-slate-600 hover:border-slate-400 rounded-lg hover:bg-white/5 transition-colors"
                                >
                                  <Share2 className="w-5 h-5 text-slate-400" />
                                </motion.button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ),
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="flex flex-col items-center">
            <span className="text-sm text-slate-400 mb-2">Découvrir</span>
            <div className="w-6 h-10 border-2 border-slate-400/50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-slate-400/50 rounded-full mt-2"></div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Smart Search Section */}
      <section className="relative bg-white/80 backdrop-blur-sm py-8 sticky top-20 z-40 shadow-lg border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <form
              onSubmit={handleSearch}
              className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
            >
              {[
                {
                  label: "Lieu de Prélèvement",
                  icon: MapPin,
                  value: pickupLocation,
                  onChange: setPickupLocation,
                  type: "text",
                  placeholder: "Casablanca, Marrakech...",
                },
                {
                  label: "Date de Prise",
                  icon: Calendar,
                  value: pickupDate,
                  onChange: setPickupDate,
                  type: "date",
                },
                {
                  label: "Date de Retour",
                  icon: Calendar,
                  value: returnDate,
                  onChange: setReturnDate,
                  type: "date",
                },
              ].map((field, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="relative"
                >
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    {field.label}
                  </label>
                  <div className="relative">
                    <field.icon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input
                      type={field.type}
                      value={field.value}
                      onChange={(e) => field.onChange(e.target.value)}
                      placeholder={field.placeholder}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl hover:border-amber-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all duration-300"
                    />
                  </div>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: 1.02 }}
              >
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-black font-bold py-3 px-6 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/25 flex items-center justify-center"
                >
                  <Search className="h-5 w-5 mr-2" />
                  Rechercher la Perfection
                </button>
              </motion.div>
            </form>

            {/* Quick Location Pills */}
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-sm text-slate-600 mr-2">Populaire:</span>
              {["Casablanca", "Marrakech", "Rabat", "Fès", "Agadir"].map(
                (city) => (
                  <button
                    key={city}
                    onClick={() => setPickupLocation(city)}
                    className="text-sm px-3 py-1 bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-amber-700 rounded-full transition-colors"
                  >
                    {city}
                  </button>
                ),
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Premium Collection Section */}
      <section className="py-20 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-400/20 via-transparent to-blue-400/20"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-2 rounded-full mb-4">
              <Sparkles className="w-5 h-5" />
              <span className="text-sm font-semibold">
                COLLECTION EXCLUSIVE
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Notre Sélection <span className="text-amber-500">Premium</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Des véhicules d'exception sélectionnés pour offrir une expérience
              de conduite inégalée
            </p>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="animate-pulse bg-white rounded-2xl h-[500px]"
                />
              ))}
            </div>
          ) : (
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {featuredCars.map((car, index) => (
                <motion.div
                  key={car.id}
                  variants={fadeInUp}
                  whileHover={{ y: -10 }}
                  className="group"
                >
                  <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-200 hover:border-amber-300 h-full">
                    {/* Car Image with Overlay */}
                    <div className="relative h-56 overflow-hidden">
                      <motion.img
                        src={car.image}
                        alt={car.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        whileHover={{ scale: 1.1 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                      {/* Top Badges */}
                      <div className="absolute top-4 left-4 right-4 flex justify-between">
                        <div className="flex gap-2">
                          <span className="px-3 py-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full text-xs font-bold text-white">
                            {car.category.toUpperCase()}
                          </span>
                          {car.featured && (
                            <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full text-xs font-bold text-white">
                              VEDETTE
                            </span>
                          )}
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-2 bg-black/40 backdrop-blur-sm rounded-full hover:bg-black/60 transition-colors"
                        >
                          <Heart className="w-4 h-4 text-white" />
                        </motion.button>
                      </div>

                      {/* Bottom Info */}
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <h3 className="text-xl font-bold text-white mb-1">
                          {car.name}
                        </h3>
                        <p className="text-slate-300 text-sm">
                          {car.brand} {car.model} • {car.year}
                        </p>
                      </div>
                    </div>

                    {/* Car Details */}
                    <div className="p-6">
                      {/* Quick Stats */}
                      <div className="grid grid-cols-3 gap-3 mb-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-slate-900">
                            {car.horsepower}
                          </div>
                          <div className="text-xs text-slate-500">CH</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-slate-900">
                            {car.acceleration}
                          </div>
                          <div className="text-xs text-slate-500">0-100</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-slate-900">
                            {car.seats}
                          </div>
                          <div className="text-xs text-slate-500">SIÈGES</div>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                        {car.description}
                      </p>

                      {/* Features */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {car.features.slice(0, 3).map((feature, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-slate-100 text-slate-700 text-xs rounded-lg"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>

                      {/* Price & Action */}
                      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                        <div>
                          <div className="text-2xl font-bold text-slate-900">
                            DH{car.price.toLocaleString()}
                            <span className="text-sm text-slate-500">
                              /jour
                            </span>
                          </div>
                          <div className="flex items-center gap-1 text-sm text-slate-500">
                            <MapPin className="w-3 h-3" />
                            {car.location}
                          </div>
                        </div>
                        <motion.button
                          data-car-id={car.id}
                          onClick={() => handleBookNow(car.id)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold px-6 py-2 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/25"
                        >
                          Découvrir
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/cars">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-slate-900 to-slate-800 hover:from-slate-800 hover:to-slate-900 text-white font-bold rounded-xl transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10">Voir Toute la Collection</span>
                <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us - Enhanced */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50/50 to-blue-50/50"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              L'Excellence <span className="text-amber-500">LuxeDrive</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Plus qu'une location, une expérience de luxe sur mesure
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              {
                icon: Shield,
                title: "Assurance Premium",
                desc: "Couverture complète tous risques avec franchise minimale",
                color: "from-emerald-500 to-green-500",
                features: [
                  "Tous risques",
                  "Assistance 24h/24",
                  "Franchise 0DH",
                ],
              },
              {
                icon: Zap,
                title: "Service Rapide",
                desc: "Prise en charge et restitution express en 15 minutes",
                color: "from-blue-500 to-cyan-500",
                features: ["15 minutes", "Service VIP", "Conciergerie"],
              },
              {
                icon: Award,
                title: "Expertise Premium",
                desc: "Conseils personnalisés par nos experts automobiles",
                color: "from-purple-500 to-pink-500",
                features: [
                  "Experts diplômés",
                  "Personnalisation",
                  "Conseil sur mesure",
                ],
              },
              {
                icon: Sparkles,
                title: "Expérience Unique",
                desc: "Chaque détail pensé pour votre confort et plaisir",
                color: "from-amber-500 to-orange-500",
                features: [
                  "Service champagne",
                  "Livraison partout",
                  "Options VIP",
                ],
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative"
              >
                <div className="relative bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-slate-200 h-full">
                  {/* Icon Background */}
                  <div
                    className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${item.color} opacity-5 rounded-full -translate-y-1/2 translate-x-1/2`}
                  ></div>

                  {/* Icon */}
                  <div
                    className={`relative inline-flex p-4 bg-gradient-to-br ${item.color} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <item.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 mb-4">{item.desc}</p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {item.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-sm text-slate-700"
                      >
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-amber-300 transition-all duration-300 pointer-events-none"></div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="py-20 bg-slate-50 relative overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Nos <span className="text-amber-500">Agences</span> au Maroc
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Retrouvez-nous dans les principales villes marocaines
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <LocationMap />

              {/* Map Legend */}
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                    <span className="text-sm font-medium">
                      Agence Principale
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm font-medium">
                      Agence Partenaire
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium">
                      Livraison Disponible
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Location Details */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {[
                {
                  city: "Casablanca",
                  type: "principal",
                  address: "Boulevard de la Corniche, Anfa Place",
                  phone: "+212 5 22 12 34 56",
                  hours: "24/7 Service Premium",
                  services: [
                    "Showroom",
                    "Service VIP",
                    "Conciergerie",
                    "Stock 50+",
                  ],
                },
                {
                  city: "Marrakech",
                  type: "principal",
                  address: "Avenue Mohammed VI, Guéliz",
                  phone: "+212 5 24 31 23 45",
                  hours: "7h - 23h (Étendu)",
                  services: ["Showroom", "Service VIP", "Options Désert"],
                },
                {
                  city: "Rabat",
                  type: "partenaire",
                  address: "Avenue de la Victoire, Hassan",
                  phone: "+212 5 37 45 67 89",
                  hours: "8h - 20h",
                  services: ["Service Standard", "Livraison Express"],
                },
              ].map((location, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 10 }}
                  className="bg-white rounded-xl shadow-lg p-6 border border-slate-200 hover:border-amber-300 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-slate-900">
                          {location.city}
                        </h3>
                        <span
                          className={`px-2 py-1 text-xs font-bold rounded-full ${
                            location.type === "principal"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {location.type === "principal"
                            ? "⭐ Principal"
                            : "🤝 Partenaire"}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600 text-sm mb-1">
                        <MapPin className="w-4 h-4" />
                        {location.address}
                      </div>
                      <div className="flex items-center gap-2 text-slate-600 text-sm">
                        <Phone className="w-4 h-4" />
                        {location.phone}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-slate-700">
                        {location.hours}
                      </div>
                    </div>
                  </div>

                  {/* Services */}
                  <div className="flex flex-wrap gap-2">
                    {location.services.map((service, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-slate-100 text-slate-700 text-xs rounded-lg"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      <AnimatePresence>
        {showVideoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowVideoModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white rounded-2xl max-w-4xl w-full overflow-hidden"
            >
              <div className="absolute top-4 right-4 z-10">
                <button
                  onClick={() => setShowVideoModal(false)}
                  className="p-2 bg-black/50 backdrop-blur-sm rounded-full hover:bg-black/70 transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>

              <div className="aspect-video bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
                <div className="text-center text-white">
                  <Play className="w-20 h-20 mx-auto mb-4 opacity-50" />
                  <p className="text-xl font-semibold">
                    Présentation LuxeDrive
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col gap-3">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-4 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full shadow-lg hover:shadow-xl"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ChevronRight className="w-6 h-6 text-white rotate-270" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full shadow-lg hover:shadow-xl"
          onClick={() => (window.location.href = "tel:+212522123456")}
        >
          <Phone className="w-6 h-6 text-white" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-4 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full shadow-lg hover:shadow-xl"
          onClick={() => window.open("https://wa.me/212522123456", "_blank")}
        >
          <MessageSquare className="w-6 h-6 text-white" />
        </motion.button>
      </div>
    </div>
  );
}
