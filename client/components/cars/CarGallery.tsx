import { useState, useEffect } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import {
  Car,
  Users,
  Calendar,
  DollarSign,
  TrendingUp,
  Search,
  MoreVertical,
  Plus,
  Edit2,
  Trash2,
  Eye,
  ChevronRight,
  BarChart3,
  PieChart,
  Download,
  Filter,
  UserPlus,
  Shield,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Clock,
  Sparkles,
  Zap,
  Crown,
  Star,
  Target,
  TrendingDown,
  Bell,
  MapPin,
  Fuel,
  Settings,
  ShieldCheck,
  CreditCard,
  Smartphone,
  ThumbsUp,
  Award,
  Battery,
  Wifi,
  Music,
  Snowflake,
  Navigation,
  Gauge,
  Lock,
  Key,
  Phone,
  Mail,
  Globe,
  FileText,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Types
interface StatCard {
  title: string;
  value: string;
  change: string;
  icon: any;
  color: string;
  trend: "up" | "down";
  details?: string;
}

interface CarData {
  id: number;
  name: string;
  brand: string;
  model: string;
  year: number;
  status: "available" | "booked" | "maintenance" | "unavailable";
  price: number;
  pricePerDay: string;
  bookings: number;
  imageColor: string;
  rating: number;
  features: string[];
  fuelType: "electric" | "hybrid" | "gasoline";
  location: string;
  nextAvailable: string;
}

interface BookingData {
  id: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    tier: "standard" | "premium" | "vip";
  };
  car: {
    name: string;
    brand: string;
    image: string;
  };
  dates: {
    start: string;
    end: string;
    duration: number;
  };
  status: "confirmed" | "pending" | "active" | "completed" | "cancelled";
  amount: number;
  paymentMethod: string;
  pickupLocation: string;
  avatarColor: string;
}

interface RevenueData {
  month: string;
  revenue: number;
  bookings: number;
}

interface UserData {
  id: number;
  name: string;
  email: string;
  tier: "standard" | "premium" | "vip";
  joinDate: string;
  totalBookings: number;
  totalSpent: number;
  avatar: string;
  isVerified: boolean;
}

// Stats data with enhanced details
const stats: StatCard[] = [
  {
    title: "Revenue Mensuelle",
    value: "€125,430",
    change: "+12.5%",
    icon: DollarSign,
    color: "from-emerald-500 to-teal-600",
    trend: "up",
    details: "Moyenne par location : €1,850",
  },
  {
    title: "Réservations Actives",
    value: "24",
    change: "+8.2%",
    icon: Calendar,
    color: "from-blue-600 to-indigo-700",
    trend: "up",
    details: "12 retours aujourd'hui",
  },
  {
    title: "Clients VIP",
    value: "42",
    change: "+15.7%",
    icon: Crown,
    color: "from-amber-500 to-orange-600",
    trend: "up",
    details: "Taux de fidélité 92%",
  },
  {
    title: "Flotte Disponible",
    value: "28/36",
    change: "-2.4%",
    icon: Car,
    color: "from-slate-700 to-gray-800",
    trend: "down",
    details: "8 véhicules en maintenance",
  },
];

// Enhanced cars data with real-world details
const carsData: CarData[] = [
  {
    id: 1,
    name: "911 Turbo S",
    brand: "Porsche",
    model: "992 Turbo S",
    year: 2024,
    status: "available",
    price: 250000,
    pricePerDay: "€1,200",
    bookings: 45,
    imageColor: "bg-gradient-to-br from-red-600 to-rose-700",
    rating: 4.9,
    features: ["PDK", "Sport Chrono", "Carbon Ceramic", "Bose Audio"],
    fuelType: "gasoline",
    location: "Paris - Champs-Élysées",
    nextAvailable: "Aujourd'hui",
  },
  {
    id: 2,
    name: "S 580 4MATIC",
    brand: "Mercedes-Benz",
    model: "W223",
    year: 2024,
    status: "booked",
    price: 180000,
    pricePerDay: "€800",
    bookings: 62,
    imageColor: "bg-gradient-to-br from-slate-900 to-gray-800",
    rating: 4.7,
    features: ["MBUX", "AIRMATIC", "Burmester 4D", "Executive"],
    fuelType: "hybrid",
    location: "Nice - Promenade",
    nextAvailable: "Demain 14:00",
  },
  {
    id: 3,
    name: "Huracán EVO Spyder",
    brand: "Lamborghini",
    model: "Huracán EVO",
    year: 2024,
    status: "maintenance",
    price: 350000,
    pricePerDay: "€2,500",
    bookings: 38,
    imageColor: "bg-gradient-to-br from-yellow-500 to-amber-600",
    rating: 4.8,
    features: ["ALA 2.0", "LDVI", "Carbon Package", "Lift System"],
    fuelType: "gasoline",
    location: "Monaco - Port",
    nextAvailable: "25 Jan",
  },
  {
    id: 4,
    name: "Model S Plaid",
    brand: "Tesla",
    model: "Model S",
    year: 2024,
    status: "available",
    price: 120000,
    pricePerDay: "€450",
    bookings: 71,
    imageColor: "bg-gradient-to-br from-emerald-600 to-teal-700",
    rating: 4.6,
    features: ["Plaid", "Autopilot", "Bio-Weapon", "22 Speakers"],
    fuelType: "electric",
    location: "Lyon - Presqu'île",
    nextAvailable: "Aujourd'hui",
  },
  {
    id: 5,
    name: "DB12 Volante",
    brand: "Aston Martin",
    model: "DB12",
    year: 2024,
    status: "available",
    price: 280000,
    pricePerDay: "€1,800",
    bookings: 22,
    imageColor: "bg-gradient-to-br from-green-700 to-emerald-800",
    rating: 4.8,
    features: ["V8 Twin-Turbo", "Convertible", "Bowers & Wilkins"],
    fuelType: "gasoline",
    location: "Cannes - Croisette",
    nextAvailable: "Aujourd'hui",
  },
  {
    id: 6,
    name: "Cullinan",
    brand: "Rolls-Royce",
    model: "Cullinan",
    year: 2024,
    status: "booked",
    price: 450000,
    pricePerDay: "€3,200",
    bookings: 18,
    imageColor: "bg-gradient-to-br from-slate-800 to-gray-900",
    rating: 4.9,
    features: ["V12", "4WD", "Starlight Headliner", "Magic Carpet"],
    fuelType: "gasoline",
    location: "Paris - 16ème",
    nextAvailable: "22 Jan",
  },
];

