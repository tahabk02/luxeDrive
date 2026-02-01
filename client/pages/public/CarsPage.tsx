import { useState, useEffect, useMemo } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Car } from "@/types/car";
import { carsService } from "@/services/carsService";
import { Link } from "react-router-dom";
import {
  Filter,
  ChevronDown,
  Star,
  Search,
  Sparkles,
  Zap,
  Fuel,
  Users,
  Calendar,
  MapPin,
  Heart,
  TrendingUp,
  Shield,
  BatteryCharging,
  Wind,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
  ArrowUpDown,
  Grid2X2,
  List,
  Eye,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useDebounce } from "@/hooks/useDebounce";

export default function CarsPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [availabilityFilter, setAvailabilityFilter] = useState<string>("all");

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // Données pour les filtres
  const categories = [
    { value: "", label: "All Categories", icon: Grid2X2, count: 0 },
    { value: "sports", label: "Sports Cars", icon: Zap, count: 8 },
    { value: "luxury", label: "Luxury Sedans", icon: Sparkles, count: 12 },
    { value: "suv", label: "Premium SUVs", icon: Shield, count: 10 },
    { value: "electric", label: "Electric", icon: BatteryCharging, count: 6 },
    { value: "convertible", label: "Convertibles", icon: Wind, count: 5 },
  ];

  const brands = [
    { name: "Porsche", count: 6 },
    { name: "Mercedes-Benz", count: 8 },
    { name: "BMW", count: 7 },
    { name: "Tesla", count: 5 },
    { name: "Audi", count: 6 },
    { name: "Lamborghini", count: 3 },
    { name: "Ferrari", count: 2 },
    { name: "Rolls-Royce", count: 2 },
  ];

  const features = [
    "Panoramic Roof",
    "Premium Sound",
    "Massage Seats",
    "Heated Seats",
    "Navigation",
    "Parking Assist",
    "360 Camera",
    "Adaptive Cruise",
    "Wireless Charging",
    "Ventilated Seats",
  ];

  const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "price_low", label: "Price: Low to High" },
    { value: "price_high", label: "Price: High to Low" },
    { value: "rating", label: "Highest Rated" },
    { value: "popular", label: "Most Popular" },
    { value: "newest", label: "Newest First" },
  ];

  const availabilityOptions = [
    { value: "all", label: "All Cars" },
    { value: "available", label: "Available Now", icon: CheckCircle },
    { value: "soon", label: "Available Soon", icon: Clock },
    { value: "booked", label: "Currently Booked", icon: XCircle },
  ];

  useEffect(() => {
    loadCars();
    // Load favorites from localStorage
    const savedFavorites = localStorage.getItem("favoriteCars");
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("favoriteCars", JSON.stringify(favorites));
  }, [favorites]);

  const loadCars = async () => {
    try {
      setLoading(true);
      const data = await carsService.getAllCars();
      setCars(data);
    } catch (error) {
      console.error("Failed to load cars:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCars = useMemo(() => {
    let filtered = [...cars];

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter((car) => car.category === selectedCategory);
    }

    // Filter by price range
    filtered = filtered.filter(
      (car) =>
        car.dailyPrice >= priceRange[0] && car.dailyPrice <= priceRange[1],
    );

    // Filter by search term
    if (debouncedSearchTerm) {
      filtered = filtered.filter(
        (car) =>
          car.model.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
          car.brand.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
          car.description
            .toLowerCase()
            .includes(debouncedSearchTerm.toLowerCase()),
      );
    }

    // Filter by brands
    if (selectedBrands.length > 0) {
      filtered = filtered.filter((car) => selectedBrands.includes(car.brand));
    }

    // Filter by features
    if (selectedFeatures.length > 0) {
      filtered = filtered.filter((car) =>
        selectedFeatures.every((feature) => car.features?.includes(feature)),
      );
    }

    // Filter by availability
    if (availabilityFilter !== "all") {
      filtered = filtered.filter((car) => car.status === availabilityFilter);
    }

    // Sort cars
    switch (sortBy) {
      case "price_low":
        filtered.sort((a, b) => a.dailyPrice - b.dailyPrice);
        break;
      case "price_high":
        filtered.sort((a, b) => b.dailyPrice - a.dailyPrice);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "popular":
        filtered.sort(
          (a, b) => (b.bookingsCount || 0) - (a.bookingsCount || 0),
        );
        break;
      case "newest":
        filtered.sort(
          (a, b) => new Date(b.year).getTime() - new Date(a.year).getTime(),
        );
        break;
      default:
        // Featured - default order
        filtered.sort(
          (a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0),
        );
        break;
    }

    return filtered;
  }, [
    cars,
    selectedCategory,
    priceRange,
    debouncedSearchTerm,
    selectedBrands,
    selectedFeatures,
    availabilityFilter,
    sortBy,
  ]);

  const toggleFavorite = (carId: string) => {
    setFavorites((prev) =>
      prev.includes(carId)
        ? prev.filter((id) => id !== carId)
        : [...prev, carId],
    );
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand],
    );
  };

  const toggleFeature = (feature: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feature)
        ? prev.filter((f) => f !== feature)
        : [...prev, feature],
    );
  };

  const clearFilters = () => {
    setSelectedCategory("");
    setPriceRange([0, 2000]);
    setSearchTerm("");
    setSelectedBrands([]);
    setSelectedFeatures([]);
    setSortBy("featured");
    setAvailabilityFilter("all");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-100 text-green-800";
      case "booked":
        return "bg-blue-100 text-blue-800";
      case "maintenance":
        return "bg-amber-100 text-amber-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "available":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "booked":
        return <Clock className="h-4 w-4 text-blue-600" />;
      case "maintenance":
        return <RefreshCw className="h-4 w-4 text-amber-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <Sparkles className="h-8 w-8 text-amber-500" />
              <h1 className="text-5xl font-bold bg-gradient-to-r from-slate-900 to-amber-600 bg-clip-text text-transparent">
                Premium Fleet Collection
              </h1>
              <Sparkles className="h-8 w-8 text-amber-500" />
            </div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Discover our curated collection of luxury vehicles. Each car is
              meticulously maintained and ready to elevate your driving
              experience.
            </p>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
          >
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Total Vehicles</p>
                  <p className="text-3xl font-bold text-slate-900">42</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-xl">
                  <Grid2X2 className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Available Now</p>
                  <p className="text-3xl font-bold text-slate-900">28</p>
                </div>
                <div className="p-3 bg-green-100 rounded-xl">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Average Rating</p>
                  <p className="text-3xl font-bold text-slate-900">4.8</p>
                </div>
                <div className="p-3 bg-amber-100 rounded-xl">
                  <Star className="h-6 w-6 text-amber-600 fill-amber-600" />
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Bookings Today</p>
                  <p className="text-3xl font-bold text-slate-900">12</p>
                </div>
                <div className="p-3 bg-purple-100 rounded-xl">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Main Content */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <motion.aside
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:w-80 space-y-6"
            >
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  {/* Search */}
                  <div className="relative mb-6">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      type="text"
                      placeholder="Search cars..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  {/* Category Filter */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                      <Filter className="h-4 w-4" />
                      Category
                    </h3>
                    <div className="space-y-2">
                      {categories.map((category) => {
                        const Icon = category.icon;
                        return (
                          <button
                            key={category.value}
                            onClick={() => setSelectedCategory(category.value)}
                            className={`flex items-center justify-between w-full p-3 rounded-lg transition-all ${
                              selectedCategory === category.value
                                ? "bg-amber-50 border-amber-200 text-amber-700"
                                : "hover:bg-slate-50 text-slate-700"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <Icon className="h-4 w-4" />
                              <span>{category.label}</span>
                            </div>
                            {category.count > 0 && (
                              <Badge variant="secondary" className="text-xs">
                                {category.count}
                              </Badge>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-slate-900 mb-3">
                      Price Range
                    </h3>
                    <div className="space-y-4">
                      <Slider
                        value={[priceRange[0], priceRange[1]]}
                        min={0}
                        max={2000}
                        step={50}
                        onValueChange={(value) =>
                          setPriceRange([value[0], value[1]])
                        }
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-slate-600">
                        <span>${priceRange[0]}/day</span>
                        <span>${priceRange[1]}/day</span>
                      </div>
                    </div>
                  </div>

                  {/* Brands Filter */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-slate-900 mb-3">
                      Brands
                    </h3>
                    <div className="space-y-2">
                      {brands.map((brand) => (
                        <button
                          key={brand.name}
                          onClick={() => toggleBrand(brand.name)}
                          className={`flex items-center justify-between w-full p-2 rounded-lg transition-all ${
                            selectedBrands.includes(brand.name)
                              ? "bg-blue-50 border-blue-200 text-blue-700"
                              : "hover:bg-slate-50 text-slate-700"
                          }`}
                        >
                          <span>{brand.name}</span>
                          <Badge variant="outline" className="text-xs">
                            {brand.count}
                          </Badge>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Features Filter */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-slate-900 mb-3">
                      Features
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {features.map((feature) => (
                        <Badge
                          key={feature}
                          variant={
                            selectedFeatures.includes(feature)
                              ? "default"
                              : "outline"
                          }
                          className="cursor-pointer hover:scale-105 transition-transform"
                          onClick={() => toggleFeature(feature)}
                        >
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Availability Filter */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-slate-900 mb-3">
                      Availability
                    </h3>
                    <div className="space-y-2">
                      {availabilityOptions.map((option) => {
                        const Icon = option.icon;
                        return (
                          <button
                            key={option.value}
                            onClick={() => setAvailabilityFilter(option.value)}
                            className={`flex items-center gap-3 w-full p-3 rounded-lg transition-all ${
                              availabilityFilter === option.value
                                ? "bg-slate-100 border-slate-200 text-slate-900"
                                : "hover:bg-slate-50 text-slate-700"
                            }`}
                          >
                            {Icon && <Icon className="h-4 w-4" />}
                            <span>{option.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Clear Filters */}
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={clearFilters}
                  >
                    Clear All Filters
                  </Button>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-slate-900 mb-4">
                    Quick Stats
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">
                        Filtered Cars
                      </span>
                      <Badge variant="secondary">{filteredCars.length}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">Min Price</span>
                      <span className="font-semibold">${priceRange[0]}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">Max Price</span>
                      <span className="font-semibold">${priceRange[1]}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">
                        Avg. Rating
                      </span>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                        <span className="font-semibold">4.8</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.aside>

            {/* Main Content Area */}
            <div className="flex-1">
              {/* Toolbar */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-2xl shadow-lg border border-slate-200 p-4 mb-6"
              >
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <p className="text-slate-700">
                      Showing{" "}
                      <span className="font-bold text-slate-900">
                        {filteredCars.length}
                      </span>{" "}
                      of{" "}
                      <span className="font-bold text-slate-900">
                        {cars.length}
                      </span>{" "}
                      vehicles
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Sort By */}
                    <div className="flex items-center gap-2">
                      <ArrowUpDown className="h-4 w-4 text-slate-500" />
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="border-0 bg-transparent text-sm font-medium focus:outline-none focus:ring-0"
                      >
                        {sortOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            Sort by: {option.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* View Toggle */}
                    <div className="flex items-center gap-1 border border-slate-200 rounded-lg p-1">
                      <button
                        onClick={() => setViewMode("grid")}
                        className={`p-2 rounded-md transition-colors ${
                          viewMode === "grid"
                            ? "bg-slate-100 text-slate-900"
                            : "text-slate-500 hover:text-slate-900"
                        }`}
                      >
                        <Grid2X2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setViewMode("list")}
                        className={`p-2 rounded-md transition-colors ${
                          viewMode === "list"
                            ? "bg-slate-100 text-slate-900"
                            : "text-slate-500 hover:text-slate-900"
                        }`}
                      >
                        <List className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Active Filters */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap gap-2 mb-6"
              >
                {selectedCategory && (
                  <Badge
                    variant="secondary"
                    className="flex items-center gap-1 cursor-pointer hover:bg-slate-200"
                    onClick={() => setSelectedCategory("")}
                  >
                    Category:{" "}
                    {
                      categories.find((c) => c.value === selectedCategory)
                        ?.label
                    }
                    <XCircle className="h-3 w-3 ml-1" />
                  </Badge>
                )}
                {selectedBrands.map((brand) => (
                  <Badge
                    key={brand}
                    variant="secondary"
                    className="flex items-center gap-1 cursor-pointer hover:bg-slate-200"
                    onClick={() => toggleBrand(brand)}
                  >
                    Brand: {brand}
                    <XCircle className="h-3 w-3 ml-1" />
                  </Badge>
                ))}
                {selectedFeatures.map((feature) => (
                  <Badge
                    key={feature}
                    variant="secondary"
                    className="flex items-center gap-1 cursor-pointer hover:bg-slate-200"
                    onClick={() => toggleFeature(feature)}
                  >
                    {feature}
                    <XCircle className="h-3 w-3 ml-1" />
                  </Badge>
                ))}
              </motion.div>

              {/* Cars Grid/List */}
              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6"
                  >
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="bg-white rounded-2xl shadow animate-pulse h-[500px]"
                      />
                    ))}
                  </motion.div>
                ) : filteredCars.length === 0 ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-2xl shadow-lg border border-slate-200 p-12 text-center"
                  >
                    <div className="max-w-md mx-auto">
                      <Search className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">
                        No vehicles found
                      </h3>
                      <p className="text-slate-600 mb-6">
                        Try adjusting your filters or search term to find what
                        you're looking for.
                      </p>
                      <Button
                        onClick={clearFilters}
                        className="bg-amber-500 hover:bg-amber-600"
                      >
                        Clear All Filters
                      </Button>
                    </div>
                  </motion.div>
                ) : viewMode === "grid" ? (
                  <motion.div
                    key="grid"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6"
                  >
                    <AnimatePresence>
                      {filteredCars.map((car, index) => (
                        <motion.div
                          key={car.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ delay: index * 0.05 }}
                          className="h-full"
                        >
                          <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 h-full group">
                            <Link to={`/cars/${car.id}`} className="block">
                              {/* Car Image */}
                              <div className="relative h-64 overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                {/* Status Badge */}
                                <div className="absolute top-4 left-4 z-10">
                                  <Badge
                                    className={`flex items-center gap-1 px-3 py-1.5 ${getStatusColor(
                                      car.status,
                                    )}`}
                                  >
                                    {getStatusIcon(car.status)}
                                    {car.status.charAt(0).toUpperCase() +
                                      car.status.slice(1)}
                                  </Badge>
                                </div>
                                {/* Favorite Button */}
                                <button
                                  onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    toggleFavorite(car.id);
                                  }}
                                  className="absolute top-4 right-4 z-10 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                                >
                                  <Heart
                                    className={`h-5 w-5 ${
                                      favorites.includes(car.id)
                                        ? "text-red-500 fill-red-500"
                                        : "text-slate-600"
                                    }`}
                                  />
                                </button>
                                {/* Quick View Button */}
                                <button
                                  onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    // Handle quick view
                                  }}
                                  className="absolute bottom-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                >
                                  <Badge className="bg-white text-slate-900 hover:bg-slate-100">
                                    <Eye className="h-4 w-4 mr-1" />
                                    Quick View
                                  </Badge>
                                </button>
                              </div>

                              <CardContent className="p-6">
                                {/* Car Info */}
                                <div className="mb-4">
                                  <div className="flex items-start justify-between mb-2">
                                    <div>
                                      <p className="text-sm text-slate-500 font-medium">
                                        {car.brand}
                                      </p>
                                      <h3 className="text-2xl font-bold text-slate-900">
                                        {car.model}
                                      </h3>
                                      <p className="text-sm text-slate-600">
                                        {car.year} • {car.transmission} •{" "}
                                        {car.fuel}
                                      </p>
                                    </div>
                                    <div className="flex items-center gap-1 bg-amber-50 px-3 py-1 rounded-full">
                                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                                      <span className="font-bold text-amber-700">
                                        {car.rating}
                                      </span>
                                    </div>
                                  </div>
                                  <p className="text-slate-600 line-clamp-2">
                                    {car.description}
                                  </p>
                                </div>

                                {/* Features */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                  {car.features
                                    ?.slice(0, 4)
                                    .map((feature, i) => (
                                      <Badge
                                        key={i}
                                        variant="outline"
                                        className="text-xs"
                                      >
                                        {feature}
                                      </Badge>
                                    ))}
                                  {car.features && car.features.length > 4 && (
                                    <Badge
                                      variant="outline"
                                      className="text-xs"
                                    >
                                      +{car.features.length - 4} more
                                    </Badge>
                                  )}
                                </div>

                                {/* Specifications */}
                                <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                                  <div className="flex items-center gap-2 text-slate-600">
                                    <Users className="h-4 w-4" />
                                    <span>{car.seats} Seats</span>
                                  </div>
                                  <div className="flex items-center gap-2 text-slate-600">
                                    <Fuel className="h-4 w-4" />
                                    <span>{car.fuelType || car.fuel}</span>
                                  </div>
                                  <div className="flex items-center gap-2 text-slate-600">
                                    <MapPin className="h-4 w-4" />
                                    <span>{car.location || "Multiple"}</span>
                                  </div>
                                  <div className="flex items-center gap-2 text-slate-600">
                                    <Calendar className="h-4 w-4" />
                                    <span>
                                      {car.bookingsCount || 0} Bookings
                                    </span>
                                  </div>
                                </div>

                                {/* Price and CTA */}
                                <div className="border-t border-slate-200 pt-4 flex items-center justify-between">
                                  <div>
                                    <p className="text-sm text-slate-600">
                                      Starting from
                                    </p>
                                    <div className="flex items-baseline gap-2">
                                      {car.discountedPrice ? (
                                        <>
                                          <p className="text-3xl font-bold text-amber-600">
                                            ${car.discountedPrice}/day
                                          </p>
                                          <p className="text-lg text-slate-400 line-through">
                                            ${car.dailyPrice}/day
                                          </p>
                                        </>
                                      ) : (
                                        <p className="text-3xl font-bold text-amber-600">
                                          ${car.dailyPrice}/day
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                  <Button className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold">
                                    Book Now
                                  </Button>
                                </div>
                              </CardContent>
                            </Link>
                          </Card>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  <motion.div
                    key="list"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    {filteredCars.map((car, index) => (
                      <motion.div
                        key={car.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                          <Link to={`/cars/${car.id}`} className="block">
                            <div className="flex flex-col md:flex-row">
                              {/* Image */}
                              <div className="md:w-64 h-64 bg-gradient-to-br from-slate-800 to-slate-900 relative">
                                <div className="absolute top-4 left-4">
                                  <Badge
                                    className={`flex items-center gap-1 px-3 py-1.5 ${getStatusColor(
                                      car.status,
                                    )}`}
                                  >
                                    {getStatusIcon(car.status)}
                                    {car.status.charAt(0).toUpperCase() +
                                      car.status.slice(1)}
                                  </Badge>
                                </div>
                              </div>

                              {/* Content */}
                              <div className="flex-1 p-6">
                                <div className="flex items-start justify-between mb-4">
                                  <div>
                                    <p className="text-sm text-slate-500 font-medium">
                                      {car.brand}
                                    </p>
                                    <h3 className="text-2xl font-bold text-slate-900">
                                      {car.model}
                                    </h3>
                                    <p className="text-slate-600 line-clamp-2 mt-2">
                                      {car.description}
                                    </p>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <div className="flex items-center gap-1 bg-amber-50 px-3 py-1 rounded-full">
                                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                                      <span className="font-bold text-amber-700">
                                        {car.rating}
                                      </span>
                                    </div>
                                    <button
                                      onClick={(e) => {
                                        e.preventDefault();
                                        toggleFavorite(car.id);
                                      }}
                                      className="p-2 hover:bg-slate-100 rounded-full"
                                    >
                                      <Heart
                                        className={`h-5 w-5 ${
                                          favorites.includes(car.id)
                                            ? "text-red-500 fill-red-500"
                                            : "text-slate-400"
                                        }`}
                                      />
                                    </button>
                                  </div>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                  <div>
                                    <p className="text-sm text-slate-600">
                                      Category
                                    </p>
                                    <p className="font-semibold capitalize">
                                      {car.category}
                                    </p>
                                  </div>
                                  <div>
                                    <p className="text-sm text-slate-600">
                                      Transmission
                                    </p>
                                    <p className="font-semibold">
                                      {car.transmission}
                                    </p>
                                  </div>
                                  <div>
                                    <p className="text-sm text-slate-600">
                                      Fuel
                                    </p>
                                    <p className="font-semibold">{car.fuel}</p>
                                  </div>
                                  <div>
                                    <p className="text-sm text-slate-600">
                                      Seats
                                    </p>
                                    <p className="font-semibold">{car.seats}</p>
                                  </div>
                                </div>

                                <div className="flex items-center justify-between border-t border-slate-200 pt-4">
                                  <div>
                                    <p className="text-sm text-slate-600">
                                      Daily Rate
                                    </p>
                                    <div className="flex items-baseline gap-2">
                                      {car.discountedPrice ? (
                                        <>
                                          <p className="text-3xl font-bold text-amber-600">
                                            ${car.discountedPrice}
                                          </p>
                                          <p className="text-lg text-slate-400 line-through">
                                            ${car.dailyPrice}
                                          </p>
                                        </>
                                      ) : (
                                        <p className="text-3xl font-bold text-amber-600">
                                          ${car.dailyPrice}
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                  <Button className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold">
                                    Book Now
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </Link>
                        </Card>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Pagination */}
              {filteredCars.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-8 flex justify-center"
                >
                  <div className="flex items-center gap-2">
                    <Button variant="outline" disabled>
                      Previous
                    </Button>
                    <Button
                      variant="outline"
                      className="bg-amber-50 border-amber-200 text-amber-700"
                    >
                      1
                    </Button>
                    <Button variant="outline">2</Button>
                    <Button variant="outline">3</Button>
                    <Button variant="outline">Next</Button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
