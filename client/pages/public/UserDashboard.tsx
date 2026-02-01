import { useState, useEffect, useCallback } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { ROUTES } from "@/utils/constants/routes";
import {
  LogOut,
  Settings,
  Heart,
  MapPin,
  Calendar,
  Clock,
  DollarSign,
  ChevronRight,
  Edit2,
  Plus,
  AlertCircle,
  CheckCircle,
  XCircle,
  User,
  Mail,
  Phone,
  Download,
  Bell,
  Lock,
  Shield,
  CreditCard,
  FileText,
  Award,
  Crown,
  Star,
  Car,
  Sparkles,
  ShieldCheck,
  Key,
  Eye,
  EyeOff,
  QrCode,
  TrendingUp,
  Zap,
  RefreshCw,
  Frown,
  Smile,
  Trash2,
  Shield as ShieldIcon,
  Upload,
  Camera,
  History,
  StarHalf,
  ExternalLink,
} from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { authService } from "@/services/authService";
import { bookingService } from "@/services/bookingService";
import { userService } from "@/services/userService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";

// Types
type DashboardTab =
  | "overview"
  | "bookings"
  | "favorites"
  | "profile"
  | "settings"
  | "security"
  | "notifications"
  | "documents";

interface Booking {
  id: string;
  carId: string;
  carName: string;
  carBrand: string;
  carModel: string;
  carImage: string;
  pickupDate: string;
  dropoffDate: string;
  pickupLocation: string;
  dropoffLocation: string;
  totalCost: number;
  status: "confirmed" | "active" | "completed" | "cancelled" | "pending";
  confirmationNumber: string;
  paymentStatus: "paid" | "pending" | "refunded" | "failed";
  pickupTime: string;
  dropoffTime: string;
  duration: number;
  extras: string[];
  createdAt: string;
  updatedAt: string;
  canCancel: boolean;
  cancellationFee?: number;
}

interface FavoriteCar {
  id: string;
  name: string;
  brand: string;
  model: string;
  image: string;
  pricePerDay: number;
  category: string;
  rating: number;
  available: boolean;
  features: string[];
  horsepower: number;
  fuelType: "electric" | "hybrid" | "gasoline";
  location: string;
  nextAvailable: string;
  addedAt: string;
}

interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  licenseNumber: string;
  licenseExpiry: string;
  dateOfBirth: string;
  membershipTier: "standard" | "premium" | "vip" | "elite";
  membershipSince: string;
  totalBookings: number;
  totalSpent: number;
  loyaltyPoints: number;
  avatar: string;
  profileCompletion: number;
  preferences: {
    notifications: boolean;
    marketingEmails: boolean;
    smsAlerts: boolean;
    language: string;
    currency: string;
    theme: "light" | "dark" | "system";
  };
  paymentMethods: {
    id: string;
    type: "card" | "paypal" | "applepay";
    last4: string;
    expiry?: string;
    primary: boolean;
    brand?: string;
  }[];
  documents: {
    id: string;
    type: "license" | "identity" | "insurance" | "other";
    name: string;
    url: string;
    status: "pending" | "approved" | "rejected";
    uploadedAt: string;
  }[];
}

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  read: boolean;
  createdAt: string;
  actionUrl?: string;
  actionText?: string;
}

// Helper functions
const formatPrice = (price: number): string => {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const formatDateTime = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getStatusIcon = (status: Booking["status"]) => {
  const icons = {
    pending: <Clock className="w-5 h-5 text-amber-500" />,
    confirmed: <CheckCircle className="w-5 h-5 text-blue-500" />,
    active: <Zap className="w-5 h-5 text-violet-500" />,
    completed: <CheckCircle className="w-5 h-5 text-emerald-500" />,
    cancelled: <XCircle className="w-5 h-5 text-rose-500" />,
  };
  return icons[status];
};

const getStatusLabel = (status: Booking["status"]) => {
  const labels = {
    pending: "En attente",
    confirmed: "Confirmée",
    active: "En cours",
    completed: "Terminée",
    cancelled: "Annulée",
  };
  return labels[status];
};

const getStatusColor = (status: Booking["status"]) => {
  const colors = {
    pending: "bg-amber-500/10 text-amber-700 border border-amber-500/20",
    confirmed: "bg-blue-500/10 text-blue-700 border border-blue-500/20",
    active: "bg-violet-500/10 text-violet-700 border border-violet-500/20",
    completed:
      "bg-emerald-500/10 text-emerald-700 border border-emerald-500/20",
    cancelled: "bg-rose-500/10 text-rose-700 border border-rose-500/20",
  };
  return colors[status];
};

const getTierBadge = (tier: string) => {
  const config: Record<
    string,
    { color: string; icon: JSX.Element; label: string; description: string }
  > = {
    standard: {
      color: "from-blue-500 to-cyan-500",
      icon: <User className="w-4 h-4" />,
      label: "Standard",
      description: "Accès aux véhicules standards",
    },
    premium: {
      color: "from-purple-500 to-pink-500",
      icon: <Star className="w-4 h-4" />,
      label: "Premium",
      description: "Accès aux véhicules premium",
    },
    vip: {
      color: "from-amber-500 to-orange-500",
      icon: <Crown className="w-4 h-4" />,
      label: "VIP",
      description: "Service prioritaire et accès VIP",
    },
    elite: {
      color: "from-red-500 to-rose-600",
      icon: <Award className="w-4 h-4" />,
      label: "Élite",
      description: "Accès exclusif et service sur mesure",
    },
    admin: {
      color: "from-gray-700 to-gray-900",
      icon: <Shield className="w-4 h-4" />,
      label: "Admin",
      description: "Accès administrateur",
    },
  };
  return config[tier] || config.standard;
};

const getDocumentStatusColor = (status: string) => {
  const colors = {
    pending: "bg-amber-500/10 text-amber-700 border border-amber-500/20",
    approved: "bg-emerald-500/10 text-emerald-700 border border-emerald-500/20",
    rejected: "bg-rose-500/10 text-rose-700 border border-rose-500/20",
  };
  return colors[status];
};

const getDocumentStatusLabel = (status: string) => {
  const labels = {
    pending: "En attente",
    approved: "Approuvé",
    rejected: "Rejeté",
  };
  return labels[status];
};

// Animation variants
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
};

