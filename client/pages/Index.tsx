import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  Search,
  MapPin,
  Calendar,
  Phone,
  Mail,
  X,
  Star,
  Shield,
  Zap,
  Clock,
  Award,
  Sparkles,
  TrendingUp,
  Users,
  Heart,
  Car as CarIcon,
  Navigation,
  CheckCircle,
  Globe,
  Flame,
  Trophy,
  Rocket,
  Eye,
} from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LocationMap } from "@/components/home/LocationMap";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

// Mock premium cars data
const premiumCars = [
  {
    id: "bugatti-chiron",
    brand: "Bugatti",
    model: "Chiron Super Sport",
    name: "Bugatti Chiron Super Sport",
    year: 2023,
    price: 5000,
    pricePerDay: 5000,
    category: "hypercar",
    fuel: "gasoline",
    transmission: "Automatic",
    seats: 2,
    rating: 5.0,
    description:
      "Hypercar légendaire avec 1500 chevaux. Vitesse maximale 490km/h.",
    image:
      "https://imgs.search.brave.com/fm39P5J52mfBicOOA13-3JeWoPjVWm1y_rly1k2i6HM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c3VwZXJjYXJzLm5l/dC9ibG9nL3dwLWNv/bnRlbnQvdXBsb2Fk/cy8yMDIwLzA3LzIw/MjEtQnVnYXR0aS1D/aGlyb24tU3VwZXIt/U3BvcnQtMzAwLTAw/NC0xMDgwLmpwZw",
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
    pricePerDay: 3500,
    category: "supercar",
    fuel: "hybrid",
    transmission: "Automatic",
    seats: 2,
    rating: 4.9,
    description: "Supercar hybride plug-in V8 biturbo avec 1000 chevaux.",
    image:
      "https://imgs.search.brave.com/3i47lAYDbIODR-l1HG4z-_9XqeAbPMyCRV8WoozsbDc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9oaXBz/LmhlYXJzdGFwcHMu/Y29tL210Zy1wcm9k/LzY1YTRjMzMxYTgx/ZjFlMDAwODM2OTlh/MS8wMjQtMjAyNC1m/ZXJyYXJpLXNmOTAt/eHgtc3RyYWRhbGUt/ZnJvbnQtdGhyZWUt/cXVhcnRlci12aWV3/LmpwZz93PTc2OCZ3/aWR0aD03NjgmcT03/NSZmb3JtYXQ9d2Vi/cA",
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
    id: "rolls-royce-ghost",
    brand: "Rolls-Royce",
    model: "Ghost Extended",
    name: "Rolls-Royce Ghost Extended",
    year: 2024,
    price: 4500,
    pricePerDay: 4500,
    category: "luxury",
    fuel: "gasoline",
    transmission: "Automatic",
    seats: 5,
    rating: 4.9,
    description:
      "L'ultime expression du luxe automobile silencieux et puissant.",
    image:
      "https://imgs.search.brave.com/KHqIo83jMIRnD986xGyS6lttWOT_G56w4tTZl-nGd-0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9oaXBz/LmhlYXJzdGFwcHMu/Y29tL2htZy1wcm9k/L2ltYWdlcy8yMDI1/LXJvbGxzLXJveWNl/LWN1bGxpbmFuLXNl/cmllcy0yLXByLTEw/My02OGQ0NDllNjE5/ZmRlLmpwZz9jcm9w/PTAuODI5eHc6MC43/MDB4aDswLjE2MHh3/LDAuMTQ5eGgmcmVz/aXplPTcwMDoq",
    location: "Rabat",
    color: "Diamond Black",
    horsepower: 563,
    acceleration: 4.8,
    topSpeed: 250,
    availability: true,
    bookings: 6,
    featured: true,
  },
];

