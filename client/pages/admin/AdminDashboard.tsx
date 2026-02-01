import { useState, useEffect, useMemo } from "react";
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
  LogOut,
  Settings,
  User,
  Upload,
  Check,
  X,
  RefreshCw,
  Activity,
  Layers,
  Database,
  ShieldCheck,
  Key,
  CreditCard,
  MapPin,
  Fuel,
  Cpu,
  Wifi,
  Music,
  Sun,
  Moon,
  Coffee,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

// Types améliorés
interface StatCard {
  id: string;
  title: string;
  value: string | number;
  change: string;
  icon: any;
  color: string;
  trend: "up" | "down";
  details?: string;
  loading?: boolean;
}

interface CarData {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  status: "available" | "booked" | "maintenance" | "unavailable";
  price: number;
  pricePerDay: number;
  bookings: number;
  imageUrl?: string;
  imageColor: string;
  rating: number;
  fuelType: "gasoline" | "electric" | "hybrid" | "diesel";
  transmission: "automatic" | "manual";
  seats: number;
  location: string;
  features: string[];
  createdAt: string;
  updatedAt: string;
  description?: string;
  horsepower?: number;
  acceleration?: number;
  topSpeed?: number;
  color?: string;
  mileage?: number;
  insurance?: boolean;
  gps?: boolean;
  bluetooth?: boolean;
  airConditioning?: boolean;
}

interface BookingData {
  id: string;
  customerId: string;
  customer: {
    id: string;
    name: string;
    email: string;
    phone: string;
    avatarColor: string;
  };
  carId: string;
  car: CarData;
  startDate: string;
  endDate: string;
  totalDays: number;
  totalAmount: number;
  status: "pending" | "confirmed" | "active" | "completed" | "cancelled";
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  paymentMethod: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  pickupLocation?: string;
  dropoffLocation?: string;
  specialRequests?: string;
}

interface UserData {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "admin" | "manager" | "customer" | "vip";
  status: "active" | "inactive" | "suspended";
  avatarColor: string;
  totalBookings: number;
  totalSpent: number;
  joinedDate: string;
  lastLogin: string;
  licenseNumber?: string;
  address?: string;
  verified: boolean;
  membershipLevel?: "basic" | "premium" | "platinum";
  preferences?: string[];
}

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "booking" | "maintenance" | "revenue" | "user" | "system" | "alert";
  priority: "low" | "medium" | "high";
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

// Composants utilitaires
const LoadingSpinner = () => (
  <div className="flex items-center justify-center py-12">
    <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary/30 border-t-primary"></div>
  </div>
);

const EmptyState = ({ message, icon: Icon = Car, action }) => (
  <div className="text-center py-12">
    <div className="mx-auto w-20 h-20 bg-gradient-to-br from-muted to-muted/50 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
      <Icon className="w-10 h-10 text-muted-foreground" />
    </div>
    <h3 className="text-xl font-bold text-foreground mb-3">
      Aucune donnée disponible
    </h3>
    <p className="text-muted-foreground mb-6 max-w-md mx-auto">{message}</p>
    {action && (
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={action}
        className="px-6 py-3 bg-gradient-to-r from-primary to-blue-600 text-white rounded-xl font-medium shadow-lg shadow-primary/25"
      >
        <Plus className="w-5 h-5 inline mr-2" />
        Ajouter maintenant
      </motion.button>
    )}
  </div>
);