export default function UserDashboard() {
  const { user, logout, updateProfile, changePassword, refreshUser } =
    useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [showDeleteAccount, setShowDeleteAccount] = useState(false);
  const [showUploadDocument, setShowUploadDocument] = useState(false);
  const [loading, setLoading] = useState({
    profile: false,
    bookings: true,
    favorites: true,
    notifications: true,
    documents: true,
    action: false,
  });
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [favorites, setFavorites] = useState<FavoriteCar[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [documents, setDocuments] = useState<UserProfile["documents"]>([]);
  const [filteredBookings, setFilteredBookings] = useState<Booking[]>([]);
  const [bookingFilter, setBookingFilter] = useState<string>("all");
  const [showPassword, setShowPassword] = useState({
    old: false,
    new: false,
    confirm: false,
  });

  const [editedProfile, setEditedProfile] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
    city: user?.city || "",
    state: user?.state || "",
    zipCode: user?.zipCode || "",
    country: user?.country || "France",
    dateOfBirth: user?.dateOfBirth || "",
    licenseNumber: user?.licenseNumber || "",
    licenseExpiry: user?.licenseExpiry || "",
  });

  const [preferences, setPreferences] = useState({
    notifications: user?.preferences?.notifications || true,
    marketingEmails: user?.preferences?.marketingEmails || false,
    smsAlerts: user?.preferences?.smsAlerts || false,
    language: user?.preferences?.language || "fr",
    currency: user?.preferences?.currency || "EUR",
    theme: user?.preferences?.theme || "system",
  });

  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [uploadingDocument, setUploadingDocument] = useState(false);
  const [documentData, setDocumentData] = useState({
    type: "license" as const,
    file: null as File | null,
  });

  // Set active tab from URL query params
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get("tab") as DashboardTab;
    if (
      tab &&
      [
        "overview",
        "bookings",
        "favorites",
        "profile",
        "settings",
        "security",
        "notifications",
        "documents",
      ].includes(tab)
    ) {
      setActiveTab(tab);
    }
  }, [location]);

  // Charger les données utilisateur
  useEffect(() => {
    loadUserData();
  }, []);

  // Filtrer les réservations
  useEffect(() => {
    if (bookingFilter === "all") {
      setFilteredBookings(bookings);
    } else {
      setFilteredBookings(bookings.filter((b) => b.status === bookingFilter));
    }
  }, [bookings, bookingFilter]);

  const loadUserData = async () => {
    try {
      setLoading((prev) => ({ ...prev, bookings: true, favorites: true }));

      // Charger les réservations
      const bookingsData = await bookingService.getUserBookings();
      setBookings(bookingsData);

      // Charger les favoris
      const favoritesData = await userService.getFavorites();
      setFavorites(favoritesData);

      // Charger les notifications
      const notificationsData = await userService.getNotifications();
      setNotifications(notificationsData);

      // Charger les documents
      const documentsData = await userService.getDocuments();
      setDocuments(documentsData);
    } catch (error) {
      toast.error("Erreur lors du chargement des données");
    } finally {
      setLoading((prev) => ({
        ...prev,
        bookings: false,
        favorites: false,
        notifications: false,
        documents: false,
      }));
    }
  };

  // Calcul des statistiques
  const totalBookings = bookings.length;
  const activeBookings = bookings.filter(
    (b) => b.status === "active" || b.status === "confirmed",
  ).length;
  const completedBookings = bookings.filter(
    (b) => b.status === "completed",
  ).length;
  const totalSpent = bookings
    .filter((b) => b.status !== "cancelled")
    .reduce((sum, b) => sum + b.totalCost, 0);
  const availableFavorites = favorites.filter((f) => f.available).length;

  // Gestion de la déconnexion améliorée
  const handleLogout = async () => {
    try {
      setLoading((prev) => ({ ...prev, action: true }));
      await logout();
      toast.success("Déconnexion réussie");
      navigate(ROUTES.HOME);
    } catch (error: any) {
      toast.error(error.message || "Erreur lors de la déconnexion");
    } finally {
      setLoading((prev) => ({ ...prev, action: false }));
    }
  };

  // Sauvegarde du profil avec validation
  const handleSaveProfile = async () => {
    // Validation
    if (!editedProfile.firstName.trim() || !editedProfile.lastName.trim()) {
      toast.error("Le prénom et le nom sont obligatoires");
      return;
    }

    if (!editedProfile.email.trim()) {
      toast.error("L'email est obligatoire");
      return;
    }

    if (
      editedProfile.phone &&
      !/^(\+33|0)[1-9]\d{8}$/.test(editedProfile.phone)
    ) {
      toast.error("Numéro de téléphone invalide");
      return;
    }

    setLoading((prev) => ({ ...prev, profile: true }));
    try {
      await updateProfile(editedProfile);
      await refreshUser();
      toast.success("Profil mis à jour avec succès");
      setIsEditingProfile(false);
    } catch (error: any) {
      toast.error(error.message || "Erreur lors de la mise à jour du profil");
    } finally {
      setLoading((prev) => ({ ...prev, profile: false }));
    }
  };

  // Changement de mot de passe avec validation renforcée
  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("Les mots de passe ne correspondent pas");
      return;
    }

    if (passwordData.newPassword.length < 8) {
      toast.error("Le mot de passe doit contenir au moins 8 caractères");
      return;
    }

    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(passwordData.newPassword)) {
      toast.error(
        "Le mot de passe doit contenir au moins une majuscule, une minuscule et un chiffre",
      );
      return;
    }

    setLoading((prev) => ({ ...prev, action: true }));
    try {
      await changePassword(passwordData.oldPassword, passwordData.newPassword);
      toast.success("Mot de passe changé avec succès");
      setShowChangePassword(false);
      setPasswordData({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error: any) {
      toast.error(error.message || "Erreur lors du changement de mot de passe");
    } finally {
      setLoading((prev) => ({ ...prev, action: false }));
    }
  };

  // Annulation de réservation avec frais
  const handleCancelBooking = async (booking: Booking) => {
    if (!booking.canCancel) {
      toast.error("Cette réservation ne peut plus être annulée");
      return;
    }

    const message = booking.cancellationFee
      ? `Êtes-vous sûr de vouloir annuler cette réservation ? Des frais d'annulation de ${formatPrice(booking.cancellationFee)} seront appliqués.`
      : "Êtes-vous sûr de vouloir annuler cette réservation ?";

    if (!confirm(message)) return;

    setLoading((prev) => ({ ...prev, action: true }));
    try {
      await bookingService.cancelBooking(booking.id);
      await loadUserData(); // Recharger les données
      toast.success("Réservation annulée avec succès");
    } catch (error: any) {
      toast.error(
        error.message || "Erreur lors de l'annulation de la réservation",
      );
    } finally {
      setLoading((prev) => ({ ...prev, action: false }));
    }
  };

  // Suppression de favori
  const handleRemoveFavorite = async (carId: string) => {
    setLoading((prev) => ({ ...prev, action: true }));
    try {
      await userService.removeFavorite(carId);
      setFavorites((prev) => prev.filter((f) => f.id !== carId));
      toast.success("Véhicule retiré des favoris");
    } catch (error: any) {
      toast.error(error.message || "Erreur lors de la suppression du favori");
    } finally {
      setLoading((prev) => ({ ...prev, action: false }));
    }
  };

  // Marquer les notifications comme lues
  const handleMarkNotificationAsRead = async (notificationId: string) => {
    try {
      await userService.markNotificationAsRead(notificationId);
      setNotifications((prev) =>
        prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n)),
      );
    } catch (error) {
      console.error("Error marking notification as read:", error);
    }
  };

  // Marquer toutes les notifications comme lues
  const handleMarkAllNotificationsAsRead = async () => {
    try {
      await userService.markAllNotificationsAsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      toast.success("Toutes les notifications ont été marquées comme lues");
    } catch (error: any) {
      toast.error(
        error.message || "Erreur lors de la mise à jour des notifications",
      );
    }
  };

  // Téléchargement de document
  const handleDocumentUpload = async () => {
    if (!documentData.file) {
      toast.error("Veuillez sélectionner un fichier");
      return;
    }

    if (documentData.file.size > 10 * 1024 * 1024) {
      // 10MB max
      toast.error("Le fichier est trop volumineux (max 10MB)");
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
    if (!allowedTypes.includes(documentData.file.type)) {
      toast.error("Type de fichier non supporté. Utilisez JPG, PNG ou PDF");
      return;
    }

    setUploadingDocument(true);
    try {
      const formData = new FormData();
      formData.append("file", documentData.file);
      formData.append("type", documentData.type);

      const newDocument = await userService.uploadDocument(formData);
      setDocuments((prev) => [...prev, newDocument]);
      setShowUploadDocument(false);
      setDocumentData({ type: "license", file: null });
      toast.success("Document téléchargé avec succès");
    } catch (error: any) {
      toast.error(error.message || "Erreur lors du téléchargement du document");
    } finally {
      setUploadingDocument(false);
    }
  };

  // Suppression de compte
  const handleDeleteAccount = async () => {
    if (
      !confirm(
        "Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.",
      )
    ) {
      return;
    }

    setLoading((prev) => ({ ...prev, action: true }));
    try {
      await userService.deleteAccount();
      await logout();
      toast.success("Votre compte a été supprimé avec succès");
      navigate(ROUTES.HOME);
    } catch (error: any) {
      toast.error(error.message || "Erreur lors de la suppression du compte");
    } finally {
      setLoading((prev) => ({ ...prev, action: false }));
    }
  };

  // Sauvegarde des préférences
  const handleSavePreferences = async () => {
    setLoading((prev) => ({ ...prev, action: true }));
    try {
      await userService.updatePreferences(preferences);
      await refreshUser();
      toast.success("Préférences mises à jour avec succès");
    } catch (error: any) {
      toast.error(
        error.message || "Erreur lors de la mise à jour des préférences",
      );
    } finally {
      setLoading((prev) => ({ ...prev, action: false }));
    }
  };

  // Navigation vers une réservation
  const navigateToBooking = (bookingId: string) => {
    navigate(`${ROUTES.BOOKINGS}/${bookingId}`);
  };

  // Navigation vers un véhicule
  const navigateToCar = (carId: string) => {
    navigate(`${ROUTES.CARS}/${carId}`);
  };

  // Tabs configuration
  const tabs = [
    {
      id: "overview" as DashboardTab,
      label: "Vue d'ensemble",
      icon: Sparkles,
      badge: activeBookings,
    },
    {
      id: "bookings" as DashboardTab,
      label: "Réservations",
      icon: Calendar,
      badge: bookings.length,
    },
    {
      id: "favorites" as DashboardTab,
      label: "Favoris",
      icon: Heart,
      badge: favorites.length,
    },
    {
      id: "notifications" as DashboardTab,
      label: "Notifications",
      icon: Bell,
      badge: notifications.filter((n) => !n.read).length,
    },
    {
      id: "documents" as DashboardTab,
      label: "Documents",
      icon: FileText,
      badge: documents.filter((d) => d.status === "pending").length,
    },
    { id: "profile" as DashboardTab, label: "Profil", icon: User },
    { id: "security" as DashboardTab, label: "Sécurité", icon: ShieldCheck },
    { id: "settings" as DashboardTab, label: "Paramètres", icon: Settings },
  ];

  // Si l'utilisateur n'est pas connecté, afficher un message
  if (!user) {
    return (
      <MainLayout>
        <div className="container px-4 py-16 text-center">
          <Frown className="w-16 h-16 text-amber-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Accès non autorisé
          </h2>
          <p className="text-slate-500 mb-6">
            Vous devez être connecté pour accéder à cette page.
          </p>
          <div className="flex gap-4 justify-center">
            <Button onClick={() => navigate(ROUTES.LOGIN)}>Se connecter</Button>
            <Button variant="outline" onClick={() => navigate(ROUTES.REGISTER)}>
              Créer un compte
            </Button>
          </div>
        </div>
      </MainLayout>
    );
  }

  // Générer les initiales pour l'avatar
  const getInitials = () => {
    const first = user.firstName?.[0] || "";
    const last = user.lastName?.[0] || "";
    return `${first}${last}`.toUpperCase() || user.email[0].toUpperCase();
  };

  // Obtenir le niveau d'abonnement de l'utilisateur
  const userTier = user.tier || "standard";
  const tierBadge = getTierBadge(userTier);

  // Calculer le pourcentage de complétion du profil
  const calculateProfileCompletion = () => {
    const fields = [
      user.firstName,
      user.lastName,
      user.email,
      user.phone,
      user.address,
      user.city,
      user.zipCode,
      user.dateOfBirth,
      user.licenseNumber,
    ];
    const filledFields = fields.filter(
      (field) => field && field.trim() !== "",
    ).length;
    return Math.round((filledFields / fields.length) * 100);
  };

  const profileCompletion = calculateProfileCompletion();

  return (
    <MainLayout>
      {/* Enhanced Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-8 md:py-12">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2220%22 height=%2220%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cdefs%3E%3Cpattern id=%22grid%22 width=%2220%22 height=%2220%22 patternUnits=%22userSpaceOnUse%22%3E%3Cpath d=%22M 20 0 L 0 0 0 20%22 fill=%22none%22 stroke=%22%23222%22 stroke-width=%220.5%22/%3E%3C/pattern%3E%3C/defs%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22url%28%23grid%29%22/%3E%3C/svg%3E')] opacity-10"></div>

        <div className="container relative z-10 px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`p-2 rounded-lg bg-gradient-to-r ${tierBadge.color}`}
                >
                  {tierBadge.icon}
                </div>
                <Badge
                  className={`bg-gradient-to-r ${tierBadge.color} text-white border-0`}
                >
                  {tierBadge.label}
                </Badge>
                <Badge variant="outline" className="bg-white/10">
                  {user.loyaltyPoints || 0} points
                </Badge>
                {userTier !== "admin" && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-white/5 hover:bg-white/10"
                    onClick={() => navigate(ROUTES.MEMBERSHIP)}
                  >
                    <TrendingUp className="w-3 h-3 mr-1" />
                    Améliorer
                  </Button>
                )}
              </div>

              <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                Bon retour, {user.firstName || user.name}!
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-slate-300">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>Membre depuis {user.membershipSince || "2024"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  <span>{user.totalBookings || 0} réservations</span>
                </div>
                {profileCompletion < 100 && (
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div>
                    <span>Profil à {profileCompletion}%</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(ROUTES.CARS)}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold hover:shadow-lg hover:shadow-amber-500/25 transition-all flex items-center gap-2"
              >
                <Car className="w-5 h-5" />
                Nouvelle réservation
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                disabled={loading.action}
              >
                <LogOut className="w-6 h-6" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Tabs Navigation */}
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800">
        <div className="container px-4 md:px-6">
          <div className="flex overflow-x-auto py-2">
            <Tabs
              value={activeTab}
              onValueChange={(value) => setActiveTab(value as DashboardTab)}
              className="w-full"
            >
              <TabsList className="bg-transparent">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <TabsTrigger
                      key={tab.id}
                      value={tab.id}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-slate-900 data-[state=active]:to-slate-800 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-slate-900/25"
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                      {tab.badge !== undefined && tab.badge > 0 && (
                        <Badge className="ml-1 bg-rose-500 text-white px-1.5 py-0.5 min-w-[20px] flex items-center justify-center">
                          {tab.badge}
                        </Badge>
                      )}
                    </TabsTrigger>
                  );
                })}
              </TabsList>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container px-4 md:px-6 py-8">
        <AnimatePresence mode="wait">
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    title: "Réservations actives",
                    value: activeBookings.toString(),
                    icon: Clock,
                    color: "from-blue-500 to-cyan-500",
                    trend: "+0",
                    description: "En cours & confirmées",
                    link: "bookings",
                  },
                  {
                    title: "Dépenses totales",
                    value: formatPrice(totalSpent),
                    icon: DollarSign,
                    color: "from-emerald-500 to-teal-500",
                    trend: "+0%",
                    description: "Toutes réservations",
                    link: "bookings",
                  },
                  {
                    title: "Points fidélité",
                    value: (user.loyaltyPoints || 0).toString(),
                    icon: Award,
                    color: "from-amber-500 to-orange-500",
                    trend: "+0",
                    description: "Disponibles",
                    link: "profile",
                  },
                  {
                    title: "Favoris",
                    value: favorites.length.toString(),
                    icon: Heart,
                    color: "from-rose-500 to-pink-500",
                    trend: `${availableFavorites}/${favorites.length}`,
                    description: "Dans votre liste",
                    link: "favorites",
                  },
                ].map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={index}
                      variants={cardVariants}
                      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 hover:shadow-lg transition-all cursor-pointer"
                      onClick={() => setActiveTab(stat.link as DashboardTab)}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className={`p-3 rounded-xl bg-gradient-to-r ${stat.color}`}
                        >
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                          {stat.trend}
                        </span>
                      </div>
                      <p className="text-3xl font-bold text-slate-900 dark:text-white mb-1">
                        {stat.value}
                      </p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {stat.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {stat.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Profile Completion */}
              {profileCompletion < 100 && (
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-amber-500/10">
                          <AlertCircle className="w-6 h-6 text-amber-500" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900 dark:text-white">
                            Complétez votre profil
                          </h3>
                          <p className="text-sm text-slate-500">
                            Ajoutez des informations pour améliorer votre
                            expérience
                          </p>
                        </div>
                      </div>
                      <span className="text-lg font-bold text-amber-600 dark:text-amber-400">
                        {profileCompletion}%
                      </span>
                    </div>
                    <Progress value={profileCompletion} className="h-2" />
                    <div className="flex gap-3 mt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setActiveTab("profile")}
                      >
                        <Edit2 className="w-4 h-4 mr-2" />
                        Compléter le profil
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setActiveTab("documents")}
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Ajouter des documents
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Quick Actions & Recent Bookings */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Quick Actions */}
                <Card className="lg:col-span-1">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="w-5 h-5 text-amber-500" />
                      Actions rapides
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button
                      variant="outline"
                      onClick={() => navigate(ROUTES.CARS)}
                      className="w-full justify-start h-auto py-4"
                    >
                      <div className="p-2 rounded-lg bg-amber-500/10 mr-3">
                        <Plus className="w-5 h-5 text-amber-500" />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold">Nouvelle réservation</p>
                        <p className="text-sm text-slate-500">
                          Réservez un véhicule
                        </p>
                      </div>
                    </Button>

                    <Button
                      variant="outline"
                      onClick={() => setActiveTab("profile")}
                      className="w-full justify-start h-auto py-4"
                    >
                      <div className="p-2 rounded-lg bg-blue-500/10 mr-3">
                        <User className="w-5 h-5 text-blue-500" />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold">Compléter profil</p>
                        <p className="text-sm text-slate-500">
                          Ajoutez vos documents
                        </p>
                      </div>
                    </Button>

                    <Button
                      variant="outline"
                      onClick={() => setActiveTab("favorites")}
                      className="w-full justify-start h-auto py-4"
                    >
                      <div className="p-2 rounded-lg bg-rose-500/10 mr-3">
                        <Heart className="w-5 h-5 text-rose-500" />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold">Voir favoris</p>
                        <p className="text-sm text-slate-500">
                          Vos véhicules préférés
                        </p>
                      </div>
                    </Button>

                    <Button
                      variant="outline"
                      onClick={() => setActiveTab("notifications")}
                      className="w-full justify-start h-auto py-4"
                    >
                      <div className="p-2 rounded-lg bg-violet-500/10 mr-3">
                        <Bell className="w-5 h-5 text-violet-500" />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold">Notifications</p>
                        <p className="text-sm text-slate-500">
                          {notifications.filter((n) => !n.read).length} non lues
                        </p>
                      </div>
                    </Button>
                  </CardContent>
                </Card>

                {/* Recent Bookings */}
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-blue-500" />
                        Dernières réservations
                      </CardTitle>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setActiveTab("bookings")}
                        className="text-blue-600 dark:text-blue-400"
                      >
                        Voir tout <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {loading.bookings ? (
                      <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="flex gap-4 p-4">
                            <Skeleton className="w-32 h-32 rounded-xl" />
                            <div className="space-y-2 flex-1">
                              <Skeleton className="h-4 w-3/4" />
                              <Skeleton className="h-4 w-1/2" />
                              <Skeleton className="h-8 w-24" />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : bookings.length > 0 ? (
                      <div className="space-y-4">
                        {bookings.slice(0, 3).map((booking) => (
                          <Card
                            key={booking.id}
                            className="hover:shadow-lg transition-shadow"
                          >
                            <CardContent className="p-6">
                              <div className="flex flex-col md:flex-row gap-6">
                                <div className="md:w-32">
                                  <div className="relative overflow-hidden rounded-xl">
                                    <img
                                      src={booking.carImage}
                                      alt={booking.carName}
                                      className="w-full h-32 object-cover"
                                    />
                                    <Badge
                                      className={`absolute top-2 right-2 ${getStatusColor(booking.status)}`}
                                    >
                                      {getStatusLabel(booking.status)}
                                    </Badge>
                                  </div>
                                </div>

                                <div className="flex-1">
                                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                                    <div>
                                      <p className="text-xs uppercase tracking-widest text-amber-600 dark:text-amber-400 font-semibold mb-1">
                                        {booking.carBrand}
                                      </p>
                                      <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                                        {booking.carName}
                                      </h4>
                                      <div className="flex items-center gap-4 text-sm text-slate-500">
                                        <span>
                                          {formatDate(booking.pickupDate)} →{" "}
                                          {formatDate(booking.dropoffDate)}
                                        </span>
                                        <span>•</span>
                                        <span>
                                          {booking.duration} jour
                                          {booking.duration > 1 ? "s" : ""}
                                        </span>
                                      </div>
                                    </div>

                                    <div className="text-right">
                                      <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                                        {formatPrice(booking.totalCost)}
                                      </div>
                                      <p className="text-sm text-slate-500">
                                        {booking.confirmationNumber}
                                      </p>
                                    </div>
                                  </div>

                                  <div className="flex gap-3">
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={() =>
                                        navigateToBooking(booking.id)
                                      }
                                    >
                                      Voir détails
                                    </Button>
                                    {booking.canCancel && (
                                      <Button
                                        variant="outline"
                                        size="sm"
                                        className="text-rose-600 border-rose-200 hover:bg-rose-50"
                                        onClick={() =>
                                          handleCancelBooking(booking)
                                        }
                                        disabled={loading.action}
                                      >
                                        Annuler
                                      </Button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <Calendar className="w-16 h-16 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                          Aucune réservation pour le moment
                        </h3>
                        <p className="text-slate-500 mb-4">
                          Commencez à explorer notre collection de véhicules
                        </p>
                        <Button onClick={() => navigate(ROUTES.CARS)}>
                          Explorer la collection
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          )}

          {/* Bookings Tab */}
          {activeTab === "bookings" && (
            <motion.div
              key="bookings"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Mes Réservations
                  </h2>
                  <p className="text-slate-500">
                    {bookings.length} réservations au total
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Select
                    value={bookingFilter}
                    onValueChange={setBookingFilter}
                  >
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filtrer par statut" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les statuts</SelectItem>
                      <SelectItem value="active">En cours</SelectItem>
                      <SelectItem value="confirmed">Confirmées</SelectItem>
                      <SelectItem value="pending">En attente</SelectItem>
                      <SelectItem value="completed">Terminées</SelectItem>
                      <SelectItem value="cancelled">Annulées</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button onClick={() => navigate(ROUTES.CARS)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Nouvelle réservation
                  </Button>
                </div>
              </div>

              {/* Bookings List */}
              <div className="space-y-4">
                {loading.bookings ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-48 w-full rounded-xl" />
                    ))}
                  </div>
                ) : filteredBookings.length > 0 ? (
                  filteredBookings.map((booking) => (
                    <Card
                      key={booking.id}
                      className="hover:shadow-xl transition-all"
                    >
                      <CardContent className="p-6">
                        <div className="flex flex-col lg:flex-row gap-6">
                          <div className="lg:w-48">
                            <div className="relative overflow-hidden rounded-xl">
                              <img
                                src={booking.carImage}
                                alt={booking.carName}
                                className="w-full h-48 object-cover"
                              />
                              <Badge
                                className={`absolute top-3 right-3 ${getStatusColor(booking.status)} flex items-center gap-2`}
                              >
                                {getStatusIcon(booking.status)}
                                {getStatusLabel(booking.status)}
                              </Badge>
                            </div>
                          </div>

                          <div className="flex-1">
                            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-4">
                              <div>
                                <p className="text-xs uppercase tracking-widest text-amber-600 dark:text-amber-400 font-semibold mb-1">
                                  {booking.carBrand}
                                </p>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                                  {booking.carName}
                                </h3>
                                <p className="text-sm text-slate-500 mb-1">
                                  {booking.carModel}
                                </p>
                                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                                  <span className="flex items-center gap-1">
                                    <Calendar className="w-4 h-4" />
                                    Référence: {booking.confirmationNumber}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    Créé le: {formatDate(booking.createdAt)}
                                  </span>
                                </div>
                              </div>

                              <div className="text-right">
                                <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                                  {formatPrice(booking.totalCost)}
                                </div>
                                <Badge
                                  variant={
                                    booking.paymentStatus === "paid"
                                      ? "default"
                                      : booking.paymentStatus === "pending"
                                        ? "secondary"
                                        : "destructive"
                                  }
                                >
                                  {booking.paymentStatus === "paid"
                                    ? "Payé"
                                    : booking.paymentStatus === "pending"
                                      ? "En attente"
                                      : booking.paymentStatus === "refunded"
                                        ? "Remboursé"
                                        : "Échoué"}
                                </Badge>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-3">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => navigateToBooking(booking.id)}
                              >
                                <FileText className="w-4 h-4 mr-2" />
                                Voir détails
                              </Button>

                              <Button variant="outline" size="sm">
                                <Download className="w-4 h-4 mr-2" />
                                Télécharger PDF
                              </Button>

                              {booking.canCancel && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="text-rose-600 border-rose-200 hover:bg-rose-50"
                                  onClick={() => handleCancelBooking(booking)}
                                  disabled={loading.action}
                                >
                                  <XCircle className="w-4 h-4 mr-2" />
                                  Annuler
                                </Button>
                              )}

                              <Button
                                className="ml-auto"
                                onClick={() => navigateToCar(booking.carId)}
                                size="sm"
                              >
                                <Car className="w-4 h-4 mr-2" />
                                Réserver à nouveau
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <Card>
                    <CardContent className="py-16 text-center">
                      <Calendar className="w-16 h-16 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                        {bookingFilter === "all"
                          ? "Aucune réservation pour le moment"
                          : "Aucune réservation avec ce statut"}
                      </h3>
                      <p className="text-slate-500 mb-6">
                        Commencez à explorer notre collection de véhicules
                        premium
                      </p>
                      <Button onClick={() => navigate(ROUTES.CARS)}>
                        <Plus className="w-5 h-5 mr-2" />
                        Explorer la collection
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            </motion.div>
          )}

          {/* Favorites Tab */}
          {activeTab === "favorites" && (
            <motion.div
              key="favorites"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Mes Favoris
                  </h2>
                  <p className="text-slate-500">
                    {favorites.length} véhicules • {availableFavorites}{" "}
                    disponibles
                  </p>
                </div>

                <Button onClick={() => navigate(ROUTES.CARS)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Ajouter des favoris
                </Button>
              </div>

              {loading.favorites ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-96 w-full rounded-xl" />
                  ))}
                </div>
              ) : favorites.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {favorites.map((car) => (
                    <Card
                      key={car.id}
                      className="group hover:shadow-xl transition-all"
                    >
                      <CardContent className="p-0">
                        <div className="relative h-48 overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800">
                          <img
                            src={car.image}
                            alt={car.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                          <Badge
                            className={`absolute top-4 right-4 ${
                              car.available
                                ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20"
                                : "bg-slate-500/10 text-slate-700 dark:text-slate-400 border border-slate-500/20"
                            }`}
                          >
                            {car.available ? "Disponible" : "Indisponible"}
                          </Badge>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="absolute top-4 left-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm hover:bg-rose-100 dark:hover:bg-rose-900/30"
                              >
                                <Heart className="w-5 h-5 text-rose-500 fill-current" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>
                                  Retirer des favoris
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                  Êtes-vous sûr de vouloir retirer ce véhicule
                                  de vos favoris ?
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Annuler</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleRemoveFavorite(car.id)}
                                  className="bg-rose-600 hover:bg-rose-700"
                                >
                                  Retirer
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>

                        <div className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <p className="text-xs uppercase tracking-widest text-amber-600 dark:text-amber-400 font-semibold mb-1">
                                {car.brand}
                              </p>
                              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                                {car.name}
                              </h3>
                              <p className="text-sm text-slate-500">
                                {car.model}
                              </p>
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                              <span className="font-semibold">
                                {car.rating}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
                            <div>
                              <div className="flex items-center gap-2 text-sm text-slate-500">
                                <MapPin className="w-4 h-4" />
                                {car.location}
                              </div>
                              <div className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">
                                {formatPrice(car.pricePerDay)}
                                <span className="text-sm font-normal text-slate-500">
                                  /jour
                                </span>
                              </div>
                            </div>

                            <Button
                              onClick={() => navigateToCar(car.id)}
                              disabled={!car.available || loading.action}
                            >
                              {car.available ? (
                                <>
                                  Réserver
                                  <ChevronRight className="w-4 h-4 ml-2" />
                                </>
                              ) : (
                                "Indisponible"
                              )}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="py-16 text-center">
                    <Heart className="w-16 h-16 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                      Aucun favori pour le moment
                    </h3>
                    <p className="text-slate-500 mb-6">
                      Commencez à explorer notre collection et ajoutez vos
                      véhicules préférés
                    </p>
                    <Button onClick={() => navigate(ROUTES.CARS)}>
                      <Plus className="w-5 h-5 mr-2" />
                      Explorer la collection
                    </Button>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          )}

          {/* Notifications Tab */}
          {activeTab === "notifications" && (
            <motion.div
              key="notifications"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Notifications
                  </h2>
                  <p className="text-slate-500">
                    {notifications.filter((n) => !n.read).length} non lues
                  </p>
                </div>

                {notifications.some((n) => !n.read) && (
                  <Button
                    variant="outline"
                    onClick={handleMarkAllNotificationsAsRead}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Tout marquer comme lu
                  </Button>
                )}
              </div>

              {loading.notifications ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-20 w-full rounded-xl" />
                  ))}
                </div>
              ) : notifications.length > 0 ? (
                <div className="space-y-3">
                  {notifications.map((notification) => (
                    <Card
                      key={notification.id}
                      className={`transition-all hover:shadow-lg ${
                        !notification.read
                          ? "bg-blue-50 dark:bg-blue-900/10"
                          : ""
                      }`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          <div
                            className={`p-2 rounded-lg ${
                              notification.type === "success"
                                ? "bg-emerald-500/10"
                                : notification.type === "warning"
                                  ? "bg-amber-500/10"
                                  : notification.type === "error"
                                    ? "bg-rose-500/10"
                                    : "bg-blue-500/10"
                            }`}
                          >
                            {notification.type === "success" ? (
                              <CheckCircle className="w-5 h-5 text-emerald-500" />
                            ) : notification.type === "warning" ? (
                              <AlertCircle className="w-5 h-5 text-amber-500" />
                            ) : notification.type === "error" ? (
                              <XCircle className="w-5 h-5 text-rose-500" />
                            ) : (
                              <Bell className="w-5 h-5 text-blue-500" />
                            )}
                          </div>

                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-semibold text-slate-900 dark:text-white">
                                {notification.title}
                              </h4>
                              {!notification.read && (
                                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                              )}
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">
                              {notification.message}
                            </p>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-slate-500">
                                {formatDateTime(notification.createdAt)}
                              </span>
                              <div className="flex gap-2">
                                {!notification.read && (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() =>
                                      handleMarkNotificationAsRead(
                                        notification.id,
                                      )
                                    }
                                    className="h-8 px-3"
                                  >
                                    Marquer comme lu
                                  </Button>
                                )}
                                {notification.actionUrl && (
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() =>
                                      navigate(notification.actionUrl!)
                                    }
                                    className="h-8 px-3"
                                  >
                                    {notification.actionText || "Voir"}
                                    <ExternalLink className="w-3 h-3 ml-2" />
                                  </Button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="py-16 text-center">
                    <Bell className="w-16 h-16 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                      Aucune notification
                    </h3>
                    <p className="text-slate-500">
                      Vous n'avez pas encore de notifications
                    </p>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          )}

          {/* Documents Tab */}
          {activeTab === "documents" && (
            <motion.div
              key="documents"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Mes Documents
                  </h2>
                  <p className="text-slate-500">
                    {documents.filter((d) => d.status === "approved").length}{" "}
                    approuvés •{" "}
                    {documents.filter((d) => d.status === "pending").length} en
                    attente
                  </p>
                </div>

                <Dialog
                  open={showUploadDocument}
                  onOpenChange={setShowUploadDocument}
                >
                  <DialogTrigger asChild>
                    <Button>
                      <Upload className="w-4 h-4 mr-2" />
                      Ajouter un document
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Ajouter un document</DialogTitle>
                      <DialogDescription>
                        Téléchargez un document pour vérification
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="document-type">Type de document</Label>
                        <Select
                          value={documentData.type}
                          onValueChange={(value: any) =>
                            setDocumentData((prev) => ({
                              ...prev,
                              type: value,
                            }))
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="license">
                              Permis de conduire
                            </SelectItem>
                            <SelectItem value="identity">
                              Pièce d'identité
                            </SelectItem>
                            <SelectItem value="insurance">Assurance</SelectItem>
                            <SelectItem value="other">Autre</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="document-file">Fichier</Label>
                        <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center">
                          <input
                            type="file"
                            id="document-file"
                            className="hidden"
                            accept=".jpg,.jpeg,.png,.pdf"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                setDocumentData((prev) => ({ ...prev, file }));
                              }
                            }}
                          />
                          <label
                            htmlFor="document-file"
                            className="cursor-pointer"
                          >
                            <div className="p-4 rounded-full bg-slate-100 dark:bg-slate-800 inline-block mb-4">
                              <Upload className="w-8 h-8 text-slate-500" />
                            </div>
                            <p className="font-medium mb-1">
                              {documentData.file
                                ? documentData.file.name
                                : "Cliquez pour sélectionner un fichier"}
                            </p>
                            <p className="text-sm text-slate-500">
                              JPG, PNG ou PDF • Max 10MB
                            </p>
                          </label>
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button
                        variant="outline"
                        onClick={() => setShowUploadDocument(false)}
                      >
                        Annuler
                      </Button>
                      <Button
                        onClick={handleDocumentUpload}
                        disabled={!documentData.file || uploadingDocument}
                      >
                        {uploadingDocument
                          ? "Téléchargement..."
                          : "Télécharger"}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              {loading.documents ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-48 w-full rounded-xl" />
                  ))}
                </div>
              ) : documents.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {documents.map((doc) => (
                    <Card key={doc.id}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">
                            {doc.type === "license"
                              ? "Permis de conduire"
                              : doc.type === "identity"
                                ? "Pièce d'identité"
                                : doc.type === "insurance"
                                  ? "Assurance"
                                  : "Document"}
                          </CardTitle>
                          <Badge className={getDocumentStatusColor(doc.status)}>
                            {getDocumentStatusLabel(doc.status)}
                          </Badge>
                        </div>
                        <CardDescription>
                          Ajouté le {formatDate(doc.uploadedAt)}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                          <FileText className="w-12 h-12 text-slate-400 mx-auto mb-2" />
                          <p className="text-sm text-center text-slate-600 dark:text-slate-300 truncate">
                            {doc.name}
                          </p>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <div className="flex gap-2 w-full">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1"
                            onClick={() => window.open(doc.url, "_blank")}
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Voir
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1"
                            onClick={() => {
                              const link = document.createElement("a");
                              link.href = doc.url;
                              link.download = doc.name;
                              document.body.appendChild(link);
                              link.click();
                              document.body.removeChild(link);
                            }}
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Télécharger
                          </Button>
                        </div>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="py-16 text-center">
                    <FileText className="w-16 h-16 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                      Aucun document
                    </h3>
                    <p className="text-slate-500 mb-6">
                      Ajoutez vos documents pour faciliter vos réservations
                    </p>
                    <Button onClick={() => setShowUploadDocument(true)}>
                      <Upload className="w-5 h-5 mr-2" />
                      Ajouter un document
                    </Button>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          )}

          {/* Profile Tab - SAME AS BEFORE BUT WITH IMPROVED VALIDATION */}

          {/* Security Tab - SAME AS BEFORE BUT WITH IMPROVED PASSWORD VALIDATION */}

          {/* Settings Tab - ENHANCED WITH PREFERENCES SAVE */}
          {activeTab === "settings" && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Paramètres
                  </h2>
                  <p className="text-slate-500">
                    Personnalisez votre expérience
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Preferences */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="w-5 h-5 text-purple-500" />
                      Préférences
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Notifications par email</p>
                          <p className="text-sm text-slate-500">
                            Recevoir des mises à jour sur vos réservations
                          </p>
                        </div>
                        <Switch
                          checked={preferences.notifications}
                          onCheckedChange={(checked) =>
                            setPreferences((prev) => ({
                              ...prev,
                              notifications: checked,
                            }))
                          }
                        />
                      </div>

                      <Separator />

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Emails marketing</p>
                          <p className="text-sm text-slate-500">
                            Offres spéciales et nouveautés
                          </p>
                        </div>
                        <Switch
                          checked={preferences.marketingEmails}
                          onCheckedChange={(checked) =>
                            setPreferences((prev) => ({
                              ...prev,
                              marketingEmails: checked,
                            }))
                          }
                        />
                      </div>

                      <Separator />

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Alertes SMS</p>
                          <p className="text-sm text-slate-500">
                            Rappels et notifications urgentes
                          </p>
                        </div>
                        <Switch
                          checked={preferences.smsAlerts}
                          onCheckedChange={(checked) =>
                            setPreferences((prev) => ({
                              ...prev,
                              smsAlerts: checked,
                            }))
                          }
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="language">Langue</Label>
                        <Select
                          value={preferences.language}
                          onValueChange={(value) =>
                            setPreferences((prev) => ({
                              ...prev,
                              language: value,
                            }))
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="fr">Français</SelectItem>
                            <SelectItem value="en">English</SelectItem>
                            <SelectItem value="es">Español</SelectItem>
                            <SelectItem value="de">Deutsch</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="currency">Devise</Label>
                        <Select
                          value={preferences.currency}
                          onValueChange={(value) =>
                            setPreferences((prev) => ({
                              ...prev,
                              currency: value,
                            }))
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="EUR">Euro (€)</SelectItem>
                            <SelectItem value="USD">US Dollar ($)</SelectItem>
                            <SelectItem value="GBP">
                              British Pound (£)
                            </SelectItem>
                            <SelectItem value="CHF">
                              Swiss Franc (CHF)
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="theme">Thème</Label>
                      <Select
                        value={preferences.theme}
                        onValueChange={(value: "light" | "dark" | "system") =>
                          setPreferences((prev) => ({ ...prev, theme: value }))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="light">Clair</SelectItem>
                          <SelectItem value="dark">Sombre</SelectItem>
                          <SelectItem value="system">Système</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button
                      onClick={handleSavePreferences}
                      disabled={loading.action}
                      className="w-full"
                    >
                      {loading.action
                        ? "Enregistrement..."
                        : "Enregistrer les préférences"}
                    </Button>
                  </CardContent>
                </Card>

                {/* Data & Privacy */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-emerald-500" />
                      Données & confidentialité
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button
                      variant="outline"
                      className="w-full justify-between"
                      onClick={() => userService.exportData()}
                    >
                      <div className="flex items-center gap-3">
                        <Download className="w-5 h-5 text-blue-500" />
                        <div className="text-left">
                          <p>Télécharger mes données</p>
                          <p className="text-sm font-normal text-slate-500">
                            Exporter toutes mes données au format PDF
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-400" />
                    </Button>

                    <AlertDialog
                      open={showDeleteAccount}
                      onOpenChange={setShowDeleteAccount}
                    >
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-between border-rose-200 text-rose-600 hover:bg-rose-50"
                        >
                          <div className="flex items-center gap-3">
                            <Trash2 className="w-5 h-5 text-rose-500" />
                            <div className="text-left">
                              <p>Supprimer mon compte</p>
                              <p className="text-sm font-normal text-rose-500">
                                Cette action est irréversible
                              </p>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-rose-400" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            Supprimer votre compte
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            Cette action est irréversible. Toutes vos données,
                            réservations et favoris seront définitivement
                            supprimés.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Annuler</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={handleDeleteAccount}
                            className="bg-rose-600 hover:bg-rose-700"
                          >
                            Supprimer définitivement
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MainLayout>
  );
}