// Enhanced bookings data
const bookingsData: BookingData[] = [
  {
    id: "BK-2024-0015",
    customer: {
      name: "Alexandre Dubois",
      email: "alex.dubois@entreprise.fr",
      phone: "+33 6 12 34 56 78",
      tier: "vip",
    },
    car: {
      name: "911 Turbo S",
      brand: "Porsche",
      image: "/cars/porsche-911.jpg",
    },
    dates: {
      start: "15 Jan 2024",
      end: "18 Jan 2024",
      duration: 3,
    },
    status: "active",
    amount: 3600,
    paymentMethod: "**** 4832",
    pickupLocation: "Paris - Aéroport CDG",
    avatarColor: "bg-gradient-to-br from-blue-600 to-cyan-600",
  },
  {
    id: "BK-2024-0016",
    customer: {
      name: "Sophie Martin",
      email: "sophie@luxury-travel.com",
      phone: "+33 6 98 76 54 32",
      tier: "premium",
    },
    car: {
      name: "Model S Plaid",
      brand: "Tesla",
      image: "/cars/tesla-model-s.jpg",
    },
    dates: {
      start: "16 Jan 2024",
      end: "19 Jan 2024",
      duration: 3,
    },
    status: "confirmed",
    amount: 1350,
    paymentMethod: "Apple Pay",
    pickupLocation: "Nice - Hotel Negresco",
    avatarColor: "bg-gradient-to-br from-purple-600 to-pink-600",
  },
  {
    id: "BK-2024-0014",
    customer: {
      name: "Thomas Renault",
      email: "thomas.renault@finance.fr",
      phone: "+33 7 45 67 89 01",
      tier: "standard",
    },
    car: {
      name: "S 580 4MATIC",
      brand: "Mercedes-Benz",
      image: "/cars/mercedes-s-class.jpg",
    },
    dates: {
      start: "14 Jan 2024",
      end: "16 Jan 2024",
      duration: 2,
    },
    status: "completed",
    amount: 1600,
    paymentMethod: "**** 1289",
    pickupLocation: "Lyon - Part-Dieu",
    avatarColor: "bg-gradient-to-br from-green-600 to-emerald-600",
  },
  {
    id: "BK-2024-0017",
    customer: {
      name: "Camille Laurent",
      email: "camille@fashion-house.com",
      phone: "+33 6 23 45 67 89",
      tier: "vip",
    },
    car: {
      name: "DB12 Volante",
      brand: "Aston Martin",
      image: "/cars/aston-db12.jpg",
    },
    dates: {
      start: "20 Jan 2024",
      end: "25 Jan 2024",
      duration: 5,
    },
    status: "confirmed",
    amount: 9000,
    paymentMethod: "**** 7564",
    pickupLocation: "Cannes - Port Canto",
    avatarColor: "bg-gradient-to-br from-orange-600 to-red-600",
  },
];

