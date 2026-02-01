import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Car } from "@/types/car";
import { bookingService } from "@/services/bookingService";
import { carsService } from "@/services/carsService";
import { authService } from "@/services/authService";
import {
  ArrowLeft,
  Calendar,
  Shield,
  Check,
  AlertCircle,
  CreditCard,
  MapPin,
  User,
  Phone,
  FileText,
  Navigation,
  Zap,
  Lock,
  Sparkles,
  Star,
  ShieldCheck,
  Clock,
  Car as CarIcon,
  ChevronRight,
  BadgeCheck,
  CreditCard as CreditCardIcon,
  Gift,
  Key,
  Wifi,
  Coffee,
  Package,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function BookingPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const carId = searchParams.get("carId");
  const pickupDate = searchParams.get("pickupDate");
  const returnDate = searchParams.get("returnDate");
  const totalPrice = Number(searchParams.get("totalPrice")) || 0;

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    licenseNumber: "",
    licenseExpiry: "",
    pickupLocation: "",
    returnLocation: "",
    specialRequests: "",
    insurance: "premium",
    gps: true,
    childSeat: false,
    unlimitedMileage: true,
    conciergeService: false,
    airportPickup: false,
  });

  const [cardData, setCardData] = useState({
    cardName: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  });

  const [bookingProcessing, setBookingProcessing] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingId, setBookingId] = useState<string>("");

  useEffect(() => {
    loadCarDetails();
    const user = authService.getUser();
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: user.name || "",
        email: user.email,
      }));
    }
  }, [carId]);

  const loadCarDetails = async () => {
    try {
      if (carId) {
        const carData = await carsService.getCarById(carId);
        setCar(carData);
      }
    } catch (error) {
      console.error("Failed to load car details:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value, type } = e.target as HTMLInputElement;
    const checked =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : undefined;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    // Format card number with spaces
    if (name === "cardNumber") {
      const formatted = value
        .replace(/\s/g, "")
        .replace(/(\d{4})/g, "$1 ")
        .trim()
        .slice(0, 19);
      setCardData((prev) => ({ ...prev, [name]: formatted }));
    }
    // Format expiry date
    else if (name === "expiryDate") {
      const formatted = value
        .replace(/\D/g, "")
        .replace(/(\d{2})(\d)/, "$1/$2")
        .slice(0, 5);
      setCardData((prev) => ({ ...prev, [name]: formatted }));
    }
    // Format CVV
    else if (name === "cvv") {
      const formatted = value.replace(/\D/g, "").slice(0, 4);
      setCardData((prev) => ({ ...prev, [name]: formatted }));
    } else {
      setCardData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmitBooking = async () => {
    if (!carId || !pickupDate || !returnDate) {
      alert("Missing booking information");
      return;
    }

    if (!formData.fullName || !formData.phone || !formData.licenseNumber) {
      alert("Please fill in all required fields");
      return;
    }

    setIsProcessing(true);
    setBookingProcessing(true);

    try {
      const newBooking = await bookingService.createBooking({
        carId,
        pickupDate,
        returnDate,
        pickupLocation: formData.pickupLocation,
        returnLocation: formData.returnLocation,
        driverName: formData.fullName,
        driverEmail: formData.email,
        driverPhone: formData.phone,
        licenseNumber: formData.licenseNumber,
        licenseExpiry: formData.licenseExpiry,
        insuranceType: formData.insurance,
        addGPS: formData.gps,
        totalPrice: calculateFinalPrice(),
      });

      setBookingId(newBooking.id);

      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000));

      setBookingSuccess(true);
    } catch (error) {
      console.error("Booking failed:", error);
      alert("Failed to create booking. Please try again.");
    } finally {
      setIsProcessing(false);
      setBookingProcessing(false);
    }
  };

  const calculateFinalPrice = () => {
    const insuranceCost =
      formData.insurance === "premium"
        ? 75
        : formData.insurance === "standard"
          ? 35
          : 0;
    const gpsCost = formData.gps ? 15 : 0;
    const childSeatCost = formData.childSeat ? 25 : 0;
    const conciergeCost = formData.conciergeService ? 50 : 0;
    const airportPickupCost = formData.airportPickup ? 100 : 0;

    return (
      totalPrice +
      insuranceCost +
      gpsCost +
      childSeatCost +
      conciergeCost +
      airportPickupCost
    );
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black">
          <div className="text-center">
            <div className="relative">
              <div className="w-20 h-20 border-4 border-amber-500/30 rounded-full" />
              <div className="absolute inset-0 w-20 h-20 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
            </div>
            <p className="mt-6 text-gray-300 text-lg font-light">
              Loading your luxury experience...
            </p>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!car || !pickupDate || !returnDate) {
    return (
      <MainLayout>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black">
          <div className="text-center max-w-md p-8 bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10">
            <AlertCircle className="h-16 w-16 text-amber-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-white mb-3">
              Booking Information Missing
            </h1>
            <p className="text-gray-300 mb-6">
              Please select a vehicle and dates to proceed with booking.
            </p>
            <Button
              onClick={() => navigate("/cars")}
              className="px-8 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold hover:shadow-lg hover:shadow-amber-500/30 transition-all"
            >
              Browse Luxury Vehicles
            </Button>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (bookingSuccess) {
    return (
      <MainLayout>
        <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-2xl w-full"
          >
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 backdrop-blur-sm p-12 text-center">
              {/* Confetti Effect */}
              <div className="absolute inset-0 overflow-hidden">
                {[...Array(50)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full"
                    initial={{ y: -100, x: Math.random() * 100 }}
                    animate={{
                      y: 1000,
                      x: Math.random() * 100 - 50,
                      rotate: 360,
                    }}
                    transition={{
                      duration: 2 + Math.random() * 2,
                      delay: i * 0.05,
                    }}
                  />
                ))}
              </div>

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="relative z-10"
              >
                <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
                  <Check className="h-16 w-16 text-white" />
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 backdrop-blur-sm rounded-full mb-6">
                  <BadgeCheck className="h-5 w-5 text-green-400" />
                  <span className="text-sm font-semibold text-green-400">
                    BOOKING CONFIRMED
                  </span>
                </div>

                <h1 className="text-5xl font-bold text-white mb-4">
                  Luxury{" "}
                  <span className="bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">
                    Confirmed
                  </span>
                </h1>

                <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                  Your {car.brand} {car.model} is reserved! Prepare for an
                  extraordinary experience.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-10 max-w-md mx-auto">
                  <div className="bg-white/5 rounded-xl p-4">
                    <div className="text-2xl font-bold text-white">
                      #{bookingId.slice(0, 8)}
                    </div>
                    <div className="text-sm text-gray-400">Booking ID</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4">
                    <div className="text-2xl font-bold text-amber-400">
                      ${calculateFinalPrice()}
                    </div>
                    <div className="text-sm text-gray-400">Total Amount</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    onClick={() => navigate("/dashboard")}
                    className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold hover:shadow-lg hover:shadow-amber-500/30 transition-all rounded-xl"
                  >
                    View in Dashboard
                  </Button>
                  <Button
                    variant="outline"
                    className="px-8 py-4 border-2 border-white/20 text-white hover:bg-white/10 backdrop-blur-sm transition-all rounded-xl"
                  >
                    <Gift className="h-5 w-5 mr-2" />
                    Send Confirmation
                  </Button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </MainLayout>
    );
  }

  const insuranceCost =
    formData.insurance === "premium"
      ? 75
      : formData.insurance === "standard"
        ? 35
        : 0;
  const gpsCost = formData.gps ? 15 : 0;
  const childSeatCost = formData.childSeat ? 25 : 0;
  const conciergeCost = formData.conciergeService ? 50 : 0;
  const airportPickupCost = formData.airportPickup ? 100 : 0;
  const finalPrice =
    totalPrice +
    insuranceCost +
    gpsCost +
    childSeatCost +
    conciergeCost +
    airportPickupCost;

  const steps = [
    { number: 1, title: "Personal Details", icon: User },
    { number: 2, title: "Booking Options", icon: Package },
    { number: 3, title: "Payment", icon: CreditCardIcon },
  ];

  return (
    <MainLayout>
      {/* Background Effects */}
      <div className="fixed inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900 pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none" />

      <div className="relative min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex items-center justify-between mb-8">
              <button
                onClick={() => navigate(-1)}
                className="group flex items-center gap-3 text-gray-300 hover:text-white font-medium transition-all"
              >
                <ArrowLeft className="h-6 w-6 group-hover:-translate-x-1 transition-transform" />
                <span>Back to Selection</span>
              </button>

              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full">
                <ShieldCheck className="h-5 w-5 text-amber-400" />
                <span className="text-sm font-semibold text-amber-400">
                  SSL SECURED
                </span>
              </div>
            </div>

            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500/20 to-orange-500/20 backdrop-blur-sm rounded-full mb-6">
                <Key className="h-5 w-5 text-amber-400" />
                <span className="text-sm font-semibold text-amber-400">
                  RESERVE YOUR LUXURY EXPERIENCE
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Complete Your{" "}
                <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 bg-clip-text text-transparent">
                  Reservation
                </span>
              </h1>

              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Finalize your premium experience with our {car.brand}{" "}
                {car.model}. Just a few details separate you from luxury.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Booking Form */}
            <div className="lg:col-span-2">
              {/* Progress Steps */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  {steps.map((stepItem, index) => {
                    const Icon = stepItem.icon;
                    const isActive = step === stepItem.number;
                    const isCompleted = step > stepItem.number;

                    return (
                      <motion.div
                        key={stepItem.number}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex-1 flex flex-col items-center"
                      >
                        <button
                          onClick={() => setStep(stepItem.number)}
                          className={`relative w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-all ${
                            isActive
                              ? "bg-gradient-to-r from-amber-500 to-orange-500 scale-110"
                              : isCompleted
                                ? "bg-gradient-to-r from-green-500 to-emerald-500"
                                : "bg-white/5 border border-white/10"
                          }`}
                        >
                          {isCompleted ? (
                            <Check className="h-8 w-8 text-white" />
                          ) : (
                            <Icon
                              className={`h-8 w-8 ${isActive ? "text-black" : "text-gray-400"}`}
                            />
                          )}
                          {isActive && (
                            <motion.div
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="absolute inset-0 rounded-2xl border-2 border-amber-500/50"
                            />
                          )}
                        </button>
                        <span
                          className={`text-sm font-semibold ${isActive || isCompleted ? "text-white" : "text-gray-500"}`}
                        >
                          {stepItem.title}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Progress Bar */}
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: `${((step - 1) / 2) * 100}%` }}
                    className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full"
                  />
                </div>
              </div>

              {/* Form Container */}
              <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
                <AnimatePresence mode="wait">
                  {/* Step 1: Personal Information */}
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="p-8 space-y-8"
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <User className="h-8 w-8 text-amber-400" />
                        <div>
                          <h2 className="text-2xl font-bold text-white">
                            Personal Information
                          </h2>
                          <p className="text-gray-400">
                            Let's get to know you better
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="group">
                          <label className="block text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
                            <User className="h-4 w-4" />
                            Full Name *
                          </label>
                          <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleInputChange}
                            className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all group-hover:border-amber-500/30"
                            placeholder="John Alexander"
                          />
                        </div>

                        <div className="group">
                          <label className="block text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
                            <Phone className="h-4 w-4" />
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all group-hover:border-amber-500/30"
                            placeholder="+1 (555) 123-4567"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="group">
                          <label className="block text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
                            <FileText className="h-4 w-4" />
                            License Number *
                          </label>
                          <input
                            type="text"
                            name="licenseNumber"
                            value={formData.licenseNumber}
                            onChange={handleInputChange}
                            className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all group-hover:border-amber-500/30"
                            placeholder="DL123456789"
                          />
                        </div>

                        <div className="group">
                          <label className="block text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            License Expiry *
                          </label>
                          <input
                            type="date"
                            name="licenseExpiry"
                            value={formData.licenseExpiry}
                            onChange={handleInputChange}
                            className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all group-hover:border-amber-500/30"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="group">
                          <label className="block text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            Pickup Location
                          </label>
                          <input
                            type="text"
                            name="pickupLocation"
                            value={formData.pickupLocation}
                            onChange={handleInputChange}
                            className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all group-hover:border-amber-500/30"
                            placeholder="LuxeDrive Premium Lounge"
                          />
                        </div>

                        <div className="group">
                          <label className="block text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            Return Location
                          </label>
                          <input
                            type="text"
                            name="returnLocation"
                            value={formData.returnLocation}
                            onChange={handleInputChange}
                            className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all group-hover:border-amber-500/30"
                            placeholder="LuxeDrive Premium Lounge"
                          />
                        </div>
                      </div>

                      <div className="group">
                        <label className="block text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
                          <FileText className="h-4 w-4" />
                          Special Requests
                        </label>
                        <textarea
                          name="specialRequests"
                          value={formData.specialRequests}
                          onChange={handleInputChange}
                          rows={4}
                          className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all resize-none group-hover:border-amber-500/30"
                          placeholder="Any special requirements or requests for your luxury experience..."
                        />
                      </div>

                      <div className="flex justify-end">
                        <Button
                          onClick={() => setStep(2)}
                          className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold hover:shadow-lg hover:shadow-amber-500/30 transition-all rounded-xl"
                        >
                          Continue to Options
                          <ChevronRight className="h-5 w-5 ml-2" />
                        </Button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Booking Options */}
                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="p-8 space-y-8"
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <Package className="h-8 w-8 text-amber-400" />
                        <div>
                          <h2 className="text-2xl font-bold text-white">
                            Premium Options
                          </h2>
                          <p className="text-gray-400">
                            Enhance your luxury experience
                          </p>
                        </div>
                      </div>

                      {/* Insurance Options */}
                      <div>
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                          <Shield className="h-5 w-5 text-amber-400" />
                          Insurance Coverage
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {[
                            {
                              value: "none",
                              title: "Basic",
                              price: "Included",
                              features: [
                                "Standard Liability",
                                "Basic Protection",
                              ],
                              color: "from-gray-500 to-gray-600",
                            },
                            {
                              value: "standard",
                              title: "Standard",
                              price: "+$35/day",
                              features: [
                                "Full Coverage",
                                "Theft Protection",
                                "24/7 Assistance",
                              ],
                              color: "from-blue-500 to-cyan-500",
                              popular: true,
                            },
                            {
                              value: "premium",
                              title: "Premium Elite",
                              price: "+$75/day",
                              features: [
                                "All-Risk Coverage",
                                "Zero Deductible",
                                "Personal Concierge",
                                "VIP Support",
                              ],
                              color: "from-amber-500 to-orange-500",
                              recommended: true,
                            },
                          ].map((option) => (
                            <motion.label
                              key={option.value}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              className={`relative cursor-pointer group ${
                                formData.insurance === option.value
                                  ? "ring-2 ring-amber-500"
                                  : ""
                              }`}
                            >
                              <div
                                className={`bg-gradient-to-br ${option.color} rounded-2xl p-6 h-full`}
                              >
                                {option.recommended && (
                                  <div className="absolute -top-2 -right-2 px-3 py-1 bg-amber-500 text-black text-xs font-bold rounded-full">
                                    RECOMMENDED
                                  </div>
                                )}
                                {option.popular && (
                                  <div className="absolute -top-2 -right-2 px-3 py-1 bg-blue-500 text-white text-xs font-bold rounded-full">
                                    POPULAR
                                  </div>
                                )}

                                <div className="flex items-start justify-between mb-4">
                                  <div>
                                    <h4 className="text-xl font-bold text-white">
                                      {option.title}
                                    </h4>
                                    <p className="text-lg font-semibold text-white/80">
                                      {option.price}
                                    </p>
                                  </div>
                                  <input
                                    type="radio"
                                    name="insurance"
                                    value={option.value}
                                    checked={
                                      formData.insurance === option.value
                                    }
                                    onChange={handleInputChange}
                                    className="w-5 h-5 accent-amber-500"
                                  />
                                </div>

                                <ul className="space-y-2">
                                  {option.features.map((feature, idx) => (
                                    <li
                                      key={idx}
                                      className="flex items-center gap-2 text-sm text-white/90"
                                    >
                                      <Check className="h-4 w-4" />
                                      {feature}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </motion.label>
                          ))}
                        </div>
                      </div>

                      {/* Additional Services */}
                      <div>
                        <h3 className="text-lg font-bold text-white mb-4">
                          Additional Services
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {[
                            {
                              name: "gps",
                              title: "Premium GPS Navigation",
                              description:
                                "Real-time traffic, luxury destinations",
                              price: "+$15/day",
                              icon: Navigation,
                              color: "from-purple-500 to-pink-500",
                            },
                            {
                              name: "childSeat",
                              title: "Child Safety Seat",
                              description: "Premium comfort & safety",
                              price: "+$25",
                              icon: CarIcon,
                              color: "from-green-500 to-emerald-500",
                            },
                            {
                              name: "conciergeService",
                              title: "24/7 Concierge",
                              description:
                                "Personal assistant for your journey",
                              price: "+$50",
                              icon: Sparkles,
                              color: "from-blue-500 to-cyan-500",
                            },
                            {
                              name: "airportPickup",
                              title: "Airport VIP Pickup",
                              description: "Meet & greet, luggage handling",
                              price: "+$100",
                              icon: User,
                              color: "from-amber-500 to-orange-500",
                            },
                          ].map((service) => {
                            const Icon = service.icon;
                            return (
                              <motion.label
                                key={service.name}
                                whileHover={{ scale: 1.02 }}
                                className="relative cursor-pointer group"
                              >
                                <div
                                  className={`bg-gradient-to-br ${service.color} rounded-2xl p-6 h-full`}
                                >
                                  <div className="flex items-start justify-between">
                                    <div className="flex items-start gap-4">
                                      <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                                        <Icon className="h-6 w-6 text-white" />
                                      </div>
                                      <div>
                                        <h4 className="text-lg font-bold text-white">
                                          {service.title}
                                        </h4>
                                        <p className="text-sm text-white/80 mt-1">
                                          {service.description}
                                        </p>
                                        <p className="text-lg font-semibold text-white mt-2">
                                          {service.price}
                                        </p>
                                      </div>
                                    </div>
                                    <input
                                      type="checkbox"
                                      name={service.name}
                                      checked={
                                        formData[
                                          service.name as keyof typeof formData
                                        ] as boolean
                                      }
                                      onChange={handleInputChange}
                                      className="w-6 h-6 accent-amber-500 rounded"
                                    />
                                  </div>
                                </div>
                              </motion.label>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex justify-between">
                        <Button
                          variant="outline"
                          onClick={() => setStep(1)}
                          className="px-8 py-4 border-2 border-white/20 text-white hover:bg-white/10 backdrop-blur-sm transition-all rounded-xl"
                        >
                          Back
                        </Button>
                        <Button
                          onClick={() => setStep(3)}
                          className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold hover:shadow-lg hover:shadow-amber-500/30 transition-all rounded-xl"
                        >
                          Continue to Payment
                          <ChevronRight className="h-5 w-5 ml-2" />
                        </Button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Payment */}
                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="p-8 space-y-8"
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <CreditCardIcon className="h-8 w-8 text-amber-400" />
                        <div>
                          <h2 className="text-2xl font-bold text-white">
                            Secure Payment
                          </h2>
                          <p className="text-gray-400">
                            Your information is protected with 256-bit
                            encryption
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="group">
                          <label className="block text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
                            <User className="h-4 w-4" />
                            Cardholder Name
                          </label>
                          <input
                            type="text"
                            name="cardName"
                            value={cardData.cardName}
                            onChange={handleCardChange}
                            className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all group-hover:border-amber-500/30"
                            placeholder="JOHN ALEXANDER"
                          />
                        </div>

                        <div className="group">
                          <label className="block text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
                            <CreditCardIcon className="h-4 w-4" />
                            Card Number
                          </label>
                          <input
                            type="text"
                            name="cardNumber"
                            value={cardData.cardNumber}
                            onChange={handleCardChange}
                            className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all group-hover:border-amber-500/30"
                            placeholder="1234 5678 9012 3456"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="group">
                          <label className="block text-sm font-semibold text-gray-300 mb-3">
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            name="expiryDate"
                            value={cardData.expiryDate}
                            onChange={handleCardChange}
                            className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all group-hover:border-amber-500/30"
                            placeholder="MM/YY"
                          />
                        </div>

                        <div className="group">
                          <label className="block text-sm font-semibold text-gray-300 mb-3">
                            CVV Code
                          </label>
                          <div className="relative">
                            <input
                              type="text"
                              name="cvv"
                              value={cardData.cvv}
                              onChange={handleCardChange}
                              className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all group-hover:border-amber-500/30"
                              placeholder="123"
                            />
                            <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
                          </div>
                        </div>
                      </div>

                      {/* Security Badges */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-white/5 rounded-xl p-4 text-center">
                          <Shield className="h-8 w-8 text-green-500 mx-auto mb-2" />
                          <p className="text-sm font-semibold text-white">
                            256-bit SSL
                          </p>
                        </div>
                        <div className="bg-white/5 rounded-xl p-4 text-center">
                          <Lock className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                          <p className="text-sm font-semibold text-white">
                            PCI DSS
                          </p>
                        </div>
                        <div className="bg-white/5 rounded-xl p-4 text-center">
                          <Zap className="h-8 w-8 text-amber-500 mx-auto mb-2" />
                          <p className="text-sm font-semibold text-white">
                            Instant
                          </p>
                        </div>
                        <div className="bg-white/5 rounded-xl p-4 text-center">
                          <BadgeCheck className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                          <p className="text-sm font-semibold text-white">
                            Verified
                          </p>
                        </div>
                      </div>

                      {/* Terms */}
                      <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-2xl p-6">
                        <div className="flex gap-4">
                          <AlertCircle className="h-6 w-6 text-blue-400 flex-shrink-0" />
                          <div>
                            <h4 className="font-bold text-white mb-2">
                              Important Notice
                            </h4>
                            <p className="text-gray-300 text-sm leading-relaxed">
                              By proceeding, you agree to our terms of service.
                              Full refund available up to 48 hours before
                              pickup. Premium insurance includes zero deductible
                              and 24/7 roadside assistance. Your card will be
                              charged the full amount upon confirmation.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-between">
                        <Button
                          variant="outline"
                          onClick={() => setStep(2)}
                          className="px-8 py-4 border-2 border-white/20 text-white hover:bg-white/10 backdrop-blur-sm transition-all rounded-xl"
                        >
                          Back
                        </Button>
                        <Button
                          onClick={handleSubmitBooking}
                          disabled={isProcessing}
                          className="relative px-12 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold hover:shadow-lg hover:shadow-green-500/30 transition-all rounded-xl overflow-hidden"
                        >
                          {isProcessing ? (
                            <>
                              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                              <div className="flex items-center gap-2">
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                Processing Payment...
                              </div>
                            </>
                          ) : (
                            <>
                              Complete Booking
                              <Sparkles className="h-5 w-5 ml-2" />
                            </>
                          )}
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right Column - Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="sticky top-8"
              >
                <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm rounded-3xl border border-white/10 p-8 shadow-2xl">
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-full mb-4">
                      <CarIcon className="h-5 w-5 text-amber-400" />
                      <span className="text-sm font-semibold text-amber-400">
                        YOUR SELECTION
                      </span>
                    </div>

                    <div className="relative h-48 mb-6 rounded-2xl overflow-hidden">
                      <img
                        src={car.image}
                        alt={car.model}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute top-4 right-4">
                        <div className="px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full">
                          <span className="text-sm font-semibold text-white">
                            {car.year}
                          </span>
                        </div>
                      </div>
                    </div>

                    <h3 className="text-3xl font-bold text-white">
                      {car.brand}
                    </h3>
                    <h2 className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">
                      {car.model}
                    </h2>
                    <div className="flex items-center justify-center gap-1 mt-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                      <span className="text-sm text-gray-400 ml-2">
                        Premium Class
                      </span>
                    </div>
                  </div>

                  {/* Dates */}
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                      <div className="flex items-center gap-3">
                        <Calendar className="h-6 w-6 text-amber-400" />
                        <div>
                          <p className="text-sm text-gray-400">Pickup Date</p>
                          <p className="font-semibold text-white">
                            {pickupDate}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-400">Time</p>
                        <p className="font-semibold text-amber-400">10:00 AM</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                      <div className="flex items-center gap-3">
                        <Calendar className="h-6 w-6 text-amber-400" />
                        <div>
                          <p className="text-sm text-gray-400">Return Date</p>
                          <p className="font-semibold text-white">
                            {returnDate}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-400">Time</p>
                        <p className="font-semibold text-amber-400">10:00 AM</p>
                      </div>
                    </div>
                  </div>

                  {/* Price Breakdown */}
                  <div className="space-y-3 mb-8">
                    <h4 className="text-lg font-bold text-white mb-4">
                      Price Breakdown
                    </h4>

                    <div className="flex justify-between py-2 border-b border-white/10">
                      <span className="text-gray-400">Daily Rate (3 days)</span>
                      <span className="font-semibold text-white">
                        ${totalPrice}
                      </span>
                    </div>

                    {formData.insurance !== "none" && (
                      <div className="flex justify-between py-2 border-b border-white/10">
                        <span className="text-gray-400">
                          {formData.insurance === "premium"
                            ? "Premium Elite"
                            : "Standard"}{" "}
                          Insurance
                        </span>
                        <span className="font-semibold text-white">
                          ${insuranceCost}
                        </span>
                      </div>
                    )}

                    {formData.gps && (
                      <div className="flex justify-between py-2 border-b border-white/10">
                        <span className="text-gray-400">Premium GPS</span>
                        <span className="font-semibold text-white">
                          ${gpsCost}
                        </span>
                      </div>
                    )}

                    {formData.childSeat && (
                      <div className="flex justify-between py-2 border-b border-white/10">
                        <span className="text-gray-400">Child Safety Seat</span>
                        <span className="font-semibold text-white">
                          ${childSeatCost}
                        </span>
                      </div>
                    )}

                    {formData.conciergeService && (
                      <div className="flex justify-between py-2 border-b border-white/10">
                        <span className="text-gray-400">24/7 Concierge</span>
                        <span className="font-semibold text-white">
                          ${conciergeCost}
                        </span>
                      </div>
                    )}

                    {formData.airportPickup && (
                      <div className="flex justify-between py-2 border-b border-white/10">
                        <span className="text-gray-400">
                          Airport VIP Pickup
                        </span>
                        <span className="font-semibold text-white">
                          ${airportPickupCost}
                        </span>
                      </div>
                    )}

                    <div className="pt-4 border-t border-white/20">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-bold text-white">Total Amount</p>
                          <p className="text-sm text-gray-400">
                            Including all fees
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">
                            ${finalPrice}
                          </div>
                          <p className="text-sm text-gray-400">Paid in full</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Perks */}
                  <div className="space-y-3">
                    <h4 className="text-lg font-bold text-white mb-4">
                      Premium Perks
                    </h4>

                    <div className="grid grid-cols-2 gap-3">
                      {[
                        {
                          icon: Wifi,
                          text: "Free Wi-Fi",
                          color: "text-blue-400",
                        },
                        {
                          icon: Coffee,
                          text: "Lounge Access",
                          color: "text-amber-400",
                        },
                        {
                          icon: Key,
                          text: "Keyless Entry",
                          color: "text-purple-400",
                        },
                        {
                          icon: Sparkles,
                          text: "Premium Care",
                          color: "text-pink-400",
                        },
                      ].map((perk, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 p-3 bg-white/5 rounded-lg"
                        >
                          <perk.icon className={`h-5 w-5 ${perk.color}`} />
                          <span className="text-sm text-gray-300">
                            {perk.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Guarantee */}
                  <div className="mt-8 p-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-xl">
                    <div className="flex items-center gap-3">
                      <ShieldCheck className="h-6 w-6 text-green-400" />
                      <div>
                        <p className="font-semibold text-white">
                          Best Price Guarantee
                        </p>
                        <p className="text-sm text-gray-300">
                          Found a better price? We'll match it!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default BookingPage;