const StatusBadge = ({ status, type = "car" }) => {
  const config = {
    car: {
      available: {
        label: "Disponible",
        color: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
      },
      booked: {
        label: "Réservée",
        color: "bg-blue-500/10 text-blue-600 border-blue-500/20",
      },
      maintenance: {
        label: "Maintenance",
        color: "bg-amber-500/10 text-amber-600 border-amber-500/20",
      },
      unavailable: {
        label: "Indisponible",
        color: "bg-red-500/10 text-red-600 border-red-500/20",
      },
    },
    booking: {
      pending: {
        label: "En attente",
        color: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
      },
      confirmed: {
        label: "Confirmée",
        color: "bg-green-500/10 text-green-600 border-green-500/20",
      },
      active: {
        label: "Active",
        color: "bg-blue-500/10 text-blue-600 border-blue-500/20",
      },
      completed: {
        label: "Terminée",
        color: "bg-gray-500/10 text-gray-600 border-gray-500/20",
      },
      cancelled: {
        label: "Annulée",
        color: "bg-red-500/10 text-red-600 border-red-500/20",
      },
    },
    user: {
      active: {
        label: "Actif",
        color: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
      },
      inactive: {
        label: "Inactif",
        color: "bg-gray-500/10 text-gray-600 border-gray-500/20",
      },
      suspended: {
        label: "Suspendu",
        color: "bg-red-500/10 text-red-600 border-red-500/20",
      },
    },
  };

  const { label, color } = config[type][status];

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${color}`}
    >
      {label}
    </span>
  );
};

// Composant Modal amélioré
const Modal = ({ isOpen, onClose, title, children, size = "md" }) => {
  if (!isOpen) return null;

  const sizeClasses = {
    sm: "max-w-md",
    md: "max-w-2xl",
    lg: "max-w-4xl",
    xl: "max-w-6xl",
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className={`bg-gradient-to-br from-background to-secondary/20 rounded-2xl shadow-2xl w-full ${sizeClasses[size]} max-h-[90vh] overflow-hidden border border-border/50`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between p-6 border-b border-border/50 bg-gradient-to-r from-background to-background/80">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-xl font-bold text-foreground">{title}</h2>
            </div>
            <motion.button
              whileHover={{ rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <XCircle className="w-5 h-5 text-muted-foreground" />
            </motion.button>
          </div>
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
            {children}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Composant de confirmation
const ConfirmDialog = ({ isOpen, onClose, onConfirm, title, message }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <div className="space-y-6">
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-red-500" />
            <p className="text-foreground font-medium">{message}</p>
          </div>
        </div>
        <div className="flex justify-end gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="px-6 py-2 border border-border rounded-xl hover:bg-muted transition-colors font-medium"
          >
            Annuler
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="px-6 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:opacity-90 transition-opacity font-medium"
          >
            Confirmer
          </motion.button>
        </div>
      </div>
    </Modal>
  );
};

// Composant Card amélioré
const DashboardCard = ({ children, className = "", ...props }) => (
  <motion.div
    whileHover={{ y: -5 }}
    className={`bg-gradient-to-br from-background to-secondary/5 rounded-2xl border border-border/50 shadow-lg hover:shadow-2xl transition-all duration-300 ${className}`}
    {...props}
  >
    {children}
  </motion.div>
);

// Composant principal
export const AdminDashboard = () => {
  // Mock data avec CRUD complet
  const [cars, setCars] = useState([
    {
      id: "1",
      name: "911 Turbo S",
      brand: "Porsche",
      model: "992",
      year: 2024,
      status: "available",
      price: 1200,
      pricePerDay: 1200,
      bookings: 45,
      imageUrl:
        "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=800&h=600&fit=crop&q=80",
      imageColor: "from-red-500/20 to-orange-500/20",
      rating: 4.9,
      fuelType: "gasoline",
      transmission: "automatic",
      seats: 4,
      location: "Paris",
      features: ["PDK", "Sport Chrono", "Ceramic Brakes", "Premium Sound"],
      createdAt: "2024-01-01",
      updatedAt: "2024-01-19",
      description:
        "Supercar allemande de luxe avec performances exceptionnelles",
      horsepower: 640,
      acceleration: 2.7,
      topSpeed: 330,
      color: "Rouge Guards",
      mileage: 1500,
      insurance: true,
      gps: true,
      bluetooth: true,
      airConditioning: true,
    },
    {
      id: "2",
      name: "Model S Plaid",
      brand: "Tesla",
      model: "S",
      year: 2023,
      status: "booked",
      price: 450,
      pricePerDay: 450,
      bookings: 62,
      imageUrl:
        "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=600&fit=crop&q=80",
      imageColor: "from-blue-500/20 to-cyan-500/20",
      rating: 4.8,
      fuelType: "electric",
      transmission: "automatic",
      seats: 5,
      location: "Lyon",
      features: ["Plaid", "Autopilot", "22 Speakers", "Full Self-Driving"],
      createdAt: "2023-11-15",
      updatedAt: "2024-01-19",
      description:
        "Voiture électrique haute performance avec autonomie étendue",
      horsepower: 1020,
      acceleration: 1.99,
      topSpeed: 322,
      color: "Blanc Perle",
      mileage: 8000,
      insurance: true,
      gps: true,
      bluetooth: true,
      airConditioning: true,
    },
  ]);

  const [bookings, setBookings] = useState([
    {
      id: "BK-001",
      customerId: "1",
      customer: {
        id: "1",
        name: "Jean Dupont",
        email: "jean@example.com",
        phone: "+33123456789",
        avatarColor: "bg-gradient-to-br from-blue-500 to-cyan-500",
      },
      carId: "1",
      car: {
        id: "1",
        name: "911 Turbo S",
        brand: "Porsche",
      },
      startDate: "2024-01-20",
      endDate: "2024-01-25",
      totalDays: 5,
      totalAmount: 6000,
      status: "confirmed",
      paymentStatus: "paid",
      paymentMethod: "credit_card",
      notes: "Préférer une livraison en matinée",
      createdAt: "2024-01-15",
      updatedAt: "2024-01-15",
      pickupLocation: "Paris Centre",
      dropoffLocation: "Aéroport CDG",
      specialRequests: "Siège bébé demandé",
    },
  ]);

  const [users, setUsers] = useState([
    {
      id: "1",
      name: "Jean Dupont",
      email: "jean@example.com",
      phone: "+33123456789",
      role: "vip",
      status: "active",
      avatarColor: "bg-gradient-to-br from-blue-500 to-cyan-500",
      totalBookings: 12,
      totalSpent: 45000,
      joinedDate: "2023-06-15",
      lastLogin: "2024-01-19",
      licenseNumber: "AB-123-CD",
      address: "123 Avenue des Champs-Élysées, Paris",
      verified: true,
      membershipLevel: "platinum",
      preferences: ["Voitures sportives", "Livraison à domicile"],
    },
  ]);

  const [notifications, setNotifications] = useState([
    {
      id: "1",
      title: "Nouvelle réservation VIP",
      message: "Jean Dupont a réservé la Porsche 911 Turbo S pour 5 jours",
      type: "booking",
      priority: "high",
      read: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: "2",
      title: "Maintenance requise",
      message: "La Tesla Model S nécessite une révision",
      type: "maintenance",
      priority: "medium",
      read: false,
      createdAt: new Date(Date.now() - 3600000).toISOString(),
    },
  ]);

  // États pour le CRUD
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [timeOfDay, setTimeOfDay] = useState("");
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<StatCard[]>([]);

  // États pour les modals CRUD
  const [showAddCarModal, setShowAddCarModal] = useState(false);
  const [showEditCarModal, setShowEditCarModal] = useState(false);
  const [showAddBookingModal, setShowAddBookingModal] = useState(false);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showCarDetailModal, setShowCarDetailModal] = useState(false);
  const [showBookingDetailModal, setShowBookingDetailModal] = useState(false);
  const [showUserDetailModal, setShowUserDetailModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // États pour les données éditées
  const [selectedCar, setSelectedCar] = useState<CarData | null>(null);
  const [selectedBooking, setSelectedBooking] = useState<BookingData | null>(
    null,
  );
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
  const [itemToDelete, setItemToDelete] = useState<{
    type: string;
    id: string;
  } | null>(null);

  // Nouvelle voiture
  const [newCar, setNewCar] = useState({
    name: "",
    brand: "",
    model: "",
    year: new Date().getFullYear(),
    pricePerDay: 0,
    fuelType: "gasoline" as const,
    transmission: "automatic" as const,
    seats: 4,
    location: "",
    features: [] as string[],
    description: "",
    horsepower: 0,
    acceleration: 0,
    topSpeed: 0,
    color: "",
    mileage: 0,
    insurance: true,
    gps: true,
    bluetooth: true,
    airConditioning: true,
  });

  // Nouvel utilisateur
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    phone: "",
    role: "customer" as const,
    status: "active" as const,
    licenseNumber: "",
    address: "",
    membershipLevel: "basic" as const,
    preferences: [] as string[],
  });

  // Nouvelle réservation
  const [newBooking, setNewBooking] = useState({
    customerId: "",
    carId: "",
    startDate: "",
    endDate: "",
    pickupLocation: "",
    dropoffLocation: "",
    specialRequests: "",
    paymentMethod: "credit_card" as const,
  });

  // Récupérer les données initiales
  useEffect(() => {
    fetchDashboardData();
    const hour = new Date().getHours();
    if (hour < 12) setTimeOfDay("Matin");
    else if (hour < 18) setTimeOfDay("Après-midi");
    else setTimeOfDay("Soir");
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Simuler le chargement
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Mettre à jour les stats
      setStats([
        {
          id: "1",
          title: "Revenu total",
          value: `$${(cars.reduce((sum, car) => sum + car.pricePerDay * car.bookings, 0) * 5).toLocaleString()}`,
          change: "+12.5%",
          icon: DollarSign,
          color: "from-emerald-500 to-green-600",
          trend: "up",
        },
        {
          id: "2",
          title: "Voitures actives",
          value: cars.length,
          change: "+3",
          icon: Car,
          color: "from-blue-500 to-cyan-600",
          trend: "up",
        },
        {
          id: "3",
          title: "Réservations",
          value: bookings.length,
          change: "+8.2%",
          icon: Calendar,
          color: "from-purple-500 to-pink-600",
          trend: "up",
        },
        {
          id: "4",
          title: "Clients actifs",
          value: users.length,
          change: "+15%",
          icon: Users,
          color: "from-amber-500 to-orange-600",
          trend: "up",
        },
      ]);
    } catch (error) {
      toast.error("Erreur lors du chargement des données");
    } finally {
      setLoading(false);
    }
  };

  // CRUD Operations
  // CRUD pour les voitures
  const handleAddCar = async () => {
    try {
      const car: CarData = {
        ...newCar,
        id: `car-${Date.now()}`,
        status: "available",
        price: newCar.pricePerDay,
        bookings: 0,
        imageColor: "from-gray-500/20 to-gray-700/20",
        rating: 4.5,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setCars([...cars, car]);
      setNewCar({
        name: "",
        brand: "",
        model: "",
        year: new Date().getFullYear(),
        pricePerDay: 0,
        fuelType: "gasoline",
        transmission: "automatic",
        seats: 4,
        location: "",
        features: [],
        description: "",
        horsepower: 0,
        acceleration: 0,
        topSpeed: 0,
        color: "",
        mileage: 0,
        insurance: true,
        gps: true,
        bluetooth: true,
        airConditioning: true,
      });
      setShowAddCarModal(false);
      toast.success("Voiture ajoutée avec succès 🎉");
      fetchDashboardData();
    } catch (error) {
      toast.error("Erreur lors de l'ajout de la voiture");
    }
  };

  const handleEditCar = async () => {
    try {
      if (!selectedCar) return;

      const updatedCars = cars.map((car) =>
        car.id === selectedCar.id
          ? { ...car, ...selectedCar, updatedAt: new Date().toISOString() }
          : car,
      );

      setCars(updatedCars);
      setShowEditCarModal(false);
      setSelectedCar(null);
      toast.success("Voiture modifiée avec succès ✨");
    } catch (error) {
      toast.error("Erreur lors de la modification");
    }
  };

  const handleDeleteCar = async (id: string) => {
    try {
      setCars(cars.filter((car) => car.id !== id));
      setShowDeleteConfirm(false);
      setItemToDelete(null);
      toast.success("Voiture supprimée avec succès");
      fetchDashboardData();
    } catch (error) {
      toast.error("Erreur lors de la suppression");
    }
  };

  // CRUD pour les utilisateurs
  const handleAddUser = async () => {
    try {
      const user: UserData = {
        ...newUser,
        id: `user-${Date.now()}`,
        avatarColor: `bg-gradient-to-br from-${["blue", "green", "purple", "red", "amber"][Math.floor(Math.random() * 5)]}-500 to-${["cyan", "emerald", "pink", "orange", "yellow"][Math.floor(Math.random() * 5)]}-500`,
        totalBookings: 0,
        totalSpent: 0,
        joinedDate: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        verified: false,
      };

      setUsers([...users, user]);
      setNewUser({
        name: "",
        email: "",
        phone: "",
        role: "customer",
        status: "active",
        licenseNumber: "",
        address: "",
        membershipLevel: "basic",
        preferences: [],
      });
      setShowAddUserModal(false);
      toast.success("Utilisateur ajouté avec succès 👤");
      fetchDashboardData();
    } catch (error) {
      toast.error("Erreur lors de l'ajout de l'utilisateur");
    }
  };

  const handleEditUser = async (user: UserData) => {
    try {
      const updatedUsers = users.map((u) =>
        u.id === user.id
          ? { ...u, ...user, updatedAt: new Date().toISOString() }
          : u,
      );

      setUsers(updatedUsers);
      setSelectedUser(null);
      setShowUserDetailModal(false);
      toast.success("Utilisateur modifié avec succès");
    } catch (error) {
      toast.error("Erreur lors de la modification");
    }
  };

  const handleDeleteUser = async (id: string) => {
    try {
      setUsers(users.filter((user) => user.id !== id));
      toast.success("Utilisateur supprimé avec succès");
      fetchDashboardData();
    } catch (error) {
      toast.error("Erreur lors de la suppression");
    }
  };

  // CRUD pour les réservations
  const handleAddBooking = async () => {
    try {
      const selectedCar = cars.find((car) => car.id === newBooking.carId);
      const selectedUser = users.find(
        (user) => user.id === newBooking.customerId,
      );

      if (!selectedCar || !selectedUser) {
        toast.error("Veuillez sélectionner une voiture et un client valides");
        return;
      }

      const startDate = new Date(newBooking.startDate);
      const endDate = new Date(newBooking.endDate);
      const totalDays = Math.ceil(
        (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24),
      );
      const totalAmount = selectedCar.pricePerDay * totalDays;

      const booking: BookingData = {
        ...newBooking,
        id: `BK-${Date.now().toString().slice(-6)}`,
        customer: {
          id: selectedUser.id,
          name: selectedUser.name,
          email: selectedUser.email,
          phone: selectedUser.phone,
          avatarColor: selectedUser.avatarColor,
        },
        car: selectedCar,
        totalDays,
        totalAmount,
        status: "pending",
        paymentStatus: "pending",
        notes: newBooking.specialRequests,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setBookings([...bookings, booking]);
      setNewBooking({
        customerId: "",
        carId: "",
        startDate: "",
        endDate: "",
        pickupLocation: "",
        dropoffLocation: "",
        specialRequests: "",
        paymentMethod: "credit_card",
      });
      setShowAddBookingModal(false);
      toast.success("Réservation créée avec succès 📅");
      fetchDashboardData();
    } catch (error) {
      toast.error("Erreur lors de la création de la réservation");
    }
  };

  const handleUpdateBookingStatus = async (
    id: string,
    status: BookingData["status"],
  ) => {
    try {
      const updatedBookings = bookings.map((booking) =>
        booking.id === id
          ? { ...booking, status, updatedAt: new Date().toISOString() }
          : booking,
      );

      setBookings(updatedBookings);
      toast.success("Statut de réservation mis à jour 🔄");
    } catch (error) {
      toast.error("Erreur lors de la mise à jour");
    }
  };

  const handleUpdatePaymentStatus = async (
    id: string,
    status: BookingData["paymentStatus"],
  ) => {
    try {
      const updatedBookings = bookings.map((booking) =>
        booking.id === id
          ? {
              ...booking,
              paymentStatus: status,
              updatedAt: new Date().toISOString(),
            }
          : booking,
      );

      setBookings(updatedBookings);
      toast.success("Statut de paiement mis à jour 💳");
    } catch (error) {
      toast.error("Erreur lors de la mise à jour");
    }
  };

  const handleDeleteBooking = async (id: string) => {
    try {
      setBookings(bookings.filter((booking) => booking.id !== id));
      toast.success("Réservation supprimée avec succès");
      fetchDashboardData();
    } catch (error) {
      toast.error("Erreur lors de la suppression");
    }
  };

  // Gestion des notifications
  const markNotificationAsRead = async (id: string) => {
    try {
      setNotifications(
        notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
      );
    } catch (error) {
      console.error("Erreur lors de la mise à jour de la notification");
    }
  };

  const markAllNotificationsAsRead = async () => {
    try {
      setNotifications(notifications.map((n) => ({ ...n, read: true })));
      toast.success("Toutes les notifications marquées comme lues");
    } catch (error) {
      toast.error("Erreur lors de la mise à jour des notifications");
    }
  };

  // Export de données
  const handleExport = async (type: string) => {
    try {
      let data, filename;
      switch (type) {
        case "cars":
          data = JSON.stringify(cars, null, 2);
          filename = `voitures-${new Date().toISOString().split("T")[0]}.json`;
          break;
        case "bookings":
          data = JSON.stringify(bookings, null, 2);
          filename = `reservations-${new Date().toISOString().split("T")[0]}.json`;
          break;
        case "users":
          data = JSON.stringify(users, null, 2);
          filename = `utilisateurs-${new Date().toISOString().split("T")[0]}.json`;
          break;
        default:
          data = JSON.stringify({ cars, bookings, users }, null, 2);
          filename = `export-complet-${new Date().toISOString().split("T")[0]}.json`;
      }

      const blob = new Blob([data], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);

      toast.success(`Export ${type} réussi 📊`);
    } catch (error) {
      toast.error("Erreur lors de l'export");
    }
  };

  // Fonction de recherche filtrée
  const filteredCars = useMemo(() => {
    return cars.filter(
      (car) =>
        car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        car.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        car.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
        car.location.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [cars, searchQuery]);

  const filteredUsers = useMemo(() => {
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.role.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [users, searchQuery]);

  const filteredBookings = useMemo(() => {
    return bookings.filter(
      (booking) =>
        booking.customer.name
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        booking.car.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.id.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [bookings, searchQuery]);

  const tabs = [
    { id: "overview", label: "Tableau de bord", icon: BarChart3 },
    { id: "cars", label: "Voitures", icon: Car },
    { id: "bookings", label: "Réservations", icon: Calendar },
    { id: "users", label: "Utilisateurs", icon: Users },
    { id: "analytics", label: "Analyses", icon: PieChart },
  ];

  const unreadNotifications = notifications.filter((n) => !n.read).length;

  if (loading) {
    return (
      <MainLayout>
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-background via-background to-secondary/5">
          <div className="text-center">
            <div className="relative">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-r from-primary/20 to-blue-600/20 flex items-center justify-center mb-6">
                <Car className="w-12 h-12 text-primary animate-pulse" />
              </div>
              <div className="absolute inset-0 rounded-2xl border-2 border-primary/30 animate-ping"></div>
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">
              Chargement du tableau de bord...
            </h3>
            <p className="text-muted-foreground">
              Préparation de vos données en temps réel
            </p>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5">
        {/* Header amélioré */}
        <div className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-blue-900 text-primary-foreground py-12 px-4 md:px-6">
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}
            ></div>
          </div>

          <div className="relative max-w-7xl mx-auto">
            <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <Crown className="w-6 h-6 text-yellow-300" />
                  </motion.div>
                  <span className="text-sm font-medium bg-primary-foreground/10 px-3 py-1 rounded-full backdrop-blur-sm">
                    Super Administrateur
                  </span>
                </div>
                <h1 className="text-5xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-white to-primary-foreground/90">
                  Bonjour {timeOfDay}, Admin!
                </h1>
                <p className="text-primary-foreground/80 text-lg max-w-2xl">
                  Gérez votre flotte de voitures de luxe avec des outils
                  professionnels
                </p>
              </div>

              <div className="flex items-center gap-4">
                {/* Bouton de rafraîchissement */}
                <motion.button
                  whileHover={{ scale: 1.05, rotate: 180 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={fetchDashboardData}
                  className="p-3 rounded-xl bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-all"
                  title="Rafraîchir les données"
                >
                  <RefreshCw className="w-5 h-5" />
                </motion.button>

                {/* Notifications */}
                <div className="relative">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="relative p-3 rounded-xl bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-all"
                  >
                    <Bell className="w-5 h-5" />
                    {unreadNotifications > 0 && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full text-xs flex items-center justify-center font-bold shadow-lg"
                      >
                        {unreadNotifications}
                      </motion.span>
                    )}
                  </motion.button>

                  {/* Menu utilisateur */}
                  <div className="relative group">
                    <button className="flex items-center gap-3 p-2 rounded-xl hover:bg-primary-foreground/10 transition-colors">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="relative"
                      >
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 flex items-center justify-center shadow-lg">
                          <User className="w-6 h-6 text-white" />
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-primary-foreground"></div>
                      </motion.div>
                      <div className="text-left">
                        <p className="font-bold text-sm">Admin Master</p>
                        <p className="text-xs opacity-75">
                          admin@luxedrive.com
                        </p>
                      </div>
                    </button>

                    <div className="absolute right-0 top-full mt-2 w-64 bg-background border border-border/50 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="p-3 space-y-1">
                        <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted text-foreground transition-colors">
                          <User className="w-4 h-4" />
                          Mon profil
                        </button>
                        <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted text-foreground transition-colors">
                          <Settings className="w-4 h-4" />
                          Paramètres
                        </button>
                        <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted text-foreground transition-colors">
                          <ShieldCheck className="w-4 h-4" />
                          Sécurité
                        </button>
                        <div className="border-t border-border/50 my-2"></div>
                        <button
                          onClick={() => {
                            toast.success("Déconnexion réussie");
                            setTimeout(() => window.location.reload(), 1000);
                          }}
                          className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-red-500/10 text-red-500 transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          Déconnexion
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats en temps réel avec animations */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8"
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.id}
                  variants={cardVariants}
                  whileHover={{ y: -5 }}
                  className="relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 rounded-2xl p-5 relative z-10">
                    <div className="flex items-center justify-between mb-3">
                      <motion.div
                        whileHover={{ rotate: 15, scale: 1.1 }}
                        className={`p-3 rounded-xl bg-gradient-to-r ${stat.color} shadow-lg`}
                      >
                        <stat.icon className="w-6 h-6 text-white" />
                      </motion.div>
                      <div
                        className={`flex items-center gap-1 text-sm font-medium ${stat.trend === "up" ? "text-emerald-400" : "text-red-400"}`}
                      >
                        {stat.trend === "up" ? (
                          <TrendingUp className="w-4 h-4" />
                        ) : (
                          <TrendingDown className="w-4 h-4" />
                        )}
                        {stat.change}
                      </div>
                    </div>
                    <p className="text-3xl font-bold mb-1">{stat.value}</p>
                    <p className="text-sm text-primary-foreground/60">
                      {stat.title}
                    </p>
                    {stat.details && (
                      <p className="text-xs text-primary-foreground/40 mt-2">
                        {stat.details}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Contenu principal */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
          {/* Tabs avec indicateur actif */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="relative mb-8"
          >
            <div className="flex flex-wrap gap-2 bg-background/80 backdrop-blur-sm border border-border/50 rounded-2xl p-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                  <motion.button
                    key={tab.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex items-center gap-3 px-6 py-3 rounded-xl font-medium text-sm transition-all ${
                      isActive
                        ? "text-white"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-gradient-to-r from-primary to-blue-600 rounded-xl shadow-lg shadow-primary/25"
                      />
                    )}
                    <Icon className="w-4 h-4 relative z-10" />
                    <span className="relative z-10">{tab.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* Notifications Panel amélioré */}
          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                className="mb-8 bg-gradient-to-br from-background to-secondary/5 rounded-2xl border border-border/50 shadow-2xl"
              >
                <div className="flex items-center justify-between p-5 border-b border-border/50">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Bell className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground">
                        Notifications
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {unreadNotifications} non lues
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {unreadNotifications > 0 && (
                      <button
                        onClick={markAllNotificationsAsRead}
                        className="text-sm text-primary hover:text-primary/80 px-3 py-1 rounded-lg hover:bg-primary/10"
                      >
                        Tout marquer comme lu
                      </button>
                    )}
                    <button
                      onClick={() => setShowNotifications(false)}
                      className="p-2 hover:bg-muted rounded-lg"
                    >
                      <XCircle className="w-5 h-5 text-muted-foreground" />
                    </button>
                  </div>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <EmptyState
                      message="Aucune notification pour le moment"
                      icon={Bell}
                    />
                  ) : (
                    notifications.map((notification) => (
                      <motion.div
                        key={notification.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={`flex items-start gap-4 p-4 border-b border-border/50 hover:bg-muted/30 transition-colors cursor-pointer ${
                          !notification.read ? "bg-blue-500/5" : ""
                        }`}
                        onClick={() => markNotificationAsRead(notification.id)}
                      >
                        <div
                          className={`p-2 rounded-lg ${
                            notification.type === "booking"
                              ? "bg-blue-500/10"
                              : notification.type === "revenue"
                                ? "bg-emerald-500/10"
                                : notification.type === "user"
                                  ? "bg-purple-500/10"
                                  : notification.type === "system"
                                    ? "bg-amber-500/10"
                                    : "bg-red-500/10"
                          }`}
                        >
                          {notification.type === "booking" && (
                            <Calendar className="w-4 h-4 text-blue-500" />
                          )}
                          {notification.type === "revenue" && (
                            <DollarSign className="w-4 h-4 text-emerald-500" />
                          )}
                          {notification.type === "user" && (
                            <Users className="w-4 h-4 text-purple-500" />
                          )}
                          {notification.type === "system" && (
                            <AlertTriangle className="w-4 h-4 text-amber-500" />
                          )}
                          {notification.type === "alert" && (
                            <AlertTriangle className="w-4 h-4 text-red-500" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <p className="font-medium text-foreground truncate">
                              {notification.title}
                            </p>
                            <div className="flex items-center gap-2">
                              {notification.priority === "high" && (
                                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                              )}
                              <span className="text-xs text-muted-foreground whitespace-nowrap">
                                {new Date(
                                  notification.createdAt,
                                ).toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </span>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {notification.message}
                          </p>
                          {!notification.read && (
                            <span className="inline-block w-2 h-2 bg-blue-500 rounded-full"></span>
                          )}
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Contenu des tabs avec transitions */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "overview" && (
                <OverviewTab
                  stats={stats}
                  cars={cars}
                  bookings={bookings}
                  onExport={handleExport}
                  onViewCar={(car) => {
                    setSelectedCar(car);
                    setShowCarDetailModal(true);
                  }}
                  onViewBooking={(booking) => {
                    setSelectedBooking(booking);
                    setShowBookingDetailModal(true);
                  }}
                />
              )}

              {activeTab === "cars" && (
                <CarsTab
                  cars={filteredCars}
                  onAddCar={() => setShowAddCarModal(true)}
                  onEditCar={(car) => {
                    setSelectedCar(car);
                    setShowEditCarModal(true);
                  }}
                  onDeleteCar={(id) => {
                    setItemToDelete({ type: "car", id });
                    setShowDeleteConfirm(true);
                  }}
                  onViewCar={(car) => {
                    setSelectedCar(car);
                    setShowCarDetailModal(true);
                  }}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                />
              )}

              {activeTab === "bookings" && (
                <BookingsTab
                  bookings={filteredBookings}
                  cars={cars}
                  users={users}
                  onAddBooking={() => setShowAddBookingModal(true)}
                  onUpdateStatus={handleUpdateBookingStatus}
                  onUpdatePaymentStatus={handleUpdatePaymentStatus}
                  onDeleteBooking={(id) => {
                    setItemToDelete({ type: "booking", id });
                    setShowDeleteConfirm(true);
                  }}
                  onViewBooking={(booking) => {
                    setSelectedBooking(booking);
                    setShowBookingDetailModal(true);
                  }}
                />
              )}

              {activeTab === "users" && (
                <UsersTab
                  users={filteredUsers}
                  onAddUser={() => setShowAddUserModal(true)}
                  onEditUser={(user) => {
                    setSelectedUser(user);
                    setShowUserDetailModal(true);
                  }}
                  onDeleteUser={(id) => {
                    setItemToDelete({ type: "user", id });
                    setShowDeleteConfirm(true);
                  }}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  onViewUser={(user) => {
                    setSelectedUser(user);
                    setShowUserDetailModal(true);
                  }}
                />
              )}

              {activeTab === "analytics" && (
                <AnalyticsTab
                  stats={stats}
                  cars={cars}
                  bookings={bookings}
                  users={users}
                  onExport={handleExport}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Modals CRUD */}
        {/* Modal Ajouter une voiture */}
        <Modal
          isOpen={showAddCarModal}
          onClose={() => setShowAddCarModal(false)}
          title="Ajouter une nouvelle voiture"
          size="lg"
        >
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Marque <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={newCar.brand}
                  onChange={(e) =>
                    setNewCar({ ...newCar, brand: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  placeholder="Porsche"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Modèle <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={newCar.model}
                  onChange={(e) =>
                    setNewCar({ ...newCar, model: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  placeholder="911 Turbo S"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">
                Nom complet <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={newCar.name}
                onChange={(e) => setNewCar({ ...newCar, name: e.target.value })}
                className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="Porsche 911 Turbo S 2024"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Prix par jour ($) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={newCar.pricePerDay}
                  onChange={(e) =>
                    setNewCar({
                      ...newCar,
                      pricePerDay: Number(e.target.value),
                    })
                  }
                  className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  placeholder="1200"
                  min="0"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Année <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={newCar.year}
                  onChange={(e) =>
                    setNewCar({ ...newCar, year: Number(e.target.value) })
                  }
                  className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  placeholder="2024"
                  min="2000"
                  max={new Date().getFullYear() + 1}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Places <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={newCar.seats}
                  onChange={(e) =>
                    setNewCar({ ...newCar, seats: Number(e.target.value) })
                  }
                  className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  placeholder="4"
                  min="1"
                  max="8"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Type de carburant
                </label>
                <select
                  value={newCar.fuelType}
                  onChange={(e) =>
                    setNewCar({ ...newCar, fuelType: e.target.value as any })
                  }
                  className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input focus:ring-2 focus:ring-primary/20 focus:border-primary"
                >
                  <option value="gasoline">Essence</option>
                  <option value="diesel">Diesel</option>
                  <option value="electric">Électrique</option>
                  <option value="hybrid">Hybride</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Transmission
                </label>
                <select
                  value={newCar.transmission}
                  onChange={(e) =>
                    setNewCar({
                      ...newCar,
                      transmission: e.target.value as any,
                    })
                  }
                  className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input focus:ring-2 focus:ring-primary/20 focus:border-primary"
                >
                  <option value="automatic">Automatique</option>
                  <option value="manual">Manuelle</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">
                Localisation
              </label>
              <input
                type="text"
                value={newCar.location}
                onChange={(e) =>
                  setNewCar({ ...newCar, location: e.target.value })
                }
                className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="Paris, France"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">
                Description
              </label>
              <textarea
                value={newCar.description}
                onChange={(e) =>
                  setNewCar({ ...newCar, description: e.target.value })
                }
                className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input focus:ring-2 focus:ring-primary/20 focus:border-primary h-32"
                placeholder="Description de la voiture..."
                maxLength={500}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">
                Équipements (séparés par des virgules)
              </label>
              <input
                type="text"
                value={newCar.features.join(", ")}
                onChange={(e) =>
                  setNewCar({
                    ...newCar,
                    features: e.target.value.split(",").map((f) => f.trim()),
                  })
                }
                className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="GPS, Climatisation, Sièges chauffants..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Puissance (ch)
                </label>
                <input
                  type="number"
                  value={newCar.horsepower}
                  onChange={(e) =>
                    setNewCar({ ...newCar, horsepower: Number(e.target.value) })
                  }
                  className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  placeholder="500"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Accélération 0-100km/h (s)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={newCar.acceleration}
                  onChange={(e) =>
                    setNewCar({
                      ...newCar,
                      acceleration: Number(e.target.value),
                    })
                  }
                  className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  placeholder="3.5"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Vitesse max (km/h)
                </label>
                <input
                  type="number"
                  value={newCar.topSpeed}
                  onChange={(e) =>
                    setNewCar({ ...newCar, topSpeed: Number(e.target.value) })
                  }
                  className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  placeholder="320"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-border/50">
              <button
                onClick={() => setShowAddCarModal(false)}
                className="px-6 py-3 border border-border rounded-xl hover:bg-muted transition-colors font-medium"
              >
                Annuler
              </button>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setNewCar({
                      name: "",
                      brand: "",
                      model: "",
                      year: new Date().getFullYear(),
                      pricePerDay: 0,
                      fuelType: "gasoline",
                      transmission: "automatic",
                      seats: 4,
                      location: "",
                      features: [],
                      description: "",
                      horsepower: 0,
                      acceleration: 0,
                      topSpeed: 0,
                      color: "",
                      mileage: 0,
                      insurance: true,
                      gps: true,
                      bluetooth: true,
                      airConditioning: true,
                    });
                  }}
                  className="px-6 py-3 border border-border rounded-xl hover:bg-muted transition-colors font-medium"
                >
                  Réinitialiser
                </button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAddCar}
                  className="px-8 py-3 bg-gradient-to-r from-primary to-blue-600 text-white rounded-xl hover:opacity-90 transition-opacity font-medium shadow-lg shadow-primary/25"
                  disabled={
                    !newCar.brand ||
                    !newCar.model ||
                    !newCar.name ||
                    !newCar.pricePerDay
                  }
                >
                  <Plus className="w-5 h-5 inline mr-2" />
                  Ajouter la voiture
                </motion.button>
              </div>
            </div>
          </div>
        </Modal>

        {/* Modal Modifier une voiture */}
        <Modal
          isOpen={showEditCarModal}
          onClose={() => {
            setShowEditCarModal(false);
            setSelectedCar(null);
          }}
          title="Modifier la voiture"
          size="lg"
        >
          {selectedCar && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-foreground">
                    Marque
                  </label>
                  <input
                    type="text"
                    value={selectedCar.brand}
                    onChange={(e) =>
                      setSelectedCar({ ...selectedCar, brand: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-foreground">
                    Modèle
                  </label>
                  <input
                    type="text"
                    value={selectedCar.model}
                    onChange={(e) =>
                      setSelectedCar({ ...selectedCar, model: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Prix par jour ($)
                </label>
                <input
                  type="number"
                  value={selectedCar.pricePerDay}
                  onChange={(e) =>
                    setSelectedCar({
                      ...selectedCar,
                      pricePerDay: Number(e.target.value),
                    })
                  }
                  className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-foreground">
                    Statut
                  </label>
                  <select
                    value={selectedCar.status}
                    onChange={(e) =>
                      setSelectedCar({
                        ...selectedCar,
                        status: e.target.value as any,
                      })
                    }
                    className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input"
                  >
                    <option value="available">Disponible</option>
                    <option value="booked">Réservée</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="unavailable">Indisponible</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-foreground">
                    Localisation
                  </label>
                  <input
                    type="text"
                    value={selectedCar.location}
                    onChange={(e) =>
                      setSelectedCar({
                        ...selectedCar,
                        location: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-border/50">
                <button
                  onClick={() => {
                    setShowEditCarModal(false);
                    setSelectedCar(null);
                  }}
                  className="px-6 py-3 border border-border rounded-xl hover:bg-muted transition-colors font-medium"
                >
                  Annuler
                </button>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setItemToDelete({ type: "car", id: selectedCar.id });
                      setShowDeleteConfirm(true);
                      setShowEditCarModal(false);
                    }}
                    className="px-6 py-3 border border-red-500 text-red-500 rounded-xl hover:bg-red-500/10 transition-colors font-medium"
                  >
                    Supprimer
                  </button>
                  <button
                    onClick={handleEditCar}
                    className="px-8 py-3 bg-gradient-to-r from-primary to-blue-600 text-white rounded-xl hover:opacity-90 transition-opacity font-medium"
                  >
                    Enregistrer les modifications
                  </button>
                </div>
              </div>
            </div>
          )}
        </Modal>

        {/* Modal Détails voiture */}
        <Modal
          isOpen={showCarDetailModal}
          onClose={() => {
            setShowCarDetailModal(false);
            setSelectedCar(null);
          }}
          title="Détails de la voiture"
          size="lg"
        >
          {selectedCar && (
            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-foreground">
                    {selectedCar.name}
                  </h3>
                  <p className="text-muted-foreground">
                    {selectedCar.brand} {selectedCar.model} • {selectedCar.year}
                  </p>
                </div>
                <StatusBadge status={selectedCar.status} type="car" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="p-4 bg-gradient-to-br from-muted/50 to-muted/20 rounded-xl">
                    <h4 className="font-semibold text-foreground mb-3">
                      Informations principales
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Prix/jour:
                        </span>
                        <span className="font-bold text-primary">
                          ${selectedCar.pricePerDay}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Réservations:
                        </span>
                        <span className="font-bold text-foreground">
                          {selectedCar.bookings}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Note:</span>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          <span className="font-bold">
                            {selectedCar.rating}
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Localisation:
                        </span>
                        <span className="font-medium">
                          {selectedCar.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-gradient-to-br from-blue-500/5 to-blue-500/10 rounded-xl">
                    <h4 className="font-semibold text-foreground mb-3">
                      Spécifications techniques
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <span className="text-xs text-muted-foreground">
                          Carburant
                        </span>
                        <p className="font-medium">{selectedCar.fuelType}</p>
                      </div>
                      <div>
                        <span className="text-xs text-muted-foreground">
                          Transmission
                        </span>
                        <p className="font-medium">
                          {selectedCar.transmission}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs text-muted-foreground">
                          Places
                        </span>
                        <p className="font-medium">{selectedCar.seats}</p>
                      </div>
                      {selectedCar.horsepower && (
                        <div>
                          <span className="text-xs text-muted-foreground">
                            Puissance
                          </span>
                          <p className="font-medium">
                            {selectedCar.horsepower} ch
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-gradient-to-br from-emerald-500/5 to-emerald-500/10 rounded-xl">
                    <h4 className="font-semibold text-foreground mb-3">
                      Équipements
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedCar.features.map((feature, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-background border border-border rounded-lg text-sm"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedCar.description && (
                    <div className="p-4 bg-gradient-to-br from-purple-500/5 to-purple-500/10 rounded-xl">
                      <h4 className="font-semibold text-foreground mb-3">
                        Description
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {selectedCar.description}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-border/50">
                <div className="text-sm text-muted-foreground">
                  Créé le {new Date(selectedCar.createdAt).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setShowCarDetailModal(false);
                      setTimeout(() => {
                        setSelectedCar(selectedCar);
                        setShowEditCarModal(true);
                      }, 300);
                    }}
                    className="px-6 py-2 border border-border rounded-xl hover:bg-muted transition-colors font-medium"
                  >
                    <Edit2 className="w-4 h-4 inline mr-2" />
                    Modifier
                  </button>
                </div>
              </div>
            </div>
          )}
        </Modal>

        {/* Modal Ajouter une réservation */}
        <Modal
          isOpen={showAddBookingModal}
          onClose={() => setShowAddBookingModal(false)}
          title="Nouvelle réservation"
          size="lg"
        >
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Client <span className="text-red-500">*</span>
                </label>
                <select
                  value={newBooking.customerId}
                  onChange={(e) =>
                    setNewBooking({ ...newBooking, customerId: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input"
                  required
                >
                  <option value="">Sélectionner un client</option>
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name} ({user.email})
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Voiture <span className="text-red-500">*</span>
                </label>
                <select
                  value={newBooking.carId}
                  onChange={(e) =>
                    setNewBooking({ ...newBooking, carId: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input"
                  required
                >
                  <option value="">Sélectionner une voiture</option>
                  {cars
                    .filter((car) => car.status === "available")
                    .map((car) => (
                      <option key={car.id} value={car.id}>
                        {car.name} - ${car.pricePerDay}/jour
                      </option>
                    ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Date de début <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={newBooking.startDate}
                  onChange={(e) =>
                    setNewBooking({ ...newBooking, startDate: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input"
                  required
                  min={new Date().toISOString().split("T")[0]}
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Date de fin <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={newBooking.endDate}
                  onChange={(e) =>
                    setNewBooking({ ...newBooking, endDate: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input"
                  required
                  min={newBooking.startDate}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Lieu de prise en charge
                </label>
                <input
                  type="text"
                  value={newBooking.pickupLocation}
                  onChange={(e) =>
                    setNewBooking({
                      ...newBooking,
                      pickupLocation: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input"
                  placeholder="Adresse ou lieu spécifique"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Lieu de restitution
                </label>
                <input
                  type="text"
                  value={newBooking.dropoffLocation}
                  onChange={(e) =>
                    setNewBooking({
                      ...newBooking,
                      dropoffLocation: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input"
                  placeholder="Même que la prise en charge"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">
                Moyen de paiement
              </label>
              <select
                value={newBooking.paymentMethod}
                onChange={(e) =>
                  setNewBooking({
                    ...newBooking,
                    paymentMethod: e.target.value as any,
                  })
                }
                className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input"
              >
                <option value="credit_card">Carte de crédit</option>
                <option value="bank_transfer">Virement bancaire</option>
                <option value="cash">Espèces</option>
                <option value="check">Chèque</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">
                Demandes spéciales / Notes
              </label>
              <textarea
                value={newBooking.specialRequests}
                onChange={(e) =>
                  setNewBooking({
                    ...newBooking,
                    specialRequests: e.target.value,
                  })
                }
                className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input h-24"
                placeholder="Toute demande particulière..."
              />
            </div>

            {newBooking.carId && newBooking.startDate && newBooking.endDate && (
              <div className="p-4 bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Total estimé:</span>
                  <span className="text-2xl font-bold text-primary">
                    $
                    {(() => {
                      const car = cars.find((c) => c.id === newBooking.carId);
                      if (!car) return "0";
                      const start = new Date(newBooking.startDate);
                      const end = new Date(newBooking.endDate);
                      const days = Math.ceil(
                        (end.getTime() - start.getTime()) /
                          (1000 * 60 * 60 * 24),
                      );
                      return (car.pricePerDay * days).toLocaleString();
                    })()}
                  </span>
                </div>
                <div className="text-sm text-muted-foreground">
                  Basé sur{" "}
                  {(() => {
                    const start = new Date(newBooking.startDate);
                    const end = new Date(newBooking.endDate);
                    return Math.ceil(
                      (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24),
                    );
                  })()}{" "}
                  jours
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-6 border-t border-border/50">
              <button
                onClick={() => setShowAddBookingModal(false)}
                className="px-6 py-3 border border-border rounded-xl hover:bg-muted transition-colors font-medium"
              >
                Annuler
              </button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAddBooking}
                className="px-8 py-3 bg-gradient-to-r from-primary to-blue-600 text-white rounded-xl hover:opacity-90 transition-opacity font-medium"
                disabled={
                  !newBooking.customerId ||
                  !newBooking.carId ||
                  !newBooking.startDate ||
                  !newBooking.endDate
                }
              >
                <Calendar className="w-5 h-5 inline mr-2" />
                Créer la réservation
              </motion.button>
            </div>
          </div>
        </Modal>

        {/* Modal Détails réservation */}
        <Modal
          isOpen={showBookingDetailModal}
          onClose={() => {
            setShowBookingDetailModal(false);
            setSelectedBooking(null);
          }}
          title="Détails de la réservation"
          size="lg"
        >
          {selectedBooking && (
            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-2xl font-bold text-foreground">
                      {selectedBooking.id}
                    </h3>
                    <StatusBadge
                      status={selectedBooking.status}
                      type="booking"
                    />
                  </div>
                  <p className="text-muted-foreground">
                    {selectedBooking.car.brand} {selectedBooking.car.model}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary">
                    ${selectedBooking.totalAmount}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {selectedBooking.totalDays} jours
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="p-4 bg-gradient-to-br from-blue-500/5 to-blue-500/10 rounded-xl">
                    <h4 className="font-semibold text-foreground mb-3">
                      Client
                    </h4>
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-full ${selectedBooking.customer.avatarColor}`}
                      ></div>
                      <div>
                        <p className="font-medium">
                          {selectedBooking.customer.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {selectedBooking.customer.email}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {selectedBooking.customer.phone}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-gradient-to-br from-emerald-500/5 to-emerald-500/10 rounded-xl">
                    <h4 className="font-semibold text-foreground mb-3">
                      Informations de réservation
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Du:</span>
                        <span className="font-medium">
                          {new Date(
                            selectedBooking.startDate,
                          ).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Au:</span>
                        <span className="font-medium">
                          {new Date(
                            selectedBooking.endDate,
                          ).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Durée:</span>
                        <span className="font-medium">
                          {selectedBooking.totalDays} jours
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-gradient-to-br from-purple-500/5 to-purple-500/10 rounded-xl">
                    <h4 className="font-semibold text-foreground mb-3">
                      Paiement
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Statut:</span>
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            selectedBooking.paymentStatus === "paid"
                              ? "bg-green-500/10 text-green-600"
                              : "bg-yellow-500/10 text-yellow-600"
                          }`}
                        >
                          {selectedBooking.paymentStatus === "paid"
                            ? "Payé"
                            : "En attente"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Méthode:</span>
                        <span className="font-medium">
                          {selectedBooking.paymentMethod === "credit_card"
                            ? "Carte de crédit"
                            : selectedBooking.paymentMethod === "bank_transfer"
                              ? "Virement"
                              : selectedBooking.paymentMethod === "cash"
                                ? "Espèces"
                                : "Chèque"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Montant total:
                        </span>
                        <span className="font-bold text-primary">
                          ${selectedBooking.totalAmount}
                        </span>
                      </div>
                    </div>
                  </div>

                  {selectedBooking.pickupLocation && (
                    <div className="p-4 bg-gradient-to-br from-amber-500/5 to-amber-500/10 rounded-xl">
                      <h4 className="font-semibold text-foreground mb-3">
                        Livraison
                      </h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm">
                            {selectedBooking.pickupLocation}
                          </span>
                        </div>
                        {selectedBooking.dropoffLocation && (
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm">
                              {selectedBooking.dropoffLocation}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {selectedBooking.specialRequests && (
                <div className="p-4 bg-gradient-to-br from-cyan-500/5 to-cyan-500/10 rounded-xl">
                  <h4 className="font-semibold text-foreground mb-2">
                    Demandes spéciales
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedBooking.specialRequests}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between pt-6 border-t border-border/50">
                <div className="text-sm text-muted-foreground">
                  Créée le{" "}
                  {new Date(selectedBooking.createdAt).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setItemToDelete({
                        type: "booking",
                        id: selectedBooking.id,
                      });
                      setShowDeleteConfirm(true);
                    }}
                    className="px-4 py-2 text-red-500 hover:bg-red-500/10 rounded-xl transition-colors"
                  >
                    <Trash2 className="w-4 h-4 inline mr-2" />
                    Supprimer
                  </button>
                </div>
              </div>
            </div>
          )}
        </Modal>

        {/* Modal Ajouter un utilisateur */}
        <Modal
          isOpen={showAddUserModal}
          onClose={() => setShowAddUserModal(false)}
          title="Nouvel utilisateur"
          size="md"
        >
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">
                Nom complet <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={newUser.name}
                onChange={(e) =>
                  setNewUser({ ...newUser, name: e.target.value })
                }
                className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input"
                placeholder="Jean Dupont"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={newUser.email}
                  onChange={(e) =>
                    setNewUser({ ...newUser, email: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input"
                  placeholder="jean@example.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Téléphone
                </label>
                <input
                  type="tel"
                  value={newUser.phone}
                  onChange={(e) =>
                    setNewUser({ ...newUser, phone: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input"
                  placeholder="+33123456789"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Rôle
                </label>
                <select
                  value={newUser.role}
                  onChange={(e) =>
                    setNewUser({ ...newUser, role: e.target.value as any })
                  }
                  className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input"
                >
                  <option value="customer">Client</option>
                  <option value="vip">VIP</option>
                  <option value="manager">Manager</option>
                  <option value="admin">Administrateur</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Niveau de membership
                </label>
                <select
                  value={newUser.membershipLevel}
                  onChange={(e) =>
                    setNewUser({
                      ...newUser,
                      membershipLevel: e.target.value as any,
                    })
                  }
                  className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input"
                >
                  <option value="basic">Basic</option>
                  <option value="premium">Premium</option>
                  <option value="platinum">Platinum</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">
                Adresse
              </label>
              <textarea
                value={newUser.address}
                onChange={(e) =>
                  setNewUser({ ...newUser, address: e.target.value })
                }
                className="w-full px-4 py-3 border border-border/50 rounded-xl bg-input h-20"
                placeholder="123 Avenue des Champs-Élysées, Paris"
              />
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-border/50">
              <button
                onClick={() => setShowAddUserModal(false)}
                className="px-6 py-3 border border-border rounded-xl hover:bg-muted transition-colors font-medium"
              >
                Annuler
              </button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAddUser}
                className="px-8 py-3 bg-gradient-to-r from-primary to-blue-600 text-white rounded-xl hover:opacity-90 transition-opacity font-medium"
                disabled={!newUser.name || !newUser.email}
              >
                <UserPlus className="w-5 h-5 inline mr-2" />
                Ajouter l'utilisateur
              </motion.button>
            </div>
          </div>
        </Modal>

        {/* Modal Détails utilisateur */}
        <Modal
          isOpen={showUserDetailModal}
          onClose={() => {
            setShowUserDetailModal(false);
            setSelectedUser(null);
          }}
          title="Profil utilisateur"
          size="md"
        >
          {selectedUser && (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div
                  className={`w-20 h-20 rounded-full ${selectedUser.avatarColor} flex items-center justify-center text-white text-2xl font-bold`}
                >
                  {selectedUser.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground">
                    {selectedUser.name}
                  </h3>
                  <p className="text-muted-foreground">{selectedUser.email}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <StatusBadge status={selectedUser.status} type="user" />
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        selectedUser.role === "vip"
                          ? "bg-purple-500/10 text-purple-600"
                          : selectedUser.role === "admin"
                            ? "bg-red-500/10 text-red-600"
                            : "bg-blue-500/10 text-blue-600"
                      }`}
                    >
                      {selectedUser.role}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-gradient-to-br from-blue-500/5 to-blue-500/10 rounded-xl text-center">
                  <div className="text-2xl font-bold text-foreground">
                    {selectedUser.totalBookings}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Réservations
                  </div>
                </div>
                <div className="p-3 bg-gradient-to-br from-emerald-500/5 to-emerald-500/10 rounded-xl text-center">
                  <div className="text-2xl font-bold text-foreground">
                    ${selectedUser.totalSpent}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Total dépensé
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Téléphone:</span>
                  <span className="font-medium">
                    {selectedUser.phone || "Non renseigné"}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Membre depuis:</span>
                  <span className="font-medium">
                    {new Date(selectedUser.joinedDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">
                    Dernière connexion:
                  </span>
                  <span className="font-medium">
                    {new Date(selectedUser.lastLogin).toLocaleDateString()}
                  </span>
                </div>
                {selectedUser.address && (
                  <div className="flex justify-between items-start">
                    <span className="text-muted-foreground">Adresse:</span>
                    <span className="font-medium text-right max-w-[200px]">
                      {selectedUser.address}
                    </span>
                  </div>
                )}
                {selectedUser.licenseNumber && (
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Permis:</span>
                    <span className="font-medium">
                      {selectedUser.licenseNumber}
                    </span>
                  </div>
                )}
              </div>

              {selectedUser.preferences &&
                selectedUser.preferences.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      Préférences
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedUser.preferences.map((pref, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-background border border-border rounded-lg text-sm"
                        >
                          {pref}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

              <div className="flex items-center justify-between pt-6 border-t border-border/50">
                <button
                  onClick={() => {
                    setItemToDelete({ type: "user", id: selectedUser.id });
                    setShowDeleteConfirm(true);
                  }}
                  className="px-4 py-2 text-red-500 hover:bg-red-500/10 rounded-xl transition-colors"
                >
                  Supprimer
                </button>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setShowUserDetailModal(false);
                      setTimeout(() => {
                        // Ici vous pourriez ouvrir un modal d'édition
                        toast.info("Fonctionnalité d'édition à implémenter");
                      }, 300);
                    }}
                    className="px-6 py-2 bg-gradient-to-r from-primary to-blue-600 text-white rounded-xl hover:opacity-90 transition-opacity font-medium"
                  >
                    Modifier
                  </button>
                </div>
              </div>
            </div>
          )}
        </Modal>

        {/* Modal de confirmation de suppression */}
        <ConfirmDialog
          isOpen={showDeleteConfirm}
          onClose={() => {
            setShowDeleteConfirm(false);
            setItemToDelete(null);
          }}
          onConfirm={() => {
            if (!itemToDelete) return;

            switch (itemToDelete.type) {
              case "car":
                handleDeleteCar(itemToDelete.id);
                break;
              case "booking":
                handleDeleteBooking(itemToDelete.id);
                break;
              case "user":
                handleDeleteUser(itemToDelete.id);
                break;
            }
          }}
          title="Confirmer la suppression"
          message={`Êtes-vous sûr de vouloir supprimer cet élément ? Cette action est irréversible.`}
        />

        {/* Floating Action Button avec menu contextuel */}
        <div className="fixed bottom-8 right-8 z-50">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                if (activeTab === "cars") setShowAddCarModal(true);
                else if (activeTab === "bookings") setShowAddBookingModal(true);
                else if (activeTab === "users") setShowAddUserModal(true);
                else
                  toast.info("Sélectionnez un onglet pour ajouter un élément");
              }}
              className="w-14 h-14 rounded-full bg-gradient-to-r from-primary to-blue-600 text-white shadow-2xl shadow-primary/40 flex items-center justify-center"
            >
              <Plus className="w-6 h-6" />
            </motion.button>

            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className="absolute bottom-full right-0 mb-4"
            >
              <div className="bg-background border border-border/50 rounded-xl shadow-2xl p-2 min-w-[200px]">
                <p className="text-xs text-muted-foreground px-3 py-2">
                  Actions rapides
                </p>
                <div className="space-y-1">
                  <button
                    onClick={() => setShowAddCarModal(true)}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted text-foreground transition-colors"
                  >
                    <Car className="w-4 h-4" />
                    Nouvelle voiture
                  </button>
                  <button
                    onClick={() => setShowAddBookingModal(true)}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted text-foreground transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    Nouvelle réservation
                  </button>
                  <button
                    onClick={() => setShowAddUserModal(true)}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted text-foreground transition-colors"
                  >
                    <UserPlus className="w-4 h-4" />
                    Nouvel utilisateur
                  </button>
                  <button
                    onClick={fetchDashboardData}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted text-foreground transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Actualiser
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </MainLayout>
  );
};