// New notifications data
const notifications = [
  {
    id: 1,
    text: "Nouvelle réservation VIP confirmée - Aston Martin DB12",
    time: "Il y a 5 min",
    type: "booking",
    priority: "high",
  },
  {
    id: 2,
    text: "Maintenance terminée : Porsche 911 Turbo S prête à la location",
    time: "Il y a 1 heure",
    type: "maintenance",
    priority: "medium",
  },
  {
    id: 3,
    text: "Objectif mensuel atteint à 112% ! 🎉",
    time: "Il y a 2 heures",
    type: "revenue",
    priority: "high",
  },
  {
    id: 4,
    text: "3 nouveaux clients premium inscrits aujourd'hui",
    time: "Il y a 4 heures",
    type: "user",
    priority: "medium",
  },
  {
    id: 5,
    text: "Alerte : Retour en retard - Mercedes S-Class (BK-2024-0013)",
    time: "Il y a 30 min",
    type: "alert",
    priority: "high",
  },
];

// Revenue data for charts
const revenueData: RevenueData[] = [
  { month: "Jan", revenue: 125430, bookings: 42 },
  { month: "Fév", revenue: 142560, bookings: 48 },
  { month: "Mar", revenue: 168920, bookings: 56 },
  { month: "Avr", revenue: 154320, bookings: 51 },
  { month: "Mai", revenue: 189450, bookings: 63 },
  { month: "Juin", revenue: 210340, bookings: 70 },
  { month: "Juil", revenue: 245670, bookings: 82 },
];

// User data
const usersData: UserData[] = [
  {
    id: 1,
    name: "Alexandre Dubois",
    email: "alex.dubois@entreprise.fr",
    tier: "vip",
    joinDate: "2022-03-15",
    totalBookings: 12,
    totalSpent: 42800,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alexandre",
    isVerified: true,
  },
  {
    id: 2,
    name: "Sophie Martin",
    email: "sophie@luxury-travel.com",
    tier: "premium",
    joinDate: "2023-06-22",
    totalBookings: 8,
    totalSpent: 15600,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie",
    isVerified: true,
  },
  {
    id: 3,
    name: "Thomas Renault",
    email: "thomas.renault@finance.fr",
    tier: "standard",
    joinDate: "2024-01-05",
    totalBookings: 2,
    totalSpent: 3200,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Thomas",
    isVerified: true,
  },
  {
    id: 4,
    name: "Camille Laurent",
    email: "camille@fashion-house.com",
    tier: "vip",
    joinDate: "2021-11-30",
    totalBookings: 25,
    totalSpent: 112500,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Camille",
    isVerified: true,
  },
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case "available":
    case "confirmed":
      return <CheckCircle className="w-4 h-4" />;
    case "booked":
    case "pending":
      return <Clock className="w-4 h-4" />;
    case "active":
      return <Zap className="w-4 h-4" />;
    case "maintenance":
      return <Settings className="w-4 h-4" />;
    case "completed":
      return <CheckCircle className="w-4 h-4" />;
    case "cancelled":
      return <XCircle className="w-4 h-4" />;
    default:
      return <Clock className="w-4 h-4" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "available":
      return "bg-emerald-500/10 text-emerald-700 border-emerald-500/20";
    case "booked":
      return "bg-blue-500/10 text-blue-700 border-blue-500/20";
    case "active":
      return "bg-violet-500/10 text-violet-700 border-violet-500/20";
    case "maintenance":
      return "bg-amber-500/10 text-amber-700 border-amber-500/20";
    case "confirmed":
      return "bg-emerald-500/10 text-emerald-700 border-emerald-500/20";
    case "pending":
      return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20";
    case "completed":
      return "bg-slate-500/10 text-slate-700 border-slate-500/20";
    case "cancelled":
      return "bg-rose-500/10 text-rose-700 border-rose-500/20";
    default:
      return "bg-slate-500/10 text-slate-700 border-slate-500/20";
  }
};

const getTierColor = (tier: string) => {
  switch (tier) {
    case "vip":
      return "bg-gradient-to-r from-amber-500 to-orange-600";
    case "premium":
      return "bg-gradient-to-r from-purple-500 to-pink-600";
    case "standard":
      return "bg-gradient-to-r from-blue-500 to-cyan-600";
    default:
      return "bg-gradient-to-r from-slate-500 to-gray-600";
  }
};