// Particle background component
const ParticleBackground = () => {
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute bg-amber-400/30 rounded-full blur-sm"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export default function HomePage() {
  const [featuredCars, setFeaturedCars] = useState(premiumCars);
  const [loading, setLoading] = useState(false);
  const [pickupLocation, setPickupLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 300], [1, 0.8]);

  useEffect(() => {
    // Simulate loading
    setLoading(true);
    const timer = setTimeout(() => {
      setFeaturedCars(premiumCars);
      setLoading(false);
    }, 1000);

    // Auto slide for testimonials
    const slideInterval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 3);
    }, 4000);

    // Mouse tracking for parallax
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      clearTimeout(timer);
      clearInterval(slideInterval);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (pickupLocation) params.append("location", pickupLocation);
    if (pickupDate) params.append("pickupDate", pickupDate);
    if (returnDate) params.append("returnDate", returnDate);
    window.location.href = `/cars?${params.toString()}`;
  };

  const handleBookNow = (carId) => {
    window.location.href = `/car-details/${carId}`;
  };

  return (
    <div className="min-h-screen bg-black overflow-hidden">
      <Navbar />

      {/* Hero Section - Ultra Premium */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Layered Animated Backgrounds */}
        <div className="absolute inset-0">
          {/* Base gradient with animation */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-purple-900 via-black to-amber-900"
            animate={{
              background: [
                "linear-gradient(to bottom right, #581c87, #000000, #78350f)",
                "linear-gradient(to bottom right, #78350f, #000000, #581c87)",
                "linear-gradient(to bottom right, #581c87, #000000, #78350f)",
              ],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />

          {/* Mesh gradient overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,146,60,0.1),transparent_50%)]" />

          {/* Particle system */}
          <ParticleBackground />

          {/* Animated light beams */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at ${50 + mousePosition.x}% ${50 + mousePosition.y}%, rgba(251,146,60,0.15) 0%, transparent 50%)`,
            }}
          />

          {/* Grid overlay with pulse */}
          <motion.div
            className="absolute inset-0 bg-[linear-gradient(rgba(251,146,60,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(251,146,60,0.03)_1px,transparent_1px)] bg-[size:100px_100px]"
            animate={{
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          {/* Floating orbs */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full mix-blend-screen filter blur-3xl"
              style={{
                width: 300 + i * 50,
                height: 300 + i * 50,
                background:
                  i % 2 === 0
                    ? "radial-gradient(circle, rgba(251,146,60,0.2), transparent)"
                    : "radial-gradient(circle, rgba(139,92,246,0.2), transparent)",
              }}
              animate={{
                x: [0, 100 * (i % 2 === 0 ? 1 : -1), 0],
                y: [0, 100 * (i % 2 === 0 ? -1 : 1), 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 15 + i * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.5,
              }}
            />
          ))}
        </div>

        <motion.div
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
          style={{ opacity: heroOpacity, scale: heroScale }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Content - Enhanced */}
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-white space-y-8"
            >
              <div>
                {/* Premium badge with glow */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-amber-500/20 backdrop-blur-xl rounded-full px-6 py-3 mb-8 border border-amber-500/30 relative overflow-hidden group"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                    animate={{ x: ["-200%", "200%"] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <Sparkles className="w-5 h-5 text-amber-400" />
                  </motion.div>
                  <span className="text-sm font-bold text-amber-400 tracking-wider relative z-10">
                    🇲🇦 LUXURY DRIVE MAROC • ÉDITION PRESTIGE
                  </span>
                </motion.div>

                {/* Main title with stunning effects */}
                <motion.h1
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-8 leading-[0.9]"
                >
                  <motion.span
                    className="block mb-4"
                    animate={{
                      textShadow: [
                        "0 0 20px rgba(251,146,60,0.5)",
                        "0 0 40px rgba(251,146,60,0.8)",
                        "0 0 20px rgba(251,146,60,0.5)",
                      ],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    L'ART DE LA
                  </motion.span>
                  <motion.span
                    className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-amber-600 relative"
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{ duration: 5, repeat: Infinity }}
                    style={{ backgroundSize: "200% 200%" }}
                  >
                    CONDUITE
                    <br />
                    D'EXCEPTION
                  </motion.span>
                </motion.h1>

                {/* Description with reveal effect */}
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  className="text-xl md:text-2xl text-slate-300 mb-10 leading-relaxed max-w-2xl font-light"
                >
                  Transcendez les limites du possible. Chaque véhicule est une
                  <motion.span
                    className="text-amber-400 font-semibold"
                    animate={{ opacity: [1, 0.7, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {" "}
                    symphonie mécanique
                  </motion.span>
                  , un chef-d'œuvre d'ingénierie au service de vos rêves.
                </motion.p>
              </div>

              {/* CTA Buttons - Enhanced */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="flex flex-col sm:flex-row gap-5"
              >
                <Link to="/cars">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative inline-flex items-center justify-center px-10 py-5 text-lg font-black text-black rounded-2xl overflow-hidden shadow-2xl"
                  >
                    {/* Animated gradient background */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-600"
                      animate={{
                        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                      style={{ backgroundSize: "200% 200%" }}
                    />

                    {/* Glow effect */}
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background:
                          "radial-gradient(circle at center, rgba(251,146,60,0.8), transparent 70%)",
                        filter: "blur(20px)",
                      }}
                    />

                    {/* Content */}
                    <span className="relative z-10 flex items-center gap-3">
                      <Rocket className="w-6 h-6" />
                      Explorer la Collection
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <ChevronRight className="w-6 h-6" />
                      </motion.div>
                    </span>

                    {/* Shine effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      initial={{ x: "-100%", skewX: -20 }}
                      whileHover={{ x: "200%" }}
                      transition={{ duration: 0.8 }}
                    />
                  </motion.button>
                </Link>

                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative px-10 py-5 text-lg font-black text-white rounded-2xl overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl border-2 border-white/30 rounded-2xl" />
                    <motion.div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-orange-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <span className="relative z-10 flex items-center gap-2">
                      <Mail className="w-5 h-5" />
                      Nous Contacter
                    </span>
                  </motion.button>
                </Link>
              </motion.div>

              {/* Stats - Ultra Premium */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="grid grid-cols-3 gap-6 pt-12 mt-12 border-t border-gradient-to-r from-transparent via-amber-500/30 to-transparent"
              >
                {[
                  {
                    value: "150+",
                    label: "Véhicules Premium",
                    icon: CarIcon,
                    color: "from-amber-400 to-orange-500",
                  },
                  {
                    value: "25K+",
                    label: "Clients Satisfaits",
                    icon: Users,
                    color: "from-purple-400 to-pink-500",
                  },
                  {
                    value: "24/7",
                    label: "Support Client",
                    icon: Clock,
                    color: "from-blue-400 to-cyan-500",
                  },
                ].map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.5, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{
                        delay: 1.2 + index * 0.1,
                        type: "spring",
                        stiffness: 200,
                      }}
                      whileHover={{ scale: 1.1, y: -5 }}
                      className="text-center relative group"
                    >
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-xl`}
                      />
                      <div className="relative">
                        <div className="flex items-center justify-center gap-2 mb-3">
                          <motion.div
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: index * 0.2,
                            }}
                          >
                            <Icon
                              className={`w-6 h-6 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                              style={{
                                filter: "drop-shadow(0 0 10px currentColor)",
                              }}
                            />
                          </motion.div>
                          <motion.p
                            className="text-4xl font-black text-white"
                            animate={{
                              textShadow: [
                                "0 0 10px rgba(251,146,60,0.5)",
                                "0 0 20px rgba(251,146,60,0.8)",
                                "0 0 10px rgba(251,146,60,0.5)",
                              ],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: index * 0.3,
                            }}
                          >
                            {stat.value}
                          </motion.p>
                        </div>
                        <p className="text-sm text-slate-400 font-medium tracking-wide">
                          {stat.label}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>

            {/* Right - 3D Card Stack with Advanced Effects */}
            <motion.div
              initial={{ opacity: 0, x: 100, rotateY: -30 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
              className="hidden lg:block relative"
              style={{ perspective: "2000px" }}
            >
              <div className="relative h-[700px]">
                {premiumCars.slice(0, 3).map((car, index) => (
                  <motion.div
                    key={car.id}
                    initial={{ opacity: 0, y: 50, rotateX: -20, z: -200 }}
                    animate={{
                      opacity: 1,
                      y: index * 160,
                      rotateX: 0,
                      rotateY: mousePosition.x * 0.02 * (3 - index),
                      z: -index * 120,
                      scale: 1 - index * 0.06,
                    }}
                    transition={{
                      delay: 0.5 + index * 0.2,
                      duration: 1,
                      type: "spring",
                      stiffness: 80,
                    }}
                    whileHover={{
                      scale: 1.08,
                      rotateY: 8,
                      z: 100,
                      transition: { duration: 0.4 },
                    }}
                    className="group cursor-pointer absolute w-full"
                    style={{ transformStyle: "preserve-3d" }}
                    onClick={() => handleBookNow(car.id)}
                  >
                    <div className="relative bg-gradient-to-br from-slate-900/95 via-slate-800/95 to-black/95 backdrop-blur-2xl rounded-3xl overflow-hidden border border-amber-500/20 shadow-2xl group-hover:shadow-amber-500/40 transition-all duration-700">
                      {/* Holographic effect */}
                      <motion.div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                        style={{
                          background:
                            "linear-gradient(45deg, transparent 30%, rgba(251,146,60,0.1) 50%, transparent 70%)",
                          backgroundSize: "200% 200%",
                        }}
                        animate={{
                          backgroundPosition: ["0% 0%", "100% 100%"],
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                      />

                      <div className="relative h-56 overflow-hidden">
                        <motion.img
                          src={car.image}
                          alt={car.name}
                          className="w-full h-full object-cover"
                          whileHover={{ scale: 1.2, rotate: 3 }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                        />

                        {/* Multi-layer gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-transparent to-purple-500/20 opacity-0 group-hover:opacity-100"
                          transition={{ duration: 0.5 }}
                        />

                        {/* Advanced shine effect */}
                        <motion.div
                          className="absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(120deg, transparent 20%, rgba(255,255,255,0.3) 50%, transparent 80%)",
                          }}
                          initial={{ x: "-100%", skewX: -25 }}
                          whileHover={{ x: "200%" }}
                          transition={{ duration: 1.2, ease: "easeInOut" }}
                        />

                        {/* Premium badges with animations */}
                        <div className="absolute top-5 left-5 flex gap-3 z-20">
                          <motion.span
                            className="px-4 py-2 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-full text-xs font-black text-white shadow-lg relative overflow-hidden"
                            initial={{ x: -100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{
                              delay: 0.8 + index * 0.2,
                              type: "spring",
                              stiffness: 200,
                            }}
                            whileHover={{ scale: 1.15, rotate: 5 }}
                          >
                            <motion.div
                              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                              animate={{ x: ["-100%", "200%"] }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "linear",
                              }}
                            />
                            <span className="relative z-10 flex items-center gap-1">
                              <Flame className="w-3 h-3" />
                              ULTRA PREMIUM
                            </span>
                          </motion.span>
                          {car.featured && (
                            <motion.span
                              className="px-4 py-2 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-full text-xs font-black text-white shadow-lg"
                              initial={{ scale: 0, rotate: -180 }}
                              animate={{ scale: 1, rotate: 0 }}
                              transition={{
                                delay: 1 + index * 0.2,
                                type: "spring",
                                stiffness: 200,
                              }}
                              whileHover={{ scale: 1.15, rotate: -5 }}
                            >
                              <span className="flex items-center gap-1">
                                <Trophy className="w-3 h-3" />
                                VEDETTE
                              </span>
                            </motion.span>
                          )}
                        </div>

                        {/* Animated favorite */}
                        <motion.button
                          className="absolute top-5 right-5 p-3 bg-black/60 backdrop-blur-md rounded-full hover:bg-black/80 transition-colors z-20 border border-white/10"
                          whileHover={{ scale: 1.3, rotate: 15 }}
                          whileTap={{ scale: 0.9 }}
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{
                            delay: 1.2 + index * 0.2,
                            type: "spring",
                          }}
                        >
                          <motion.div
                            animate={{
                              scale: [1, 1.2, 1],
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            <Heart className="w-5 h-5 text-white group-hover:text-red-500 transition-colors" />
                          </motion.div>
                        </motion.button>
                      </div>

                      <div className="p-6">
                        <motion.div
                          className="flex justify-between items-start mb-4"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.6 + index * 0.2 }}
                        >
                          <div>
                            <motion.h3
                              className="text-xl font-black text-white group-hover:text-amber-400 transition-colors mb-1"
                              whileHover={{ x: 8, scale: 1.05 }}
                            >
                              {car.name}
                            </motion.h3>
                            <p className="text-sm text-slate-400 font-medium">
                              {car.brand} {car.model} • {car.year}
                            </p>
                          </div>
                          <motion.div
                            className="text-right"
                            whileHover={{ scale: 1.15 }}
                          >
                            <motion.div
                              className="text-3xl font-black bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent"
                              animate={{
                                filter: [
                                  "drop-shadow(0 0 0px rgba(251,146,60,0))",
                                  "drop-shadow(0 0 15px rgba(251,146,60,0.8))",
                                  "drop-shadow(0 0 0px rgba(251,146,60,0))",
                                ],
                              }}
                              transition={{ duration: 3, repeat: Infinity }}
                            >
                              {car.price.toLocaleString()}DH
                            </motion.div>
                            <div className="text-xs text-slate-500 font-semibold">
                              /jour
                            </div>
                          </motion.div>
                        </motion.div>

                        {/* Premium specs grid */}
                        <div className="grid grid-cols-3 gap-3 mb-4">
                          {[
                            {
                              label: "Puissance",
                              value: `${car.horsepower}`,
                              unit: "ch",
                              icon: Zap,
                            },
                            {
                              label: "0-100",
                              value: car.acceleration,
                              unit: "s",
                              icon: Rocket,
                            },
                            {
                              label: "Sièges",
                              value: car.seats,
                              unit: "",
                              icon: Users,
                            },
                          ].map((spec, i) => {
                            const SpecIcon = spec.icon;
                            return (
                              <motion.div
                                key={i}
                                className="relative text-center p-3 rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 overflow-hidden group/spec"
                                initial={{
                                  opacity: 0,
                                  scale: 0.6,
                                  rotateY: -90,
                                }}
                                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                                transition={{
                                  delay: 0.7 + index * 0.2 + i * 0.1,
                                  type: "spring",
                                  stiffness: 200,
                                }}
                                whileHover={{
                                  scale: 1.15,
                                  backgroundColor: "rgba(251, 146, 60, 0.1)",
                                  borderColor: "rgba(251, 146, 60, 0.5)",
                                  transition: { duration: 0.3 },
                                }}
                              >
                                <motion.div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 to-orange-500/0 group-hover/spec:from-amber-500/20 group-hover/spec:to-orange-500/20 transition-all duration-500" />
                                <div className="relative z-10">
                                  <div className="flex items-center justify-center gap-1 mb-1">
                                    <SpecIcon className="w-3 h-3 text-amber-400" />
                                    <motion.div
                                      className="text-lg font-black text-white"
                                      whileHover={{
                                        scale: 1.3,
                                        color: "#fb923c",
                                      }}
                                    >
                                      {spec.value}
                                      <span className="text-xs">
                                        {spec.unit}
                                      </span>
                                    </motion.div>
                                  </div>
                                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                                    {spec.label}
                                  </div>
                                </div>
                              </motion.div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Advanced scroll indicator */}
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2 hidden lg:flex flex-col items-center gap-3"
        >
          <span className="text-sm text-slate-400 font-semibold tracking-widest uppercase">
            Découvrir
          </span>
          <div className="relative w-8 h-14 border-2 border-amber-400/40 rounded-full flex justify-center overflow-hidden">
            <motion.div
              className="w-2 h-4 bg-gradient-to-b from-amber-400 to-orange-500 rounded-full mt-2"
              animate={{
                y: [0, 24, 0],
                opacity: [1, 0.3, 1],
              }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
            <motion.div
              className="absolute inset-0 border-2 border-amber-400 rounded-full"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Floating Search Button - Enhanced */}
      <motion.button
        whileHover={{ scale: 1.15, rotate: 90 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setSearchOpen(!searchOpen)}
        className="fixed bottom-10 right-10 z-50 w-20 h-20 rounded-full shadow-2xl flex items-center justify-center text-black transition-all duration-500 group overflow-hidden"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-amber-400 via-orange-500 to-amber-600"
          animate={{
            rotate: 360,
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-orange-500 to-amber-400 opacity-0 group-hover:opacity-100"
          transition={{ duration: 0.3 }}
        />
        <motion.div
          className="absolute inset-0"
          animate={{
            boxShadow: [
              "0 0 20px rgba(251,146,60,0.5)",
              "0 0 40px rgba(251,146,60,0.8)",
              "0 0 20px rgba(251,146,60,0.5)",
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <AnimatePresence mode="wait">
          {searchOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              exit={{ rotate: 90, scale: 0 }}
            >
              <X className="h-8 w-8 relative z-10" />
            </motion.div>
          ) : (
            <motion.div
              key="search"
              initial={{ rotate: -90, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              exit={{ rotate: 90, scale: 0 }}
            >
              <Search className="h-8 w-8 relative z-10 group-hover:scale-110 transition-transform" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Search Modal - Ultra Premium */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xl"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 max-w-6xl mx-auto w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-black rounded-t-[3rem] shadow-2xl border-t-2 border-amber-500/50 p-10 overflow-hidden">
                {/* Animated background */}
                <motion.div
                  className="absolute inset-0 opacity-30"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 0%, rgba(251,146,60,0.2), transparent 70%)",
                  }}
                />

                {/* Floating particles */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  {[...Array(20)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-amber-400/30 rounded-full"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        y: [-20, -60],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 3 + Math.random() * 2,
                        repeat: Infinity,
                        delay: Math.random() * 2,
                      }}
                    />
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    handleSearch(e);
                    setSearchOpen(false);
                  }}
                  className="relative z-10"
                >
                  <motion.h3
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl font-black text-white mb-8 text-center"
                  >
                    <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                      Trouvez Votre Véhicule de Rêve
                    </span>
                  </motion.h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
                    {[
                      {
                        label: "Lieu de Prise en Charge",
                        icon: MapPin,
                        value: pickupLocation,
                        onChange: setPickupLocation,
                        type: "text",
                        placeholder: "Casablanca, Marrakech...",
                      },
                      {
                        label: "Date de Départ",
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
                    ].map((field, index) => {
                      const Icon = field.icon;
                      return (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="group relative"
                        >
                          <label className="text-xs text-amber-400 font-black uppercase mb-3 block tracking-wider flex items-center gap-2">
                            <Icon className="w-4 h-4" />
                            {field.label}
                          </label>
                          <div className="relative">
                            <motion.div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-2xl opacity-0 group-hover:opacity-100 blur transition-opacity duration-500" />
                            <input
                              type={field.type}
                              placeholder={field.placeholder}
                              value={field.value}
                              onChange={(e) => field.onChange(e.target.value)}
                              className="relative w-full bg-white/5 hover:bg-white/10 focus:bg-white/15 backdrop-blur-xl rounded-2xl px-5 py-4 border-2 border-white/10 hover:border-amber-400/40 focus:border-amber-400 transition-all duration-300 outline-none text-white placeholder-slate-500 font-medium"
                            />
                          </div>
                        </motion.div>
                      );
                    })}

                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 }}
                      className="flex gap-4"
                    >
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.05, y: -3 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 relative overflow-hidden rounded-2xl py-4 px-6 font-black text-black shadow-2xl group"
                      >
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-600"
                          animate={{
                            backgroundPosition: [
                              "0% 50%",
                              "100% 50%",
                              "0% 50%",
                            ],
                          }}
                          transition={{ duration: 3, repeat: Infinity }}
                          style={{ backgroundSize: "200% 200%" }}
                        />
                        <span className="relative z-10 flex items-center justify-center gap-2">
                          <Search className="w-5 h-5" />
                          Rechercher
                        </span>
                      </motion.button>
                    </motion.div>
                  </div>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Featured Cars Section - Ultra Premium */}
      <section className="py-32 bg-gradient-to-b from-black via-slate-900 to-black relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full filter blur-3xl"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl"
            animate={{
              scale: [1.5, 1, 1.5],
              opacity: [0.6, 0.3, 0.6],
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-white px-8 py-3 rounded-full mb-6 shadow-lg relative overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                animate={{ x: ["-200%", "200%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-6 h-6 relative z-10" />
              </motion.div>
              <span className="text-sm font-black tracking-widest relative z-10">
                COLLECTION EXCLUSIVE 2024
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight"
            >
              Notre Sélection{" "}
              <motion.span
                className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-amber-600"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 5, repeat: Infinity }}
                style={{ backgroundSize: "200% 200%" }}
              >
                Prestige
              </motion.span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
              className="text-xl md:text-2xl text-slate-400 max-w-4xl mx-auto font-light"
            >
              Des chefs-d'œuvre automobiles sélectionnés pour transcender votre
              expérience de conduite
            </motion.p>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="relative h-[550px] rounded-3xl overflow-hidden"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800"
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{ backgroundSize: "200% 200%" }}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {featuredCars.map((car, index) => (
                <motion.div
                  key={car.id}
                  initial={{ opacity: 0, y: 100, rotateX: -20, scale: 0.8 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                  transition={{
                    delay: index * 0.2,
                    duration: 0.8,
                    type: "spring",
                    stiffness: 100,
                  }}
                  viewport={{ once: true, margin: "-100px" }}
                  whileHover={{
                    y: -20,
                    rotateY: 5,
                    transition: { duration: 0.4 },
                  }}
                  className="group relative"
                  style={{
                    transformStyle: "preserve-3d",
                    perspective: "1000px",
                  }}
                >
                  <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-black rounded-3xl shadow-2xl hover:shadow-amber-500/30 transition-all duration-700 overflow-hidden border border-slate-700/50 hover:border-amber-500/50 h-full">
                    {/* Holographic overlay */}
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-10"
                      style={{
                        background:
                          "radial-gradient(circle at 50% 50%, rgba(251,146,60,0.15), transparent 70%)",
                      }}
                    />

                    {/* Animated border glow */}
                    <motion.div
                      className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                      animate={{
                        boxShadow: [
                          "inset 0 0 20px rgba(251,146,60,0)",
                          "inset 0 0 40px rgba(251,146,60,0.3)",
                          "inset 0 0 20px rgba(251,146,60,0)",
                        ],
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />

                    {/* Car Image Section */}
                    <div className="relative h-64 overflow-hidden">
                      <motion.img
                        src={car.image}
                        alt={car.name}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.15, rotate: 2 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                      />

                      {/* Multi-layer gradients */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                      <motion.div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 to-purple-500/0 group-hover:from-amber-500/20 group-hover:to-purple-500/20 transition-all duration-700" />

                      {/* Premium light sweep */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/0 to-transparent group-hover:via-white/30"
                        initial={{ x: "-100%", skewX: -20 }}
                        whileHover={{ x: "200%" }}
                        transition={{ duration: 1.2, ease: "easeInOut" }}
                      />

                      {/* Enhanced badges */}
                      <div className="absolute top-6 left-6 flex flex-col gap-3 z-20">
                        <motion.span
                          className="px-4 py-2.5 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-2xl text-xs font-black text-white shadow-2xl relative overflow-hidden"
                          initial={{ x: -100, opacity: 0, rotate: -10 }}
                          whileInView={{ x: 0, opacity: 1, rotate: 0 }}
                          transition={{
                            delay: 0.3 + index * 0.15,
                            type: "spring",
                            stiffness: 200,
                          }}
                          whileHover={{ scale: 1.1, rotate: 3 }}
                        >
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                            animate={{ x: ["-100%", "200%"] }}
                            transition={{
                              duration: 2.5,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          />
                          <span className="relative z-10 flex items-center gap-2">
                            <Flame className="w-4 h-4" />
                            {car.category.toUpperCase()}
                          </span>
                        </motion.span>

                        {car.featured && (
                          <motion.span
                            className="px-4 py-2.5 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 rounded-2xl text-xs font-black text-white shadow-2xl"
                            initial={{ scale: 0, rotate: 180 }}
                            whileInView={{ scale: 1, rotate: 0 }}
                            transition={{
                              delay: 0.5 + index * 0.15,
                              type: "spring",
                              stiffness: 200,
                            }}
                            animate={{
                              boxShadow: [
                                "0 0 20px rgba(59,130,246,0.5)",
                                "0 0 40px rgba(59,130,246,0.8)",
                                "0 0 20px rgba(59,130,246,0.5)",
                              ],
                            }}
                            transition={{ duration: 2.5, repeat: Infinity }}
                            whileHover={{ scale: 1.1, rotate: -3 }}
                          >
                            <span className="flex items-center gap-2">
                              <Trophy className="w-4 h-4" />
                              VEDETTE
                            </span>
                          </motion.span>
                        )}
                      </div>

                      {/* Animated favorite heart */}
                      <motion.button
                        className="absolute top-6 right-6 p-3.5 bg-black/70 backdrop-blur-xl rounded-2xl hover:bg-black/90 transition-colors z-20 border border-white/20 group/heart"
                        whileHover={{ scale: 1.25, rotate: 15 }}
                        whileTap={{ scale: 0.9 }}
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        transition={{
                          delay: 0.7 + index * 0.15,
                          type: "spring",
                        }}
                      >
                        <motion.div
                          animate={{
                            scale: [1, 1.3, 1],
                          }}
                          transition={{ duration: 2.5, repeat: Infinity }}
                        >
                          <Heart className="w-5 h-5 text-white group-hover/heart:text-red-500 group-hover/heart:fill-red-500 transition-all" />
                        </motion.div>
                      </motion.button>

                      {/* Floating rating badge */}
                      <motion.div
                        className="absolute bottom-6 left-6 flex items-center gap-2 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-xl z-20 shadow-lg"
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{
                          delay: 0.6 + index * 0.15,
                          type: "spring",
                        }}
                        whileHover={{ scale: 1.1, x: 5 }}
                      >
                        <motion.div
                          animate={{ rotate: [0, 15, -15, 0] }}
                          transition={{ duration: 3, repeat: Infinity }}
                        >
                          <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                        </motion.div>
                        <span className="font-black text-lg text-slate-900">
                          {car.rating}
                        </span>
                      </motion.div>
                    </div>

                    {/* Car Details Section */}
                    <div className="p-8">
                      <motion.div
                        className="mb-5"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + index * 0.15 }}
                      >
                        <motion.h3
                          className="text-2xl font-black text-white group-hover:text-amber-400 transition-colors mb-2"
                          whileHover={{ x: 5, scale: 1.02 }}
                        >
                          {car.name}
                        </motion.h3>
                        <p className="text-sm text-slate-500 font-semibold">
                          {car.brand} {car.model} • {car.year}
                        </p>
                      </motion.div>

                      {/* Ultra Premium Stats Grid */}
                      <div className="grid grid-cols-3 gap-4 mb-6">
                        {[
                          {
                            label: "CH",
                            value: car.horsepower,
                            icon: Zap,
                            color: "from-yellow-400 to-orange-500",
                          },
                          {
                            label: "0-100",
                            value: car.acceleration,
                            icon: Rocket,
                            color: "from-blue-400 to-cyan-500",
                          },
                          {
                            label: "SIÈGES",
                            value: car.seats,
                            icon: Users,
                            color: "from-purple-400 to-pink-500",
                          },
                        ].map((stat, i) => {
                          const StatIcon = stat.icon;
                          return (
                            <motion.div
                              key={i}
                              className="relative text-center p-4 rounded-2xl bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-slate-700/30 overflow-hidden group/stat"
                              initial={{ opacity: 0, scale: 0.5, rotateY: -90 }}
                              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                              transition={{
                                delay: 0.4 + index * 0.15 + i * 0.1,
                                type: "spring",
                                stiffness: 200,
                              }}
                              whileHover={{
                                scale: 1.15,
                                borderColor: "rgba(251, 146, 60, 0.6)",
                                transition: { duration: 0.3 },
                              }}
                            >
                              <motion.div
                                className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover/stat:opacity-20 transition-opacity duration-500`}
                              />
                              <div className="relative z-10">
                                <motion.div
                                  className="flex items-center justify-center mb-2"
                                  whileHover={{ scale: 1.2 }}
                                >
                                  <StatIcon
                                    className={`w-4 h-4 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                                  />
                                </motion.div>
                                <motion.div
                                  className="text-2xl font-black text-white mb-1"
                                  whileHover={{ scale: 1.3, color: "#fb923c" }}
                                >
                                  {stat.value}
                                </motion.div>
                                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                                  {stat.label}
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>

                      {/* Description with reveal */}
                      <motion.p
                        className="text-slate-400 text-sm mb-6 line-clamp-2 leading-relaxed"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.5 + index * 0.15 }}
                      >
                        {car.description}
                      </motion.p>

                      {/* Price & CTA */}
                      <motion.div
                        className="flex items-center justify-between pt-6 border-t border-slate-700/50"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 + index * 0.15 }}
                      >
                        <div>
                          <motion.div
                            className="flex items-baseline gap-2 mb-2"
                            whileHover={{ scale: 1.05 }}
                          >
                            <motion.span
                              className="text-3xl font-black bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent"
                              animate={{
                                filter: [
                                  "drop-shadow(0 0 0px rgba(251,146,60,0))",
                                  "drop-shadow(0 0 10px rgba(251,146,60,0.8))",
                                  "drop-shadow(0 0 0px rgba(251,146,60,0))",
                                ],
                              }}
                              transition={{ duration: 3, repeat: Infinity }}
                            >
                              {car.price.toLocaleString()}DH
                            </motion.span>
                            <span className="text-sm text-slate-500 font-semibold">
                              /jour
                            </span>
                          </motion.div>
                          <div className="flex items-center gap-2 text-sm text-slate-500">
                            <MapPin className="w-4 h-4 text-amber-400" />
                            <span className="font-medium">{car.location}</span>
                          </div>
                        </div>

                        <motion.button
                          onClick={() => handleBookNow(car.id)}
                          whileHover={{ scale: 1.1, y: -3 }}
                          whileTap={{ scale: 0.95 }}
                          className="relative px-6 py-3 rounded-xl font-black text-black overflow-hidden group/btn shadow-lg"
                        >
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-600"
                            animate={{
                              backgroundPosition: [
                                "0% 50%",
                                "100% 50%",
                                "0% 50%",
                              ],
                            }}
                            transition={{ duration: 3, repeat: Infinity }}
                            style={{ backgroundSize: "200% 200%" }}
                          />
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover/btn:opacity-100"
                            initial={{ x: "-100%", skewX: -20 }}
                            whileHover={{ x: "200%" }}
                            transition={{ duration: 0.8 }}
                          />
                          <span className="relative z-10 flex items-center gap-2">
                            <Eye className="w-4 h-4" />
                            Découvrir
                          </span>
                        </motion.button>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            viewport={{ once: true }}
            className="text-center mt-20"
          >
            <Link to="/cars">
              <motion.button
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="relative inline-flex items-center gap-3 px-12 py-5 rounded-2xl font-black text-lg text-black overflow-hidden shadow-2xl group"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-600"
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  style={{ backgroundSize: "200% 200%" }}
                />
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at center, rgba(255,255,255,0.3), transparent 70%)",
                  }}
                  transition={{ duration: 0.5 }}
                />
                <span className="relative z-10 flex items-center gap-3">
                  Voir Toute la Collection
                  <motion.div
                    animate={{ x: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ChevronRight className="w-6 h-6" />
                  </motion.div>
                </span>
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us - Reimagined */}
      <section className="py-32 bg-gradient-to-b from-black via-purple-950/20 to-black relative overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-blue-500/10 rounded-full filter blur-[100px]"
            animate={{
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
              y: [0, -50, 0],
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 text-white px-8 py-3 rounded-full mb-6 shadow-lg"
            >
              <Award className="w-6 h-6" />
              <span className="text-sm font-black tracking-widest">
                EXCELLENCE LUXEDRIVE
              </span>
            </motion.div>

            <h2 className="text-5xl md:text-7xl font-black text-white mb-6">
              L'Excellence{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
                à Chaque Instant
              </span>
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Une expérience de luxe transcendante, pensée dans les moindres
              détails
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: "Assurance Premium",
                desc: "Couverture tous risques avec franchise minimale pour une sérénité absolue",
                color: "from-emerald-400 to-green-500",
                delay: 0,
              },
              {
                icon: Zap,
                title: "Service Express",
                desc: "Prise en charge instantanée en 15 minutes chrono, où que vous soyez",
                color: "from-blue-400 to-cyan-500",
                delay: 0.1,
              },
              {
                icon: Award,
                title: "Expertise Unique",
                desc: "Conseils personnalisés par nos experts automobiles passionnés",
                color: "from-purple-400 to-pink-500",
                delay: 0.2,
              },
              {
                icon: Sparkles,
                title: "Expérience VIP",
                desc: "Chaque détail soigné pour sublimer votre aventure automobile",
                color: "from-amber-400 to-orange-500",
                delay: 0.3,
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 60, rotateX: -20 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    delay: item.delay,
                    type: "spring",
                    stiffness: 100,
                  }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10, rotateY: 5 }}
                  className="group relative"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div className="relative h-full bg-gradient-to-br from-slate-900 to-black rounded-3xl p-8 border border-slate-700/50 group-hover:border-amber-500/50 transition-all duration-500 overflow-hidden">
                    {/* Animated glow */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-2xl`}
                    />

                    {/* Icon with 3D effect */}
                    <motion.div
                      className={`relative inline-flex p-5 bg-gradient-to-br ${item.color} rounded-2xl mb-6 shadow-2xl`}
                      whileHover={{ scale: 1.15, rotateY: 180 }}
                      transition={{ duration: 0.6 }}
                      style={{ transformStyle: "preserve-3d" }}
                    >
                      <Icon className="w-10 h-10 text-white relative z-10" />
                      <motion.div
                        className="absolute inset-0 bg-white/30 rounded-2xl"
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.5, 0, 0.5],
                        }}
                        transition={{ duration: 2.5, repeat: Infinity }}
                      />
                    </motion.div>

                    <h3 className="text-2xl font-black text-white mb-4 group-hover:text-amber-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-400 leading-relaxed">
                      {item.desc}
                    </p>

                    {/* Decorative corner accent */}
                    <motion.div
                      className="absolute bottom-0 right-0 w-32 h-32 opacity-10"
                      initial={{ scale: 0, rotate: -45 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      transition={{ delay: item.delay + 0.3 }}
                    >
                      <Icon
                        className={`w-full h-full bg-gradient-to-br ${item.color} bg-clip-text text-transparent`}
                      />
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials - Ultra Premium */}
      <section className="py-32 bg-gradient-to-b from-black via-amber-950/10 to-black relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,146,60,0.05),transparent_70%)]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 text-white px-8 py-3 rounded-full mb-6 shadow-lg"
            >
              <Users className="w-6 h-6" />
              <span className="text-sm font-black tracking-widest">
                AVIS CLIENTS VIP
              </span>
            </motion.div>

            <h2 className="text-5xl md:text-7xl font-black text-white mb-6">
              Ils Nous Ont{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
                Fait Confiance
              </span>
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Plus de 25 000 clients satisfaits témoignent de notre excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Ahmed Bennani",
                city: "Casablanca",
                role: "Entrepreneur",
                rating: 5,
                text: "Une expérience extraordinaire du début à la fin. Service impeccable, véhicule irréprochable. LuxeDrive redéfinit le luxe automobile au Maroc.",
                image: "👨‍💼",
                gradient: "from-blue-500 to-cyan-500",
              },
              {
                name: "Fatima Khandij",
                city: "Marrakech",
                role: "Designer",
                rating: 5,
                text: "Le summum du raffinement. Chaque détail est pensé pour créer une expérience mémorable. Un service 5 étoiles qui dépasse toutes les attentes.",
                image: "👩‍💼",
                gradient: "from-purple-500 to-pink-500",
              },
              {
                name: "Mohammed Ali",
                city: "Rabat",
                role: "Consultant",
                rating: 5,
                text: "Excellence absolue. De la réservation à la restitution, tout est parfait. LuxeDrive est LA référence de la location premium au Maroc.",
                image: "👨‍💻",
                gradient: "from-amber-500 to-orange-500",
              },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: i * 0.15, type: "spring", stiffness: 100 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative"
              >
                <div className="relative bg-gradient-to-br from-slate-900 to-black rounded-3xl p-8 border border-slate-700/50 group-hover:border-amber-500/50 transition-all duration-500 overflow-hidden h-full">
                  {/* Glow effect */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500`}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center gap-5 mb-6">
                      <motion.div
                        className={`text-6xl bg-gradient-to-br ${testimonial.gradient} p-4 rounded-2xl`}
                        whileHover={{ scale: 1.2, rotate: 10 }}
                      >
                        {testimonial.image}
                      </motion.div>
                      <div>
                        <h4 className="text-xl font-black text-white mb-1">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm text-slate-500 font-semibold mb-2">
                          {testimonial.role} • {testimonial.city}
                        </p>
                        <div className="flex gap-1">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <motion.div
                              key={i}
                              initial={{ scale: 0, rotate: -180 }}
                              whileInView={{ scale: 1, rotate: 0 }}
                              transition={{ delay: i * 0.1 }}
                            >
                              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-slate-300 italic leading-relaxed text-lg">
                      "{testimonial.text}"
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations Section - Premium */}
      <section className="py-32 bg-gradient-to-b from-black to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3 rounded-full mb-6"
            >
              <Navigation className="w-6 h-6" />
              <span className="text-sm font-black tracking-widest">
                NOS AGENCES PREMIUM
              </span>
            </motion.div>

            <h2 className="text-5xl md:text-7xl font-black text-white mb-6">
              Nos{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
                Agences
              </span>{" "}
              au Maroc
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Un réseau d'excellence dans les principales villes du royaume
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden border-2 border-amber-500/30 shadow-2xl"
            >
              <LocationMap />
              <div className="absolute bottom-6 left-6 bg-black/80 backdrop-blur-xl rounded-2xl p-5 border border-white/10">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full animate-pulse" />
                    <span className="text-sm font-bold text-white">
                      Agence Principale
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full animate-pulse" />
                    <span className="text-sm font-bold text-white">
                      Agence Partenaire
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="space-y-6">
              {[
                {
                  city: "Casablanca",
                  type: "principal",
                  address: "Boulevard de la Corniche, Anfa Place",
                  phone: "+212 5 22 12 34 56",
                  hours: "24/7 Service Premium",
                  services: [
                    "Showroom Exclusif",
                    "Conciergerie VIP",
                    "Livraison Immédiate",
                  ],
                  gradient: "from-amber-500 to-orange-500",
                },
                {
                  city: "Marrakech",
                  type: "principal",
                  address: "Avenue Mohammed VI, Guéliz",
                  phone: "+212 5 24 31 23 45",
                  hours: "7h - 23h (Service Étendu)",
                  services: [
                    "Showroom Premium",
                    "Service Désert",
                    "Guide Privé",
                  ],
                  gradient: "from-purple-500 to-pink-500",
                },
                {
                  city: "Rabat",
                  type: "partenaire",
                  address: "Avenue de la Victoire, Hassan",
                  phone: "+212 5 37 45 67 89",
                  hours: "8h - 20h",
                  services: ["Service Express", "Livraison Rapide"],
                  gradient: "from-blue-500 to-cyan-500",
                },
              ].map((location, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.15 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 5, scale: 1.02 }}
                  className="group relative"
                >
                  <div className="relative bg-gradient-to-br from-slate-900 to-black rounded-2xl p-6 border border-slate-700/50 group-hover:border-amber-500/50 transition-all duration-500 overflow-hidden">
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${location.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                    />

                    <div className="relative z-10">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-2xl font-black text-white">
                              {location.city}
                            </h3>
                            <motion.span
                              className={`px-3 py-1 text-xs font-black rounded-full ${
                                location.type === "principal"
                                  ? "bg-gradient-to-r from-amber-500 to-orange-500"
                                  : "bg-gradient-to-r from-blue-500 to-cyan-500"
                              } text-white`}
                              whileHover={{ scale: 1.1 }}
                            >
                              {location.type === "principal"
                                ? "⭐ PRINCIPAL"
                                : "🤝 PARTENAIRE"}
                            </motion.span>
                          </div>
                          <div className="space-y-2 text-slate-400 text-sm">
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-amber-400" />
                              {location.address}
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="w-4 h-4 text-amber-400" />
                              {location.phone}
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-amber-400" />
                              {location.hours}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mt-4">
                        {location.services.map((service, i) => (
                          <motion.span
                            key={i}
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            transition={{ delay: 0.3 + i * 0.1 }}
                            whileHover={{ scale: 1.1 }}
                            className={`px-3 py-1.5 bg-gradient-to-r ${location.gradient} bg-opacity-10 border border-current text-xs font-bold rounded-lg`}
                            style={{
                              color: location.gradient.includes("amber")
                                ? "#fb923c"
                                : location.gradient.includes("purple")
                                  ? "#a855f7"
                                  : "#3b82f6",
                            }}
                          >
                            {service}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
