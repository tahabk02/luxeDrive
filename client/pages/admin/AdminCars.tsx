import { useState, useMemo } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import {
  Car,
  Plus,
  Edit2,
  Trash2,
  Search,
  ChevronDown,
  X,
  Check,
  AlertCircle,
  Filter,
  Download,
  Eye,
  EyeOff,
  BarChart3,
  TrendingUp,
  Zap,
  DollarSign,
  Users,
  MapPin,
  Fuel,
  Gauge,
  Armchair,
  Star,
  Calendar,
  Settings2,
  Copy,
  FileText,
  Grid,
  List as ListIcon,
  SortAsc,
  AlertTriangle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

interface Car {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  status: "available" | "booked" | "maintenance";
  image: string;
  category: string;
  fuelType: "electric" | "hybrid" | "gasoline";
  horsepower: number;
  transmission: string;
  seats: number;
  location: string;
  features: string[];
  rating: number;
  bookings: number;
  mileage?: number;
  licensePlate?: string;
  insurance?: string;
  description?: string;
}

interface FormData {
  name: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  status: "available" | "booked" | "maintenance";
  category: string;
  fuelType: "electric" | "hybrid" | "gasoline";
  horsepower: number;
  transmission: string;
  seats: number;
  location: string;
  features: string;
  mileage?: number;
  licensePlate?: string;
  insurance?: string;
  description?: string;
  image?: string;
}

const initialFormData: FormData = {
  name: "",
  brand: "",
  model: "",
  year: new Date().getFullYear(),
  price: 0,
  status: "available",
  category: "luxury",
  fuelType: "gasoline",
  horsepower: 0,
  transmission: "automatic",
  seats: 5,
  location: "",
  features: "",
  description: "",
  image: "",
};

// Mock data with high-quality car images
const mockCars: Car[] = [
  {
    id: "1",
    name: "911 Turbo S",
    brand: "Porsche",
    model: "992",
    year: 2024,
    price: 1200,
    status: "available",
    image:
      "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=600&h=400&fit=crop&q=80",
    category: "sport",
    fuelType: "gasoline",
    horsepower: 640,
    transmission: "automatic",
    seats: 4,
    location: "Paris",
    features: ["PDK", "Sport Chrono", "Ceramic Brakes"],
    rating: 4.9,
    bookings: 45,
    mileage: 12500,
    licensePlate: "75-ABC-911",
    insurance: "Premium Plus",
    description:
      "Porsche 911 Turbo S 2024 - Superbe coupé sport haute performance avec 640 chevaux. Technologie PDK, sièges chauffants cuir, système audio premium. État impeccable, peu kilométré. Loyer journalier : 1200€.",
  },
  {
    id: "2",
    name: "Model S Plaid",
    brand: "Tesla",
    model: "S",
    year: 2023,
    price: 450,
    status: "booked",
    image:
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&h=400&fit=crop&q=80",
    category: "electric",
    fuelType: "electric",
    horsepower: 1020,
    transmission: "automatic",
    seats: 5,
    location: "Lyon",
    features: ["Plaid", "Autopilot", "22 Speakers"],
    rating: 4.8,
    bookings: 62,
    mileage: 8900,
    licensePlate: "69-XYZ-TESLA",
    insurance: "Premium Plus",
    description:
      "Tesla Model S Plaid 2023 - Berline électrique révolutionnaire avec 1020 chevaux. Accélération 0-100km/h en 1.99s, autonomie 660km. Autopilot complet, écran tactile, climatisation tri-zone.",
  },
  {
    id: "3",
    name: "S 580 4MATIC",
    brand: "Mercedes-Benz",
    model: "W223",
    year: 2024,
    price: 800,
    status: "maintenance",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&h=400&fit=crop&q=80",
    category: "luxury",
    fuelType: "gasoline",
    horsepower: 496,
    transmission: "automatic",
    seats: 5,
    location: "Nice",
    features: ["AIRMATIC", "Panoramic Roof", "Burmester Sound"],
    rating: 4.7,
    bookings: 38,
    mileage: 15300,
    licensePlate: "06-DEF-580",
    insurance: "Luxury",
    description:
      "Mercedes-Benz S 580 4MATIC 2024 - Berline de luxe ultime avec 496 chevaux. Suspension pneumatique AIRMATIC, toit panoramique ouvrant, système sonore Burmester 4D. Cuir chauffant, massage lombaire, connectivité totale.",
  },
  {
    id: "4",
    name: "Huracán Spyder",
    brand: "Lamborghini",
    model: "EVO",
    year: 2023,
    price: 2500,
    status: "available",
    image:
      "https://images.unsplash.com/photo-1567818735868-e71b99932e29?w=600&h=400&fit=crop&q=80",
    category: "exotic",
    fuelType: "gasoline",
    horsepower: 640,
    transmission: "automatic",
    seats: 2,
    location: "Monaco",
    features: ["ALA 2.0", "LDVI", "Carbon Package"],
    rating: 4.9,
    bookings: 28,
    mileage: 5200,
    licensePlate: "MC-001-HUR",
    insurance: "Exotic",
    description:
      "Lamborghini Huracán Spyder EVO 2023 - Supercar convertible italienne de prestige avec 640 chevaux. Système ALA 2.0 aérodynamique adaptatif, châssis carbone, transmission Steptronique. Toit convertible, climatisation tri-zone, sièges sport cuir Alcantara.",
  },
  {
    id: "5",
    name: "DB12 Volante",
    brand: "Aston Martin",
    model: "DB12",
    year: 2024,
    price: 1800,
    status: "available",
    image:
      "https://images.unsplash.com/photo-1555212697-194d092e3b8f?w=600&h=400&fit=crop&q=80",
    category: "luxury",
    fuelType: "gasoline",
    horsepower: 680,
    transmission: "automatic",
    seats: 4,
    location: "Cannes",
    features: ["V8 Twin-Turbo", "Convertible", "Bowers & Wilkins"],
    rating: 4.8,
    bookings: 35,
    mileage: 6800,
    licensePlate: "06-GHI-DB12",
    insurance: "Luxury",
    description:
      "Aston Martin DB12 Volante 2024 - Chef-d'œuvre britannique avec moteur V8 biturbo 680 chevaux. Toit convertible électrique, intérieur cuir full grain, écran OLED panoramique. Suspension adaptative, système audio Bowers & Wilkins surround, climatisation quadri-zone.",
  },
  {
    id: "6",
    name: "Bugatti Chiron",
    brand: "Bugatti",
    model: "Chiron",
    year: 2023,
    price: 5000,
    status: "available",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop&q=80",
    category: "exotic",
    fuelType: "gasoline",
    horsepower: 1500,
    transmission: "automatic",
    seats: 2,
    location: "Paris",
    features: ["Quad Turbo", "Top Speed 490km/h", "Carbon Fiber"],
    rating: 5.0,
    bookings: 12,
    mileage: 2100,
    licensePlate: "75-JKL-CHIRON",
    insurance: "Exotic Elite",
    description:
      "Bugatti Chiron 2023 - Hypervoiture légendaire avec moteur Quad-Turbo W16 1500 chevaux. Vitesse maximale 490km/h, carrosserie carbone-titane ultra-légère. Intérieur cuir Hermès, sièges chauffants massage, climatisation bi-zone, système audio Burmester.",
  },
  {
    id: "7",
    name: "Range Rover Sport",
    brand: "Range Rover",
    model: "Sport",
    year: 2024,
    price: 950,
    status: "available",
    image:
      "https://images.unsplash.com/photo-1606611013016-969c19d24e38?w=600&h=400&fit=crop&q=80",
    category: "suv",
    fuelType: "hybrid",
    horsepower: 404,
    transmission: "automatic",
    seats: 5,
    location: "Lyon",
    features: ["Dynamic Suspension", "All-Terrain", "Panoramic Roof"],
    rating: 4.6,
    bookings: 41,
    mileage: 9100,
    licensePlate: "69-MNO-RR",
    insurance: "Premium",
    description:
      'Range Rover Sport 2024 - SUV haut de gamme avec moteur hybride 404 chevaux. Transmission tout-terrain, suspension dynamique adaptative. Cuir nappa premium, toit panoramique ouvrant, écran tactile 15.3", système audio premium Meridian, climatisation tri-zone.',
  },
  {
    id: "8",
    name: "BMW M8 Coupe",
    brand: "BMW",
    model: "M8",
    year: 2024,
    price: 1400,
    status: "available",
    image:
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&h=400&fit=crop&q=80",
    category: "sport",
    fuelType: "gasoline",
    horsepower: 625,
    transmission: "automatic",
    seats: 4,
    location: "Nice",
    features: ["M Sport Package", "Launch Control", "Carbon Trim"],
    rating: 4.7,
    bookings: 39,
    mileage: 11200,
    licensePlate: "06-PQR-M8",
    insurance: "Premium Plus",
    description:
      "BMW M8 Coupe 2024 - Coupé sport de prestige avec moteur biturbo 625 chevaux. Pack M Sport, suspension adaptative, freins carbocéramiques. Cuir merino chauffant massage, sièges sports, écran OLED dual, système audio Harman Kardon.",
  },
];

export default function AdminCars() {
  const [cars, setCars] = useState<Car[]>(mockCars);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("name");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [showConfirmDelete, setShowConfirmDelete] = useState<string | null>(
    null,
  );
  const [selectedCars, setSelectedCars] = useState<Set<string>>(new Set());

  // Filter and sort cars
  const filteredCars = useMemo(() => {
    let result = cars.filter((car) => {
      const matchesSearch =
        car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        car.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        car.model.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus =
        selectedStatus === "all" || car.status === selectedStatus;
      const matchesCategory =
        selectedCategory === "all" || car.category === selectedCategory;
      return matchesSearch && matchesStatus && matchesCategory;
    });

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case "price_asc":
          return a.price - b.price;
        case "price_desc":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "bookings":
          return b.bookings - a.bookings;
        case "year":
          return b.year - a.year;
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return result;
  }, [cars, searchQuery, selectedStatus, selectedCategory, sortBy]);

  // Statistics
  const stats = useMemo(() => {
    return {
      totalCars: cars.length,
      available: cars.filter((c) => c.status === "available").length,
      booked: cars.filter((c) => c.status === "booked").length,
      maintenance: cars.filter((c) => c.status === "maintenance").length,
      totalValue: cars.reduce((sum, c) => sum + c.price * 30, 0),
      avgRating: (
        cars.reduce((sum, c) => sum + c.rating, 0) / cars.length
      ).toFixed(1),
      totalBookings: cars.reduce((sum, c) => sum + c.bookings, 0),
    };
  }, [cars]);

  // Handle form change
  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "price" ||
        name === "year" ||
        name === "horsepower" ||
        name === "seats" ||
        name === "mileage"
          ? parseInt(value)
          : value,
    }));
  };

  // Handle add car
  const handleAddCar = () => {
    if (!formData.name || !formData.brand || !formData.model) {
      toast.error("Veuillez remplir tous les champs obligatoires");
      return;
    }

    if (editingId) {
      setCars((prev) =>
        prev.map((car) =>
          car.id === editingId
            ? {
                ...car,
                ...formData,
                features: formData.features.split(",").map((f) => f.trim()),
                image:
                  formData.image ||
                  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop&q=80",
              }
            : car,
        ),
      );
      toast.success("Voiture mise à jour avec succès");
    } else {
      const newCar: Car = {
        id: Date.now().toString(),
        ...formData,
        image:
          formData.image ||
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop&q=80",
        features: formData.features.split(",").map((f) => f.trim()),
        rating: 4.5,
        bookings: 0,
      };
      setCars((prev) => [newCar, ...prev]);
      toast.success("Voiture ajoutée avec succès");
    }

    setShowModal(false);
    setFormData(initialFormData);
    setEditingId(null);
  };

  // Handle edit car
  const handleEditCar = (car: Car) => {
    setFormData({
      name: car.name,
      brand: car.brand,
      model: car.model,
      year: car.year,
      price: car.price,
      status: car.status,
      category: car.category,
      fuelType: car.fuelType,
      horsepower: car.horsepower,
      transmission: car.transmission,
      seats: car.seats,
      location: car.location,
      features: car.features.join(", "),
      mileage: car.mileage,
      licensePlate: car.licensePlate,
      insurance: car.insurance,
      description: car.description || "",
      image: car.image || "",
    });
    setEditingId(car.id);
    setShowModal(true);
  };

  // Handle delete car
  const handleDeleteCar = (id: string) => {
    setCars((prev) => prev.filter((car) => car.id !== id));
    toast.success("Voiture supprimée avec succès");
    setShowConfirmDelete(null);
  };

  // Handle close modal
  const handleCloseModal = () => {
    setShowModal(false);
    setFormData(initialFormData);
    setEditingId(null);
  };

  // Handle select car
  const toggleSelectCar = (id: string) => {
    const newSelected = new Set(selectedCars);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedCars(newSelected);
  };

  const getStatusColor = (status: string) => {
    const colors = {
      available: "bg-emerald-100 text-emerald-700 border-emerald-300",
      booked: "bg-blue-100 text-blue-700 border-blue-300",
      maintenance: "bg-amber-100 text-amber-700 border-amber-300",
    };
    return colors[status as keyof typeof colors] || colors.available;
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      sport: "bg-red-100 text-red-700",
      luxury: "bg-purple-100 text-purple-700",
      electric: "bg-green-100 text-green-700",
      suv: "bg-blue-100 text-blue-700",
      exotic: "bg-pink-100 text-pink-700",
      family: "bg-indigo-100 text-indigo-700",
    };
    return colors[category] || colors.family;
  };

  return (
    <MainLayout>
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <div className="flex items-center justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="p-3 bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl">
                  <Car className="w-8 h-8" />
                </div>
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                  Gestion Avancée des Voitures
                </h1>
              </div>
              <p className="text-slate-400">
                Gérez complètement votre flotte de véhicules de luxe
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setFormData(initialFormData);
                setEditingId(null);
                setShowModal(true);
              }}
              className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-amber-500/25 flex items-center gap-2 whitespace-nowrap h-fit"
            >
              <Plus className="w-5 h-5" />
              Ajouter une voiture
            </motion.button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                label: "Total",
                value: stats.totalCars,
                icon: Car,
                color: "from-blue-500 to-cyan-500",
              },
              {
                label: "Disponibles",
                value: stats.available,
                icon: Check,
                color: "from-emerald-500 to-teal-500",
              },
              {
                label: "Réservées",
                value: stats.booked,
                icon: Calendar,
                color: "from-violet-500 to-purple-500",
              },
              {
                label: "Maintenance",
                value: stats.maintenance,
                icon: Zap,
                color: "from-orange-500 to-red-500",
              },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`bg-gradient-to-r ${stat.color} rounded-xl p-4 text-white shadow-lg`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-90">{stat.label}</p>
                      <p className="text-3xl font-bold">{stat.value}</p>
                    </div>
                    <Icon className="w-8 h-8 opacity-80" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Advanced Filters & Controls */}
      <div className="border-b border-slate-200 dark:border-slate-800 sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur">
        <div className="container px-4 md:px-6 py-6 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher par nom, marque, modèle..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all"
              />
            </div>

            {/* View Mode Toggle */}
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode("grid")}
                className={`px-4 py-3 rounded-xl flex items-center gap-2 transition-all ${
                  viewMode === "grid"
                    ? "bg-amber-500 text-white"
                    : "border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`px-4 py-3 rounded-xl flex items-center gap-2 transition-all ${
                  viewMode === "list"
                    ? "bg-amber-500 text-white"
                    : "border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                <ListIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-3">
            {/* Filters */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            >
              <option value="all">Tous les statuts</option>
              <option value="available">Disponibles</option>
              <option value="booked">Réservées</option>
              <option value="maintenance">En maintenance</option>
            </select>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            >
              <option value="all">Toutes les catégories</option>
              <option value="sport">Sport</option>
              <option value="luxury">Luxe</option>
              <option value="electric">Électrique</option>
              <option value="suv">SUV</option>
              <option value="exotic">Exotique</option>
              <option value="family">Familiale</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            >
              <option value="name">Nom (A-Z)</option>
              <option value="price_asc">Prix (croissant)</option>
              <option value="price_desc">Prix (décroissant)</option>
              <option value="rating">Note (élevée)</option>
              <option value="bookings">Réservations</option>
              <option value="year">Année (récent)</option>
            </select>

            <button className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 whitespace-nowrap">
              <Download className="w-4 h-4" />
              Exporter
            </button>
          </div>

          {selectedCars.size > 0 && (
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-3 flex items-center justify-between">
              <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
                {selectedCars.size} voiture(s) sélectionnée(s)
              </span>
              <button
                onClick={() => setSelectedCars(new Set())}
                className="text-sm px-3 py-1 rounded-lg bg-blue-200 dark:bg-blue-800 text-blue-900 dark:text-blue-100 hover:bg-blue-300 dark:hover:bg-blue-700"
              >
                Désélectionner
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Cars Display */}
      <div className="container px-4 md:px-6 py-8">
        {filteredCars.length > 0 ? (
          <>
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCars.map((car, index) => (
                  <motion.div
                    key={car.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-xl transition-all group"
                  >
                    {/* Car Image */}
                    <div className="relative h-48 overflow-hidden bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800">
                      <img
                        src={car.image}
                        alt={car.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

                      {/* Status Badge */}
                      <div className="absolute top-4 right-4 z-10 flex gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(car.status)}`}
                        >
                          {car.status === "available"
                            ? "✓ Libre"
                            : car.status === "booked"
                              ? "📅 Réservée"
                              : "⚠️ Maintenance"}
                        </span>
                      </div>

                      {/* Rating */}
                      <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-white/90 px-3 py-1 rounded-lg">
                        <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                        <span className="font-bold text-sm">{car.rating}</span>
                      </div>

                      {/* Checkbox */}
                      <input
                        type="checkbox"
                        checked={selectedCars.has(car.id)}
                        onChange={() => toggleSelectCar(car.id)}
                        className="absolute top-4 left-4 w-5 h-5 rounded cursor-pointer"
                      />
                    </div>

                    {/* Car Info */}
                    <div className="p-5">
                      <div className="mb-3">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                          {car.name}
                        </h3>
                        <p className="text-sm text-slate-500">
                          {car.brand} {car.model} • {car.year}
                        </p>
                      </div>

                      {/* Price */}
                      <div className="mb-4 text-2xl font-bold text-amber-600 dark:text-amber-400">
                        €{car.price}
                        <span className="text-sm text-slate-500">/jour</span>
                      </div>

                      {/* Quick Stats */}
                      <div className="grid grid-cols-2 gap-3 mb-4 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                        <div className="flex items-center gap-2 text-sm">
                          <Gauge className="w-4 h-4 text-blue-500" />
                          <span className="font-semibold">
                            {car.horsepower} ch
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Armchair className="w-4 h-4 text-purple-500" />
                          <span className="font-semibold">{car.seats}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Fuel className="w-4 h-4 text-green-500" />
                          <span className="font-semibold capitalize text-xs">
                            {car.fuelType === "electric"
                              ? "⚡"
                              : car.fuelType === "hybrid"
                                ? "🔄"
                                : "🛢️"}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Users className="w-4 h-4 text-red-500" />
                          <span className="font-semibold">{car.bookings}</span>
                        </div>
                      </div>

                      {/* Features */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {car.features.slice(0, 2).map((feature, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-xs rounded-md"
                          >
                            {feature}
                          </span>
                        ))}
                        {car.features.length > 2 && (
                          <span className="px-2 py-1 text-xs text-slate-500">
                            +{car.features.length - 2}
                          </span>
                        )}
                      </div>

                      {/* Description */}
                      {car.description && (
                        <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                          <p className="text-sm text-slate-700 dark:text-slate-300 line-clamp-3">
                            {car.description}
                          </p>
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex gap-2">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleEditCar(car)}
                          className="flex-1 px-3 py-2.5 rounded-lg border border-blue-300 text-blue-700 dark:text-blue-400 font-semibold hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all flex items-center justify-center gap-2"
                        >
                          <Edit2 className="w-4 h-4" />
                          Modifier
                        </motion.button>

                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setShowConfirmDelete(car.id)}
                          className="flex-1 px-3 py-2.5 rounded-lg border border-red-300 text-red-700 dark:text-red-400 font-semibold hover:bg-red-50 dark:hover:bg-red-900/20 transition-all flex items-center justify-center gap-2"
                        >
                          <Trash2 className="w-4 h-4" />
                          Supprimer
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredCars.map((car) => (
                  <motion.div
                    key={car.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 hover:shadow-lg transition-all flex items-center gap-4"
                  >
                    <input
                      type="checkbox"
                      checked={selectedCars.has(car.id)}
                      onChange={() => toggleSelectCar(car.id)}
                      className="w-5 h-5 rounded cursor-pointer"
                    />

                    <img
                      src={car.image}
                      alt={car.name}
                      className="w-20 h-20 rounded-lg object-cover"
                    />

                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                          {car.name}
                        </h3>
                        <span
                          className={`px-2 py-0.5 text-xs font-bold rounded-full ${getStatusColor(car.status)}`}
                        >
                          {car.status === "available"
                            ? "Disponible"
                            : car.status === "booked"
                              ? "Réservée"
                              : "Maintenance"}
                        </span>
                      </div>
                      <p className="text-sm text-slate-500 mb-2">
                        {car.brand} {car.model} • {car.year} • {car.horsepower}
                        ch • {car.seats} places
                      </p>
                      <div className="flex gap-4 text-sm">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" /> {car.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-amber-500" />{" "}
                          {car.rating}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" /> {car.bookings} résa.
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                        €{car.price}/j
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditCar(car)}
                        className="p-2.5 rounded-lg border border-blue-300 text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setShowConfirmDelete(car.id)}
                        className="p-2.5 rounded-lg border border-red-300 text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <Car className="w-16 h-16 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
              Aucune voiture trouvée
            </h3>
            <p className="text-slate-500 mb-6">
              Aucune voiture ne correspond à vos critères de recherche
            </p>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {editingId
                    ? "Modifier la voiture"
                    : "Ajouter une nouvelle voiture"}
                </h2>
                <button
                  onClick={handleCloseModal}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Nom *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleFormChange}
                      placeholder="ex: 911 Turbo S"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                  </div>

                  {/* Brand */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Marque *
                    </label>
                    <input
                      type="text"
                      name="brand"
                      value={formData.brand}
                      onChange={handleFormChange}
                      placeholder="ex: Porsche"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                  </div>

                  {/* Model */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Modèle *
                    </label>
                    <input
                      type="text"
                      name="model"
                      value={formData.model}
                      onChange={handleFormChange}
                      placeholder="ex: 992"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                  </div>

                  {/* Year */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Année
                    </label>
                    <input
                      type="number"
                      name="year"
                      value={formData.year}
                      onChange={handleFormChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                  </div>

                  {/* Price */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Prix par jour (€)
                    </label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleFormChange}
                      placeholder="1200"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                  </div>

                  {/* Status */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Statut
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleFormChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    >
                      <option value="available">Disponible</option>
                      <option value="booked">Réservée</option>
                      <option value="maintenance">En maintenance</option>
                    </select>
                  </div>

                  {/* Category */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Catégorie
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleFormChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    >
                      <option value="sport">Sport</option>
                      <option value="luxury">Luxe</option>
                      <option value="electric">Électrique</option>
                      <option value="suv">SUV</option>
                      <option value="exotic">Exotique</option>
                      <option value="family">Familiale</option>
                    </select>
                  </div>

                  {/* Fuel Type */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Carburant
                    </label>
                    <select
                      name="fuelType"
                      value={formData.fuelType}
                      onChange={handleFormChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    >
                      <option value="gasoline">Essence</option>
                      <option value="hybrid">Hybride</option>
                      <option value="electric">Électrique</option>
                    </select>
                  </div>

                  {/* Horsepower */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Puissance (ch)
                    </label>
                    <input
                      type="number"
                      name="horsepower"
                      value={formData.horsepower}
                      onChange={handleFormChange}
                      placeholder="640"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                  </div>

                  {/* Transmission */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Transmission
                    </label>
                    <select
                      name="transmission"
                      value={formData.transmission}
                      onChange={handleFormChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    >
                      <option value="automatic">Automatique</option>
                      <option value="manual">Manuelle</option>
                    </select>
                  </div>

                  {/* Seats */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Nombre de places
                    </label>
                    <input
                      type="number"
                      name="seats"
                      value={formData.seats}
                      onChange={handleFormChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                  </div>

                  {/* Location */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Localisation
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleFormChange}
                      placeholder="Paris, Lyon, Nice..."
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                  </div>

                  {/* Mileage */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Kilométrage
                    </label>
                    <input
                      type="number"
                      name="mileage"
                      value={formData.mileage || ""}
                      onChange={handleFormChange}
                      placeholder="12500"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                  </div>

                  {/* License Plate */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Plaque d'immatriculation
                    </label>
                    <input
                      type="text"
                      name="licensePlate"
                      value={formData.licensePlate || ""}
                      onChange={handleFormChange}
                      placeholder="75-ABC-911"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                  </div>

                  {/* Insurance */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Type d'assurance
                    </label>
                    <input
                      type="text"
                      name="insurance"
                      value={formData.insurance || ""}
                      onChange={handleFormChange}
                      placeholder="Premium Plus"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                  </div>

                  {/* Image URL */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      URL de la photo (lien Unsplash ou autre)
                    </label>
                    <input
                      type="url"
                      name="image"
                      value={formData.image || ""}
                      onChange={handleFormChange}
                      placeholder="https://images.unsplash.com/photo-..."
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                    {formData.image && (
                      <img
                        src={formData.image}
                        alt="Aperçu"
                        className="w-full h-48 object-cover rounded-lg mt-2 border border-slate-200 dark:border-slate-800"
                        onError={() => toast.error("URL de l'image invalide")}
                      />
                    )}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                    Description complète de la voiture
                  </label>
                  <textarea
                    name="description"
                    value={formData.description || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    placeholder="Décrivez les caractéristiques principales, équipements, état du véhicule, etc."
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 resize-none"
                  />
                </div>

                {/* Features */}
                <div>
                  <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                    Caractéristiques (séparées par des virgules)
                  </label>
                  <input
                    type="text"
                    name="features"
                    value={formData.features}
                    onChange={handleFormChange}
                    placeholder="PDK, Sport Chrono, Ceramic Brakes"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="sticky bottom-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 p-6 flex gap-4 justify-end">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCloseModal}
                  className="px-6 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
                >
                  Annuler
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAddCar}
                  className="px-8 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold hover:shadow-lg hover:shadow-amber-500/25 transition-all flex items-center gap-2"
                >
                  <Check className="w-5 h-5" />
                  {editingId ? "Mettre à jour" : "Ajouter"}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showConfirmDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowConfirmDelete(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-slate-900 rounded-2xl max-w-sm w-full p-6"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 mx-auto mb-4">
                <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>

              <h2 className="text-xl font-bold text-slate-900 dark:text-white text-center mb-2">
                Supprimer cette voiture ?
              </h2>

              <p className="text-slate-500 text-center mb-6">
                Cette action est irréversible. Êtes-vous sûr de vouloir
                supprimer cette voiture de votre flotte ?
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirmDelete(null)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
                >
                  Annuler
                </button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleDeleteCar(showConfirmDelete)}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 transition-all flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Supprimer
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MainLayout>
  );
}