// Animated card variants
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [timeOfDay, setTimeOfDay] = useState("");
  const [selectedCar, setSelectedCar] = useState<CarData | null>(null);
  const [showCarDetails, setShowCarDetails] = useState(false);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setTimeOfDay("matin");
    else if (hour < 18) setTimeOfDay("après-midi");
    else setTimeOfDay("soir");
  }, []);

  const tabs = [
    { id: "overview", label: "Tableau de Bord", icon: BarChart3 },
    { id: "cars", label: "Gestion Flotte", icon: Car },
    { id: "bookings", label: "Réservations", icon: Calendar },
    { id: "users", label: "Clients", icon: Users },
    { id: "analytics", label: "Analytics", icon: PieChart },
    { id: "settings", label: "Paramètres", icon: Settings },
  ];

  const topPerformingCars = [...carsData]
    .sort((a, b) => b.bookings - a.bookings)
    .slice(0, 3);

  const totalRevenue = revenueData.reduce((sum, month) => sum + month.revenue, 0);
  const avgBookingValue = totalRevenue / revenueData.reduce((sum, month) => sum + month.bookings, 0);

  const handleCarSelect = (car: CarData) => {
    setSelectedCar(car);
    setShowCarDetails(true);
  };

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5">
        {/* Enhanced Header with Real Branding */}
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 md:px-6 border-b border-slate-700/50">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2220%22 height=%2220%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cdefs%3E%3Cpattern id=%22grid%22 width=%2220%22 height=%2220%22 patternUnits=%22userSpaceOnUse%22%3E%3Cpath d=%22M 20 0 L 0 0 0 20%22 fill=%22none%22 stroke=%22%23222%22 stroke-width=%220.5%22/%3E%3C/pattern%3E%3C/defs%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22url%28%23grid%29%22/%3E%3C/svg%3E')] opacity-10"></div>
          
          <div className="relative max-w-7xl mx-auto">
            <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-amber-500/20 to-orange-600/20 border border-amber-500/30">
                    <Crown className="w-6 h-6 text-amber-400" />
                  </div>
                  <span className="text-sm font-medium bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm">
                    Dashboard Élite
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">
                    Bonjour {timeOfDay}, Admin
                  </h1>
                  <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    <span className="text-sm font-medium text-emerald-300">+12.5% ce mois</span>
                  </div>
                </div>
                <p className="text-slate-300 mt-2">
                  Gérez votre flotte de véhicules premium avec précision
                </p>
              </div>

              <div className="flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all border border-white/10"
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 rounded-full text-xs flex items-center justify-center font-bold">
                    {notifications.filter(n => n.priority === 'high').length}
                  </span>
                </motion.button>

                <div className="hidden md:flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm text-slate-300">Centre d'opérations</p>
                    <p className="text-sm font-semibold">Paris • Monaco • Nice</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 flex items-center justify-center font-bold">
                    AD
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color}`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className={`flex items-center gap-1 text-sm ${stat.trend === "up" ? "text-emerald-400" : "text-rose-400"}`}>
                      {stat.trend === "up" ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      {stat.change}
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-slate-300 mb-1">{stat.title}</p>
                  {stat.details && (
                    <p className="text-xs text-slate-400">{stat.details}</p>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
          {/* Enhanced Tabs with better UX */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-2 mb-8 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl p-2 shadow-sm"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <motion.button
                  key={tab.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-5 py-3 rounded-xl font-medium text-sm transition-all ${
                    activeTab === tab.id
                      ? "bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-lg shadow-slate-900/25"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-800/50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                  {tab.id === "bookings" && (
                    <span className="ml-1 px-1.5 py-0.5 text-xs rounded-full bg-rose-500 text-white">
                      3
                    </span>
                  )}
                </motion.button>
              );
            })}
          </motion.div>

          {/* Notifications Panel */}
          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mb-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl"
              >
                <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-rose-500/10">
                      <Bell className="w-5 h-5 text-rose-500" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white">Notifications</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {notifications.length} nouvelles notifications
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowNotifications(false)}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    <XCircle className="w-5 h-5 text-slate-400" />
                  </button>
                </div>
                <div className="p-4 space-y-2 max-h-96 overflow-y-auto">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`flex items-start gap-3 p-4 rounded-xl transition-colors ${
                        notification.priority === 'high'
                          ? 'bg-rose-50 dark:bg-rose-500/10 border border-rose-100 dark:border-rose-500/20'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <div className={`mt-1 w-2 h-2 rounded-full ${
                        notification.type === "booking"
                          ? "bg-blue-500"
                          : notification.type === "revenue"
                          ? "bg-emerald-500"
                          : notification.type === "user"
                          ? "bg-purple-500"
                          : "bg-rose-500"
                      }`} />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-900 dark:text-white">
                          {notification.text}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          {notification.time}
                        </p>
                      </div>
                      {notification.priority === 'high' && (
                        <span className="px-2 py-1 text-xs rounded-full bg-rose-500 text-white">
                          Urgent
                        </span>
                      )}
                    </div>
                  ))}
                </div>
                <div className="p-4 border-t border-slate-200 dark:border-slate-800">
                  <button className="w-full text-center text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white py-2">
                    Voir toutes les notifications
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Overview Tab - Enhanced with Real Data */}
          {activeTab === "overview" && (
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              {/* Performance Metrics */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-emerald-500" />
                      Performance Mensuelle
                    </CardTitle>
                    <CardDescription>
                      Revenus et réservations sur 7 mois
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 relative">
                      <div className="absolute inset-0 flex items-end justify-between px-8">
                        {revenueData.map((month, i) => (
                          <div key={month.month} className="flex flex-col items-center">
                            <div className="relative">
                              <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: `${(month.revenue / 250000) * 100}%` }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                className="w-6 bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-lg"
                              />
                              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
                                <span className="text-xs text-slate-500">{month.month}</span>
                                <div className="text-center mt-1">
                                  <p className="text-xs font-semibold">€{(month.revenue / 1000).toFixed(0)}k</p>
                                  <p className="text-xs text-slate-400">{month.bookings} rés.</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 h-px bg-slate-200 dark:bg-slate-800" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="w-5 h-5 text-blue-500" />
                      Objectifs du Mois
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Revenu (€200k)</span>
                        <span className="font-semibold">€{totalRevenue.toLocaleString()}</span>
                      </div>
                      <Progress value={(totalRevenue / 200000) * 100} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Nouveaux clients (50)</span>
                        <span className="font-semibold">42</span>
                      </div>
                      <Progress value={(42 / 50) * 100} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Taux d'occupation (85%)</span>
                        <span className="font-semibold">78%</span>
                      </div>
                      <Progress value={(78 / 85) * 100} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Top Cars Section */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-amber-500" />
                      <CardTitle>Véhicules les plus Performants</CardTitle>
                    </div>
                    <Button variant="ghost" size="sm" className="gap-1">
                      Voir tout <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {topPerformingCars.map((car, index) => (
                      <motion.div
                        key={car.id}
                        variants={cardVariants}
                        whileHover={{ y: -5 }}
                        onClick={() => handleCarSelect(car)}
                        className="group cursor-pointer border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:shadow-xl transition-all hover:border-slate-300 dark:hover:border-slate-700"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-14 h-14 rounded-xl ${car.imageColor} flex items-center justify-center`}>
                              <Car className="w-7 h-7 text-white" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="px-2 py-1 bg-amber-500/10 text-amber-700 dark:text-amber-400 text-xs rounded-full">
                                  TOP {index + 1}
                                </span>
                                <span className="text-xs text-slate-500">{car.year}</span>
                              </div>
                              <h4 className="font-bold text-lg mt-1">{car.brand} {car.name}</h4>
                              <p className="text-sm text-slate-500">{car.model}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-slate-900 dark:text-white">{car.pricePerDay}</p>
                            <p className="text-xs text-slate-500">par jour</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                              <span className="font-semibold">{car.rating}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4 text-blue-500" />
                              <span className="font-semibold">{car.bookings}</span>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(car.status)}`}>
                            {car.status === 'available' ? 'Disponible' : 
                             car.status === 'booked' ? 'Réservé' : 
                             car.status === 'maintenance' ? 'Maintenance' : 'Indisponible'}
                          </span>
                        </div>
                        
                        <div className="flex flex-wrap gap-2 mb-4">
                          {car.features.slice(0, 2).map((feature, i) => (
                            <span key={i} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-xs rounded-md">
                              {feature}
                            </span>
                          ))}
                          {car.features.length > 2 && (
                            <span className="px-2 py-1 text-xs text-slate-500">
                              +{car.features.length - 2}
                            </span>
                          )}
                        </div>
                        
                        <div className="flex items-center justify-between text-sm text-slate-500">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            <span>{car.location}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-slate-400">Prochaine dispo:</span>
                            <span className="font-medium">{car.nextAvailable}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Real-time Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="w-5 h-5 text-blue-500" />
                      Activité en Temps Réel
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {bookingsData.slice(0, 3).map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                        <div className="flex items-center gap-3">
                          <div className={`w-12 h-12 rounded-full ${booking.avatarColor} flex items-center justify-center text-white font-bold`}>
                            {booking.customer.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium text-slate-900 dark:text-white">{booking.customer.name}</p>
                            <p className="text-sm text-slate-500">{booking.car.brand} {booking.car.name}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg">€{booking.amount}</p>
                          <p className="text-sm text-slate-500">{booking.dates.duration} jours</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-emerald-500" />
                      Sécurité & Conformité
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-emerald-500/10">
                          <CheckCircle className="w-5 h-5 text-emerald-500" />
                        </div>
                        <div>
                          <p className="font-medium">Véhicules assurés</p>
                          <p className="text-sm text-slate-500">Tous couverts</p>
                        </div>
                      </div>
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold">100%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-blue-500/10">
                          <CreditCard className="w-5 h-5 text-blue-500" />
                        </div>
                        <div>
                          <p className="font-medium">Paiements sécurisés</p>
                          <p className="text-sm text-slate-500">0 fraude ce mois</p>
                        </div>
                      </div>
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold">100%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-amber-500/10">
                          <FileText className="w-5 h-5 text-amber-500" />
                        </div>
                        <div>
                          <p className="font-medium">Documents à jour</p>
                          <p className="text-sm text-slate-500">3 à vérifier</p>
                        </div>
                      </div>
                      <span className="text-amber-600 dark:text-amber-400 font-semibold">92%</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          )}

          {/* Cars Management Tab - Enhanced */}
          {activeTab === "cars" && (
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Gestion de la Flotte</h2>
                  <p className="text-slate-500 dark:text-slate-400">
                    {carsData.length} véhicules premium • {carsData.filter(c => c.status === 'available').length} disponibles
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <Input
                      placeholder="Rechercher un véhicule..."
                      className="pl-10 w-64"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Select defaultValue="all">
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Filtrer par statut" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les statuts</SelectItem>
                      <SelectItem value="available">Disponible</SelectItem>
                      <SelectItem value="booked">Réservé</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Ajouter un véhicule
                  </Button>
                </div>
              </div>

              {/* Fleet Overview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-slate-500">Valeur totale</p>
                        <p className="text-2xl font-bold mt-1">€1.8M</p>
                      </div>
                      <div className="p-3 rounded-lg bg-emerald-500/10">
                        <DollarSign className="w-6 h-6 text-emerald-500" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-slate-500">Taux d'occupation</p>
                        <p className="text-2xl font-bold mt-1">78%</p>
                      </div>
                      <div className="p-3 rounded-lg bg-blue-500/10">
                        <BarChart3 className="w-6 h-6 text-blue-500" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-slate-500">Revenu moyen/jour</p>
                        <p className="text-2xl font-bold mt-1">€1,412</p>
                      </div>
                      <div className="p-3 rounded-lg bg-purple-500/10">
                        <TrendingUp className="w-6 h-6 text-purple-500" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-slate-500">Maintenance</p>
                        <p className="text-2xl font-bold mt-1">8</p>
                      </div>
                      <div className="p-3 rounded-lg bg-amber-500/10">
                        <Settings className="w-6 h-6 text-amber-500" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Cars Grid View */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Véhicules</CardTitle>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Filter className="w-4 h-4 mr-2" />
                        Filtrer
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Exporter
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {carsData.map((car) => (
                      <motion.div
                        key={car.id}
                        whileHover={{ y: -4 }}
                        className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-lg transition-all"
                      >
                        <div className={`h-40 ${car.imageColor} relative`}>
                          <div className="absolute top-4 right-4">
                            <Badge className={getStatusColor(car.status)}>
                              {car.status === 'available' ? 'Disponible' : 
                               car.status === 'booked' ? 'Réservé' : 'Maintenance'}
                            </Badge>
                          </div>
                          <div className="absolute bottom-4 left-4 text-white">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-2xl font-bold">{car.brand}</span>
                              <span className="text-lg opacity-90">{car.name}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {car.year}
                              </span>
                              <span className="flex items-center gap-1">
                                <Fuel className="w-4 h-4" />
                                {car.fuelType === 'electric' ? 'Électrique' : 
                                 car.fuelType === 'hybrid' ? 'Hybride' : 'Essence'}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <p className="text-2xl font-bold text-slate-900 dark:text-white">{car.pricePerDay}</p>
                              <p className="text-sm text-slate-500">Valeur: €{car.price.toLocaleString()}</p>
                            </div>
                            <div className="text-right">
                              <div className="flex items-center gap-1 mb-1">
                                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                                <span className="font-semibold">{car.rating}</span>
                              </div>
                              <p className="text-sm text-slate-500">{car.bookings} locations</p>
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap gap-2 mb-4">
                            {car.features.slice(0, 3).map((feature, i) => (
                              <Badge key={i} variant="secondary" className="text-xs">
                                {feature}
                              </Badge>
                            ))}
                          </div>
                          
                          <div className="flex items-center justify-between text-sm text-slate-500 mb-4">
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4" />
                              <span>{car.location}</span>
                            </div>
                            <span>Dispo: {car.nextAvailable}</span>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" className="flex-1 gap-2">
                              <Eye className="w-4 h-4" />
                              Détails
                            </Button>
                            <Button variant="outline" size="sm" className="flex-1 gap-2">
                              <Edit2 className="w-4 h-4" />
                              Modifier
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Bookings Tab - Enhanced */}
          {activeTab === "bookings" && (
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Gestion des Réservations</h2>
                  <p className="text-slate-500 dark:text-slate-400">
                    24 réservations actives • 12 retours aujourd'hui
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Select defaultValue="all">
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Filtrer par statut" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les statuts</SelectItem>
                      <SelectItem value="active">Actives</SelectItem>
                      <SelectItem value="pending">En attente</SelectItem>
                      <SelectItem value="confirmed">Confirmées</SelectItem>
                      <SelectItem value="completed">Terminées</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Nouvelle réservation
                  </Button>
                </div>
              </div>

              {/* Booking Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { label: "Confirmées", value: "32", color: "emerald", icon: CheckCircle },
                  { label: "En cours", value: "24", color: "blue", icon: Clock },
                  { label: "En attente", value: "12", color: "amber", icon: AlertTriangle },
                  { label: "Terminées", value: "156", color: "slate", icon: Award },
                ].map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <Card key={i}>
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-2xl font-bold">{stat.value}</p>
                            <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
                          </div>
                          <div className={`p-3 rounded-lg bg-${stat.color}-500/10`}>
                            <Icon className={`w-6 h-6 text-${stat.color}-500`} />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Bookings Table */}
              <Card>
                <CardHeader>
                  <CardTitle>Réservations Récentes</CardTitle>
                  <CardDescription>
                    Les 12 dernières réservations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800">
                          <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">ID</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Client</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Véhicule</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Dates</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Statut</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Montant</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookingsData.map((booking) => (
                          <tr key={booking.id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                            <td className="py-4 px-4">
                              <span className="font-mono text-sm font-medium">{booking.id}</span>
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-3">
                                <Avatar>
                                  <div className={`w-10 h-10 rounded-full ${booking.avatarColor} flex items-center justify-center text-white font-bold`}>
                                    {booking.customer.name.charAt(0)}
                                  </div>
                                </Avatar>
                                <div>
                                  <p className="font-medium">{booking.customer.name}</p>
                                  <p className="text-sm text-slate-500">{booking.customer.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <div className="font-medium">{booking.car.brand} {booking.car.name}</div>
                            </td>
                            <td className="py-4 px-4">
                              <div>
                                <div className="font-medium">{booking.dates.start} → {booking.dates.end}</div>
                                <div className="text-sm text-slate-500">{booking.dates.duration} jours</div>
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <Badge className={getStatusColor(booking.status)}>
                                {getStatusIcon(booking.status)}
                                {booking.status === 'active' ? 'En cours' :
                                 booking.status === 'confirmed' ? 'Confirmée' :
                                 booking.status === 'completed' ? 'Terminée' : 'Annulée'}
                              </Badge>
                            </td>
                            <td className="py-4 px-4">
                              <div className="font-bold">€{booking.amount}</div>
                              <div className="text-sm text-slate-500">{booking.paymentMethod}</div>
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-2">
                                <Button size="sm" variant="ghost">
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button size="sm" variant="ghost">
                                  <Edit2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Analytics Tab - Enhanced */}
          {activeTab === "analytics" && (
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Analytics & Insights</h2>
                  <p className="text-slate-500 dark:text-slate-400">
                    Données et analyses pour optimiser votre business
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Select defaultValue="30days">
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Période" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7days">7 derniers jours</SelectItem>
                      <SelectItem value="30days">30 derniers jours</SelectItem>
                      <SelectItem value="90days">90 derniers jours</SelectItem>
                      <SelectItem value="ytd">Année en cours</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button className="gap-2">
                    <Download className="w-4 h-4" />
                    Exporter rapport
                  </Button>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {[
                  { label: "CLV Moyen", value: "€42,800", change: "+18%", color: "purple" },
                  { label: "Taux de Fidélité", value: "92%", change: "+5%", color: "emerald" },
                  { label: "Utilisation Flotte", value: "78%", change: "+12%", color: "blue" },
                  { label: "Satisfaction", value: "4.8/5", change: "+0.2", color: "amber" },
                ].map((metric, i) => (
                  <Card key={i}>
                    <CardContent className="pt-6">
                      <div className="space-y-2">
                        <p className="text-sm text-slate-500">{metric.label}</p>
                        <div className="flex items-end justify-between">
                          <p className="text-2xl font-bold">{metric.value}</p>
                          <span className={`text-sm font-medium text-${metric.color}-600 dark:text-${metric.color}-400`}>
                            {metric.change}
                          </span>
                        </div>
                        <Progress value={metric.label === "Satisfaction" ? 96 : 78} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Revenue Distribution */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Répartition des Revenus</CardTitle>
                    <CardDescription>Par type de véhicule</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { label: "Supercars", value: 45, color: "from-red-500 to-rose-600", amount: "€562k" },
                        { label: "Luxury Sedans", value: 30, color: "from-blue-500 to-cyan-600", amount: "€376k" },
                        { label: "SUVs Premium", value: 15, color: "from-emerald-500 to-teal-600", amount: "€188k" },
                        { label: "Électriques", value: 10, color: "from-purple-500 to-pink-600", amount: "€125k" },
                      ].map((item, i) => (
                        <div key={i}>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="font-medium">{item.label}</span>
                            <span className="font-semibold">{item.amount} ({item.value}%)</span>
                          </div>
                          <div className="h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${item.value}%` }}
                              transition={{ delay: i * 0.1, duration: 0.5 }}
                              className={`h-full bg-gradient-to-r ${item.color}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Performances Régionales</CardTitle>
                    <CardDescription>Revenus par localisation</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { location: "Paris & Île-de-France", revenue: "€845k", bookings: 342, growth: "+24%" },
                        { location: "Côte d'Azur", revenue: "€612k", bookings: 198, growth: "+18%" },
                        { location: "Lyon & Région", revenue: "€289k", bookings: 124, growth: "+12%" },
                        { location: "International", revenue: "€156k", bookings: 48, growth: "+32%" },
                      ].map((region, i) => (
                        <div key={i} className="flex items-center justify-between p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center">
                              <MapPin className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <p className="font-medium">{region.location}</p>
                              <p className="text-sm text-slate-500">{region.bookings} réservations</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold">{region.revenue}</p>
                            <p className="text-sm text-emerald-600 dark:text-emerald-400">{region.growth}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Customer Insights */}
              <Card>
                <CardHeader>
                  <CardTitle>Insights Clients</CardTitle>
                  <CardDescription>Comportement et préférences</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-lg">Segment Clients</h4>
                      {[
                        { segment: "VIP", count: "42", revenue: "68%" },
                        { segment: "Affaires", count: "156", revenue: "22%" },
                        { segment: "Loisirs", count: "78", revenue: "10%" },
                      ].map((segment, i) => (
                        <div key={i} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-3 h-3 rounded-full ${
                              i === 0 ? 'bg-amber-500' : i === 1 ? 'bg-blue-500' : 'bg-purple-500'
                            }`} />
                            <span>{segment.segment}</span>
                          </div>
                          <div className="text-right">
                            <span className="font-medium">{segment.count} clients</span>
                            <div className="text-sm text-slate-500">{segment.revenue} du revenu</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-semibold text-lg">Préférences</h4>
                      {[
                        { preference: "Livraison sur place", percentage: 85 },
                        { preference: "Assurance premium", percentage: 72 },
                        { preference: "Conciergerie", percentage: 64 },
                        { preference: "Options sportives", percentage: 58 },
                      ].map((pref, i) => (
                        <div key={i}>
                          <div className="flex justify-between text-sm mb-1">
                            <span>{pref.preference}</span>
                            <span className="font-medium">{pref.percentage}%</span>
                          </div>
                          <Progress value={pref.percentage} className="h-2" />
                        </div>
                      ))}
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-semibold text-lg">Retours Clients</h4>
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <div className="text-5xl font-bold text-emerald-600 dark:text-emerald-400">4.8</div>
                          <div className="flex items-center justify-center">
                            {[1,2,3,4,5].map((i) => (
                              <Star key={i} className="w-5 h-5 text-amber-500 fill-amber-500" />
                            ))}
                          </div>
                          <p className="text-sm text-slate-500 mt-2">Note moyenne</p>
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                              <div className="h-full bg-emerald-500 w-4/5"></div>
                            </div>
                            <span className="text-sm font-medium">4-5★</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                              <div className="h-full bg-blue-500 w-1/8"></div>
                            </div>
                            <span className="text-sm font-medium">3★</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                              <div className="h-full bg-amber-500 w-1/12"></div>
                            </div>
                            <span className="text-sm font-medium">2★</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>

        {/* Car Details Modal */}
        <AnimatePresence>
          {showCarDetails && selectedCar && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
              onClick={() => setShowCarDetails(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className={`h-48 ${selectedCar.imageColor} relative`}>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <div className="text-3xl font-bold">{selectedCar.brand}</div>
                    <div className="text-2xl opacity-90">{selectedCar.name}</div>
                  </div>
                  <button
                    onClick={() => setShowCarDetails(false)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white"
                  >
                    <XCircle className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-bold mb-4">Informations du Véhicule</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Modèle</span>
                          <span className="font-medium">{selectedCar.model}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Année</span>
                          <span className="font-medium">{selectedCar.year}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Carburant</span>
                          <span className="font-medium">
                            {selectedCar.fuelType === 'electric' ? 'Électrique' : 
                             selectedCar.fuelType === 'hybrid' ? 'Hybride' : 'Essence'}
                          </span>
                        </div>
                        <div className="flex justify between">
                          <span className="text-slate-500">Localisation</span>
                          <span className="font-medium">{selectedCar.location}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-bold mb-4">Statistiques</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Nombre de locations</span>
                          <span className="font-medium">{selectedCar.bookings}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Note moyenne</span>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                            <span className="font-medium">{selectedCar.rating}</span>
                          </div>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Tarif journalier</span>
                          <span className="font-bold text-lg">{selectedCar.pricePerDay}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Valeur</span>
                          <span className="font-medium">€{selectedCar.price.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <h3 className="text-lg font-bold mb-4">Équipements</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedCar.features.map((feature, i) => (
                        <Badge key={i} variant="secondary">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mt-8 flex justify-end gap-3">
                    <Button variant="outline" onClick={() => setShowCarDetails(false)}>
                      Fermer
                    </Button>
                    <Button className="gap-2">
                      <Edit2 className="w-4 h-4" />
                      Modifier le véhicule
                    </Button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Action Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-2xl shadow-slate-900/40 flex items-center justify-center z-50 border border-white/10"
        >
          <Plus className="w-6 h-6" />
        </motion.button>
      </div>
    </MainLayout>
  );
};