// Sous-composants pour chaque tab
const OverviewTab = ({
  stats,
  cars,
  bookings,
  onExport,
  onViewCar,
  onViewBooking,
}) => {
  const topCars = [...cars].sort((a, b) => b.bookings - a.bookings).slice(0, 3);
  const recentBookings = [...bookings]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Revenu mensuel</p>
              <p className="text-3xl font-bold text-foreground mt-2">
                $
                {cars
                  .reduce(
                    (sum, car) => sum + car.pricePerDay * car.bookings * 5,
                    0,
                  )
                  .toLocaleString()}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-500/10 to-emerald-500/5">
              <DollarSign className="w-6 h-6 text-emerald-500" />
            </div>
          </div>
          <div className="flex items-center gap-1 text-sm text-emerald-600 mt-4">
            <TrendingUp className="w-4 h-4" />
            <span>+12.5% ce mois</span>
          </div>
        </DashboardCard>

        <DashboardCard className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Taux d'occupation</p>
              <p className="text-3xl font-bold text-foreground mt-2">
                {Math.round(
                  (cars.filter((c) => c.status === "booked").length /
                    cars.length) *
                    100,
                )}
                %
              </p>
            </div>
            <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500/10 to-blue-500/5">
              <Activity className="w-6 h-6 text-blue-500" />
            </div>
          </div>
          <div className="flex items-center gap-1 text-sm text-blue-600 mt-4">
            <TrendingUp className="w-4 h-4" />
            <span>+8% vs mois dernier</span>
          </div>
        </DashboardCard>

        <DashboardCard className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">
                Satisfaction client
              </p>
              <p className="text-3xl font-bold text-foreground mt-2">
                {cars.length > 0
                  ? (
                      cars.reduce((sum, car) => sum + car.rating, 0) /
                      cars.length
                    ).toFixed(1)
                  : "0.0"}
                /5
              </p>
            </div>
            <div className="p-3 rounded-xl bg-gradient-to-r from-amber-500/10 to-amber-500/5">
              <Star className="w-6 h-6 text-amber-500 fill-amber-500" />
            </div>
          </div>
          <div className="flex items-center gap-1 text-sm text-amber-600 mt-4">
            <TrendingUp className="w-4 h-4" />
            <span>Excellent niveau</span>
          </div>
        </DashboardCard>
      </div>

      {/* Top Cars & Recent Bookings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Cars Section */}
        <DashboardCard className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-yellow-500" />
              Voitures populaires
            </h3>
            <button
              onClick={() => onExport("cars")}
              className="text-sm text-primary hover:text-primary/80 flex items-center gap-1"
            >
              <Download className="w-4 h-4" />
              Exporter
            </button>
          </div>
          <div className="space-y-4">
            {topCars.map((car, index) => (
              <motion.div
                key={car.id}
                whileHover={{ x: 5 }}
                onClick={() => onViewCar(car)}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-muted/50 cursor-pointer transition-colors"
              >
                <div className="text-lg font-bold text-muted-foreground">
                  #{index + 1}
                </div>
                <div
                  className={`w-12 h-12 rounded-lg ${car.imageColor} flex items-center justify-center`}
                >
                  <Car className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{car.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {car.brand} {car.model}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary">${car.pricePerDay}/j</p>
                  <p className="text-xs text-muted-foreground">
                    {car.bookings} réservations
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </DashboardCard>

        {/* Recent Bookings */}
        <DashboardCard className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-500" />
              Réservations récentes
            </h3>
            <button
              onClick={() => onExport("bookings")}
              className="text-sm text-primary hover:text-primary/80 flex items-center gap-1"
            >
              <Download className="w-4 h-4" />
              Exporter
            </button>
          </div>
          <div className="space-y-4">
            {recentBookings.map((booking) => (
              <motion.div
                key={booking.id}
                whileHover={{ x: 5 }}
                onClick={() => onViewBooking(booking)}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-muted/50 cursor-pointer transition-colors"
              >
                <div
                  className={`w-10 h-10 rounded-full ${booking.customer.avatarColor}`}
                ></div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-foreground truncate">
                    {booking.customer.name}
                  </p>
                  <p className="text-sm text-muted-foreground truncate">
                    {booking.car.brand} {booking.car.model}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-foreground">
                    ${booking.totalAmount}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {booking.totalDays}j
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </DashboardCard>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <DashboardCard className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-foreground">
              Performance des revenus
            </h3>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <select className="bg-transparent text-sm text-muted-foreground">
                <option>30 derniers jours</option>
                <option>Ce mois</option>
                <option>Ce trimestre</option>
              </select>
            </div>
          </div>
          <div className="h-64 flex items-center justify-center bg-gradient-to-br from-muted/30 to-muted/10 rounded-xl">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">Graphique des revenus</p>
              <p className="text-sm text-muted-foreground/70">
                Données visuelles à implémenter
              </p>
            </div>
          </div>
        </DashboardCard>

        {/* Car Status Distribution */}
        <DashboardCard className="p-6">
          <h3 className="text-lg font-bold text-foreground mb-6">
            Statut du parc
          </h3>
          <div className="space-y-4">
            {[
              {
                status: "Disponible",
                count: cars.filter((c) => c.status === "available").length,
                color: "bg-emerald-500",
              },
              {
                status: "Réservée",
                count: cars.filter((c) => c.status === "booked").length,
                color: "bg-blue-500",
              },
              {
                status: "Maintenance",
                count: cars.filter((c) => c.status === "maintenance").length,
                color: "bg-amber-500",
              },
              {
                status: "Indisponible",
                count: cars.filter((c) => c.status === "unavailable").length,
                color: "bg-red-500",
              },
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">
                    {item.status}
                  </span>
                  <span className="text-sm font-bold text-foreground">
                    {item.count}
                  </span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.count / cars.length) * 100}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className={`h-full ${item.color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>
      </div>
    </motion.div>
  );
};

const CarsTab = ({
  cars,
  onAddCar,
  onEditCar,
  onDeleteCar,
  onViewCar,
  searchQuery,
  onSearchChange,
}) => (
  <motion.div
    variants={fadeInUp}
    initial="hidden"
    animate="visible"
    className="space-y-6"
  >
    <div className="flex items-center justify-between flex-wrap gap-4">
      <div>
        <h2 className="text-2xl font-bold text-foreground">
          Gestion du parc automobile
        </h2>
        <p className="text-muted-foreground">
          {cars.length} véhicule{cars.length > 1 ? "s" : ""} •
          <span className="text-emerald-600 font-medium ml-2">
            {cars.filter((c) => c.status === "available").length} disponible
            {cars.filter((c) => c.status === "available").length > 1 ? "s" : ""}
          </span>
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Rechercher une voiture..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 pr-4 py-2.5 rounded-xl border border-border/50 bg-input text-foreground placeholder:text-muted-foreground w-64 focus:w-72 transition-all duration-300"
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onAddCar}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-blue-600 text-white font-medium shadow-lg shadow-primary/25"
        >
          <Plus className="w-5 h-5" />
          Nouvelle voiture
        </motion.button>
      </div>
    </div>

    {cars.length === 0 ? (
      <EmptyState
        message={
          searchQuery
            ? "Aucune voiture ne correspond à votre recherche"
            : "Aucune voiture dans le parc"
        }
        icon={Car}
        action={onAddCar}
      />
    ) : (
      <DashboardCard className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-muted/80 to-muted/60">
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Véhicule
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Prix/jour
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Statut
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Localisation
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {cars.map((car) => (
                <motion.tr
                  key={car.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl ${car.imageColor} flex items-center justify-center`}
                      >
                        <Car className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">
                          {car.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {car.brand} • {car.year} • {car.seats} places
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <span className="font-bold text-lg text-primary">
                        ${car.pricePerDay}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        <span>{car.rating}</span>
                        <span className="mx-1">•</span>
                        <span>{car.bookings} réservations</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={car.status} type="car" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      {car.location}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onViewCar(car)}
                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                        title="Voir détails"
                      >
                        <Eye className="w-4 h-4 text-muted-foreground" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onEditCar(car)}
                        className="p-2 hover:bg-blue-500/10 rounded-lg transition-colors"
                        title="Modifier"
                      >
                        <Edit2 className="w-4 h-4 text-blue-500" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onDeleteCar(car.id)}
                        className="p-2 hover:bg-red-500/10 rounded-lg transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                        title="Plus d'options"
                      >
                        <MoreVertical className="w-4 h-4 text-muted-foreground" />
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashboardCard>
    )}
  </motion.div>
);

const BookingsTab = ({
  bookings,
  cars,
  users,
  onAddBooking,
  onUpdateStatus,
  onUpdatePaymentStatus,
  onDeleteBooking,
  onViewBooking,
}) => (
  <motion.div
    variants={fadeInUp}
    initial="hidden"
    animate="visible"
    className="space-y-6"
  >
    <div className="flex items-center justify-between flex-wrap gap-4">
      <div>
        <h2 className="text-2xl font-bold text-foreground">
          Gestion des réservations
        </h2>
        <p className="text-muted-foreground">
          {bookings.length} réservation{bookings.length > 1 ? "s" : ""} •
          <span className="text-blue-600 font-medium ml-2">
            {bookings.filter((b) => b.status === "active").length} active
            {bookings.filter((b) => b.status === "active").length > 1
              ? "s"
              : ""}
          </span>
        </p>
      </div>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onAddBooking}
        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-blue-600 text-white font-medium shadow-lg shadow-primary/25"
      >
        <Calendar className="w-5 h-5" />
        Nouvelle réservation
      </motion.button>
    </div>

    {/* Quick Stats */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {[
        {
          label: "En attente",
          count: bookings.filter((b) => b.status === "pending").length,
          color: "bg-yellow-500/10 text-yellow-600",
        },
        {
          label: "Confirmées",
          count: bookings.filter((b) => b.status === "confirmed").length,
          color: "bg-blue-500/10 text-blue-600",
        },
        {
          label: "Actives",
          count: bookings.filter((b) => b.status === "active").length,
          color: "bg-green-500/10 text-green-600",
        },
        {
          label: "Terminées",
          count: bookings.filter((b) => b.status === "completed").length,
          color: "bg-gray-500/10 text-gray-600",
        },
      ].map((stat, index) => (
        <DashboardCard key={index} className="p-4 text-center">
          <div
            className={`text-2xl font-bold mb-1 ${stat.color.split(" ")[1]}`}
          >
            {stat.count}
          </div>
          <div className="text-sm text-muted-foreground">{stat.label}</div>
        </DashboardCard>
      ))}
    </div>

    {bookings.length === 0 ? (
      <EmptyState
        message="Aucune réservation enregistrée"
        icon={Calendar}
        action={onAddBooking}
      />
    ) : (
      <DashboardCard className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-muted/80 to-muted/60">
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  ID
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Client
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Voiture
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Dates
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Statut
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Paiement
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <motion.tr
                  key={booking.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <span className="font-bold text-primary">{booking.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full ${booking.customer.avatarColor}`}
                      />
                      <div>
                        <p className="font-semibold text-foreground">
                          {booking.customer.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {booking.customer.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-semibold text-foreground">
                    {booking.car.brand} {booking.car.model}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-foreground">
                      {new Date(booking.startDate).toLocaleDateString()} -{" "}
                      {new Date(booking.endDate).toLocaleDateString()}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {booking.totalDays} jour{booking.totalDays > 1 ? "s" : ""}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={booking.status}
                      onChange={(e) =>
                        onUpdateStatus(booking.id, e.target.value)
                      }
                      className={`px-3 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                        booking.status === "confirmed"
                          ? "bg-green-500/10 text-green-600 border-green-500/20"
                          : booking.status === "active"
                            ? "bg-blue-500/10 text-blue-600 border-blue-500/20"
                            : booking.status === "completed"
                              ? "bg-gray-500/10 text-gray-600 border-gray-500/20"
                              : "bg-yellow-500/10 text-yellow-600 border-yellow-500/20"
                      }`}
                    >
                      <option value="pending">En attente</option>
                      <option value="confirmed">Confirmée</option>
                      <option value="active">Active</option>
                      <option value="completed">Terminée</option>
                      <option value="cancelled">Annulée</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="font-bold text-lg text-foreground">
                        ${booking.totalAmount}
                      </div>
                      <select
                        value={booking.paymentStatus}
                        onChange={(e) =>
                          onUpdatePaymentStatus(booking.id, e.target.value)
                        }
                        className={`px-2 py-1 rounded-lg text-xs cursor-pointer ${
                          booking.paymentStatus === "paid"
                            ? "bg-emerald-500/10 text-emerald-600"
                            : "bg-yellow-500/10 text-yellow-600"
                        }`}
                      >
                        <option value="pending">En attente</option>
                        <option value="paid">Payé</option>
                        <option value="failed">Échoué</option>
                        <option value="refunded">Remboursé</option>
                      </select>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onViewBooking(booking)}
                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                        title="Voir détails"
                      >
                        <Eye className="w-4 h-4 text-muted-foreground" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onDeleteBooking(booking.id)}
                        className="p-2 hover:bg-red-500/10 rounded-lg transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashboardCard>
    )}
  </motion.div>
);

const UsersTab = ({
  users,
  onAddUser,
  onEditUser,
  onDeleteUser,
  onViewUser,
  searchQuery,
  onSearchChange,
}) => (
  <motion.div
    variants={fadeInUp}
    initial="hidden"
    animate="visible"
    className="space-y-6"
  >
    <div className="flex items-center justify-between flex-wrap gap-4">
      <div>
        <h2 className="text-2xl font-bold text-foreground">
          Gestion des utilisateurs
        </h2>
        <p className="text-muted-foreground">
          {users.length} utilisateur{users.length > 1 ? "s" : ""} •
          <span className="text-emerald-600 font-medium ml-2">
            {users.filter((u) => u.status === "active").length} actif
            {users.filter((u) => u.status === "active").length > 1 ? "s" : ""}
          </span>
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Rechercher un utilisateur..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 pr-4 py-2.5 rounded-xl border border-border/50 bg-input text-foreground placeholder:text-muted-foreground w-64 focus:w-72 transition-all duration-300"
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onAddUser}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-blue-600 text-white font-medium shadow-lg shadow-primary/25"
        >
          <UserPlus className="w-5 h-5" />
          Nouvel utilisateur
        </motion.button>
      </div>
    </div>

    {/* Stats Cards */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {[
        {
          label: "Clients VIP",
          count: users.filter((u) => u.role === "vip").length,
          icon: Crown,
          color: "from-purple-500/10 to-pink-500/5 text-purple-600",
        },
        {
          label: "Vérifiés",
          count: users.filter((u) => u.verified).length,
          icon: ShieldCheck,
          color: "from-emerald-500/10 to-green-500/5 text-emerald-600",
        },
        {
          label: "Nouveaux (30j)",
          count: users.filter(
            (u) =>
              new Date(u.joinedDate) >
              new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
          ).length,
          icon: UserPlus,
          color: "from-blue-500/10 to-cyan-500/5 text-blue-600",
        },
        {
          label: "Revenue moyen",
          count:
            users.length > 0
              ? `$${Math.round(users.reduce((sum, u) => sum + u.totalSpent, 0) / users.length)}`
              : "$0",
          icon: DollarSign,
          color: "from-amber-500/10 to-orange-500/5 text-amber-600",
        },
      ].map((stat, index) => {
        const Icon = stat.icon;
        return (
          <DashboardCard key={index} className="p-4">
            <div className="flex items-center gap-4">
              <div
                className={`p-3 rounded-xl bg-gradient-to-r ${stat.color.split(" ")[0]} ${stat.color.split(" ")[1]}`}
              >
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground">
                  {stat.count}
                </p>
              </div>
            </div>
          </DashboardCard>
        );
      })}
    </div>

    {users.length === 0 ? (
      <EmptyState
        message={
          searchQuery
            ? "Aucun utilisateur ne correspond à votre recherche"
            : "Aucun utilisateur enregistré"
        }
        icon={Users}
        action={onAddUser}
      />
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {users.map((user) => (
          <DashboardCard key={user.id} className="p-5">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className={`w-14 h-14 rounded-full ${user.avatarColor} flex items-center justify-center text-white font-bold text-xl`}
                >
                  {user.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{user.name}</h4>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
              </div>
              <div className="relative group">
                <button className="p-1 hover:bg-muted rounded-lg">
                  <MoreVertical className="w-5 h-5 text-muted-foreground" />
                </button>
                <div className="absolute right-0 top-full mt-1 w-40 bg-background border border-border/50 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                  <div className="p-2 space-y-1">
                    <button
                      onClick={() => onViewUser(user)}
                      className="w-full flex items-center gap-2 p-2 rounded-lg hover:bg-muted text-sm"
                    >
                      <Eye className="w-4 h-4" />
                      Voir profil
                    </button>
                    <button
                      onClick={() => onEditUser(user)}
                      className="w-full flex items-center gap-2 p-2 rounded-lg hover:bg-muted text-sm"
                    >
                      <Edit2 className="w-4 h-4" />
                      Modifier
                    </button>
                    <button
                      onClick={() => onDeleteUser(user.id)}
                      className="w-full flex items-center gap-2 p-2 rounded-lg hover:bg-red-500/10 text-red-600 text-sm"
                    >
                      <Trash2 className="w-4 h-4" />
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <StatusBadge status={user.status} type="user" />
              <span
                className={`px-2 py-1 rounded-full text-xs ${
                  user.role === "vip"
                    ? "bg-purple-500/10 text-purple-600"
                    : user.role === "admin"
                      ? "bg-red-500/10 text-red-600"
                      : user.role === "manager"
                        ? "bg-blue-500/10 text-blue-600"
                        : "bg-gray-500/10 text-gray-600"
                }`}
              >
                {user.role === "vip"
                  ? "VIP"
                  : user.role === "admin"
                    ? "Admin"
                    : user.role === "manager"
                      ? "Manager"
                      : "Client"}
              </span>
              {user.membershipLevel && (
                <span
                  className={`px-2 py-1 rounded-full text-xs ${
                    user.membershipLevel === "platinum"
                      ? "bg-gradient-to-r from-amber-500/10 to-yellow-500/10 text-amber-600"
                      : user.membershipLevel === "premium"
                        ? "bg-gradient-to-r from-blue-500/10 to-cyan-500/10 text-blue-600"
                        : "bg-gray-500/10 text-gray-600"
                  }`}
                >
                  {user.membershipLevel}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="text-center p-2 bg-gradient-to-br from-blue-500/5 to-blue-500/10 rounded-lg">
                <div className="text-lg font-bold text-foreground">
                  {user.totalBookings}
                </div>
                <div className="text-xs text-muted-foreground">
                  Réservations
                </div>
              </div>
              <div className="text-center p-2 bg-gradient-to-br from-emerald-500/5 to-emerald-500/10 rounded-lg">
                <div className="text-lg font-bold text-foreground">
                  ${user.totalSpent}
                </div>
                <div className="text-xs text-muted-foreground">
                  Total dépensé
                </div>
              </div>
            </div>

            <div className="text-xs text-muted-foreground">
              <div className="flex items-center gap-1 mb-1">
                <Calendar className="w-3 h-3" />
                Membre depuis {new Date(user.joinedDate).toLocaleDateString()}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Dernière connexion{" "}
                {new Date(user.lastLogin).toLocaleDateString()}
              </div>
            </div>
          </DashboardCard>
        ))}
      </div>
    )}
  </motion.div>
);

const AnalyticsTab = ({ stats, cars, bookings, users, onExport }) => (
  <motion.div
    variants={fadeInUp}
    initial="hidden"
    animate="visible"
    className="space-y-6"
  >
    <div className="flex items-center justify-between flex-wrap gap-4">
      <div>
        <h2 className="text-2xl font-bold text-foreground">
          Analytiques & Insights
        </h2>
        <p className="text-muted-foreground">
          Données en temps réel et analyses approfondies
        </p>
      </div>
      <div className="flex items-center gap-3">
        <select className="bg-input border border-border/50 rounded-xl px-4 py-2.5 text-sm">
          <option>30 derniers jours</option>
          <option>Ce trimestre</option>
          <option>Année en cours</option>
          <option>Année précédente</option>
        </select>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onExport("analytics")}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-blue-600 text-white shadow-lg shadow-primary/25"
        >
          <Download className="w-5 h-5" />
          Exporter les données
        </motion.button>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {[
        {
          title: "Revenue total",
          value: `$${cars.reduce((sum, car) => sum + car.pricePerDay * car.bookings * 5, 0).toLocaleString()}`,
          change: "+12.5%",
          icon: DollarSign,
          color: "from-emerald-500 to-green-600",
          trend: "up",
        },
        {
          title: "Clients fidèles",
          value: `${users.filter((u) => u.totalBookings > 5).length}`,
          change: "+8.2%",
          icon: Users,
          color: "from-purple-500 to-pink-600",
          trend: "up",
        },
        {
          title: "Taux d'occupation",
          value: `${Math.round((cars.filter((c) => c.status === "booked").length / cars.length) * 100)}%`,
          change: "+5.3%",
          icon: Activity,
          color: "from-blue-500 to-cyan-600",
          trend: "up",
        },
        {
          title: "Satisfaction",
          value:
            cars.length > 0
              ? `${(cars.reduce((sum, car) => sum + car.rating, 0) / cars.length).toFixed(1)}/5`
              : "0.0/5",
          change: "+0.3",
          icon: Star,
          color: "from-amber-500 to-orange-600",
          trend: "up",
        },
      ].map((stat, index) => {
        const Icon = stat.icon;
        return (
          <DashboardCard key={index} className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color}`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div
                className={`flex items-center gap-1 text-sm font-medium ${stat.trend === "up" ? "text-emerald-600" : "text-red-600"}`}
              >
                {stat.trend === "up" ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                {stat.change}
              </div>
            </div>
            <div className="text-3xl font-bold text-foreground mb-1">
              {stat.value}
            </div>
            <div className="text-sm text-muted-foreground">{stat.title}</div>
          </DashboardCard>
        );
      })}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Performance Chart */}
      <DashboardCard className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-foreground">
            Performance mensuelle
          </h3>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <select className="bg-transparent text-sm text-muted-foreground">
              <option>Revenue</option>
              <option>Réservations</option>
              <option>Clients</option>
            </select>
          </div>
        </div>
        <div className="h-64 flex items-center justify-center bg-gradient-to-br from-muted/30 to-muted/10 rounded-xl">
          <div className="text-center">
            <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">Graphique de performance</p>
            <p className="text-sm text-muted-foreground/70">
              Visualisation des données à implémenter
            </p>
          </div>
        </div>
      </DashboardCard>

      {/* Car Type Distribution */}
      <DashboardCard className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-foreground">
            Répartition par type
          </h3>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <PieChart className="w-4 h-4" />
            Répartition
          </div>
        </div>
        <div className="space-y-4">
          {[
            {
              type: "Sport",
              count: cars.filter((c) => c.pricePerDay > 800).length,
              color: "bg-red-500",
            },
            {
              type: "Luxe",
              count: cars.filter(
                (c) => c.pricePerDay > 400 && c.pricePerDay <= 800,
              ).length,
              color: "bg-blue-500",
            },
            {
              type: "Économique",
              count: cars.filter((c) => c.pricePerDay <= 400).length,
              color: "bg-emerald-500",
            },
            {
              type: "Électrique",
              count: cars.filter((c) => c.fuelType === "electric").length,
              color: "bg-purple-500",
            },
          ].map((item, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">
                  {item.type}
                </span>
                <span className="text-sm font-bold text-foreground">
                  {item.count}
                </span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(item.count / cars.length) * 100}%` }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  className={`h-full ${item.color} rounded-full`}
                />
              </div>
            </div>
          ))}
        </div>
      </DashboardCard>
    </div>

    {/* Insights */}
    <DashboardCard className="p-6">
      <h3 className="text-lg font-bold text-foreground mb-6">
        Insights et recommandations
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-br from-blue-500/5 to-blue-500/10 rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-5 h-5 text-blue-500" />
            <h4 className="font-semibold text-foreground">Opportunité</h4>
          </div>
          <p className="text-sm text-muted-foreground">
            Augmenter le parc électrique de 20% pourrait attirer 15% de clients
            supplémentaires.
          </p>
        </div>
        <div className="p-4 bg-gradient-to-br from-emerald-500/5 to-emerald-500/10 rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-emerald-500" />
            <h4 className="font-semibold text-foreground">Performance</h4>
          </div>
          <p className="text-sm text-muted-foreground">
            Les voitures sportives génèrent 45% du revenue total avec seulement
            30% du parc.
          </p>
        </div>
        <div className="p-4 bg-gradient-to-br from-amber-500/5 to-amber-500/10 rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-5 h-5 text-amber-500" />
            <h4 className="font-semibold text-foreground">Objectif</h4>
          </div>
          <p className="text-sm text-muted-foreground">
            Atteindre 85% de taux d'occupation d'ici la fin du trimestre.
          </p>
        </div>
      </div>
    </DashboardCard>
  </motion.div>
);

// Variants d'animation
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
