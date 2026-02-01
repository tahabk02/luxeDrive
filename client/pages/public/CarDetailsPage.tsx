import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Car } from "@/types/car";
import { carsService } from "@/services/carsService";
import {
  ArrowLeft,
  Star,
  Users,
  Fuel,
  Gauge,
  Shield,
  Heart,
  Share2,
} from "lucide-react";

export default function CarDetailsPage() {
  const { carId } = useParams<{ carId: string }>();
  const navigate = useNavigate();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [isFavorite, setIsFavorite] = useState(false);
  const [totalDays, setTotalDays] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    loadCarDetails();
  }, [carId]);

  useEffect(() => {
    if (pickupDate && returnDate) {
      const start = new Date(pickupDate);
      const end = new Date(returnDate);
      const days = Math.ceil(
        (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24),
      );
      setTotalDays(Math.max(1, days));
      if (car) {
        setTotalPrice(days * car.dailyPrice);
      }
    }
  }, [pickupDate, returnDate, car]);

  const loadCarDetails = async () => {
    try {
      if (carId) {
        const carData = await carsService.getCarById(carId);
        setCar(carData);
      }
    } catch (error) {
      console.error("Failed to load car details:", error);
      navigate("/cars");
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = () => {
    if (!pickupDate || !returnDate) {
      alert("Please select pickup and return dates");
      return;
    }
    // Navigate to booking page with selected dates and car
    const params = new URLSearchParams({
      carId: carId || "",
      pickupDate,
      returnDate,
      totalPrice: totalPrice.toString(),
    });
    navigate(`/booking?${params.toString()}`);
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full mx-auto mb-4" />
            <p className="text-slate-600">Loading car details...</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!car) {
    return (
      <MainLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-xl text-slate-900 mb-4">Car not found</p>
            <Link to="/cars">
              <Button>Back to Cars</Button>
            </Link>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="min-h-screen bg-slate-50">
        {/* Back Button */}
        <div className="bg-white border-b border-slate-200 sticky top-20 z-10">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <button
              onClick={() => navigate("/cars")}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-semibold"
            >
              <ArrowLeft className="h-5 w-5" />
              Back to Cars
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - Images & Details */}
            <div className="lg:col-span-2">
              {/* Main Image */}
              <div className="w-full h-96 bg-gradient-to-br from-slate-400 to-slate-500 rounded-2xl flex items-center justify-center text-8xl mb-6">
                🏎️
              </div>

              {/* Car Info Header */}
              <div className="bg-white rounded-xl p-8 mb-6 shadow-sm">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <p className="text-amber-500 font-semibold text-lg">
                      {car.brand}
                    </p>
                    <h1 className="text-4xl font-bold text-slate-900">
                      {car.model}
                    </h1>
                  </div>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setIsFavorite(!isFavorite)}
                      className="p-3 rounded-full hover:bg-slate-100 transition"
                    >
                      <Heart
                        className={`h-6 w-6 ${
                          isFavorite
                            ? "fill-red-500 text-red-500"
                            : "text-slate-400"
                        }`}
                      />
                    </button>
                    <button className="p-3 rounded-full hover:bg-slate-100 transition">
                      <Share2 className="h-6 w-6 text-slate-600" />
                    </button>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 text-amber-500 fill-amber-500" />
                    <span className="font-bold text-lg">{car.rating}</span>
                    <span className="text-slate-600">
                      ({car.reviews} reviews)
                    </span>
                  </div>
                </div>

                <p className="text-slate-700 text-lg mb-6">{car.description}</p>

                {/* Key Specs */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-slate-100 p-4 rounded-lg">
                    <Users className="h-5 w-5 text-amber-500 mb-2" />
                    <p className="text-sm text-slate-600">Seats</p>
                    <p className="font-bold text-lg">{car.seats}</p>
                  </div>
                  <div className="bg-slate-100 p-4 rounded-lg">
                    <Fuel className="h-5 w-5 text-amber-500 mb-2" />
                    <p className="text-sm text-slate-600">Fuel Type</p>
                    <p className="font-bold text-lg">{car.fuel}</p>
                  </div>
                  <div className="bg-slate-100 p-4 rounded-lg">
                    <Gauge className="h-5 w-5 text-amber-500 mb-2" />
                    <p className="text-sm text-slate-600">Transmission</p>
                    <p className="font-bold text-lg capitalize">
                      {car.transmission}
                    </p>
                  </div>
                  <div className="bg-slate-100 p-4 rounded-lg">
                    <Shield className="h-5 w-5 text-amber-500 mb-2" />
                    <p className="text-sm text-slate-600">Category</p>
                    <p className="font-bold text-lg capitalize">
                      {car.category}
                    </p>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="bg-white rounded-xl p-8 shadow-sm mb-6">
                <h2 className="text-2xl font-bold mb-6">
                  Features & Amenities
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {car.features?.map((feature, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg"
                    >
                      <div className="w-2 h-2 bg-amber-500 rounded-full" />
                      <span className="text-slate-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Booking Info */}
              <div className="bg-white rounded-xl p-8 shadow-sm">
                <h2 className="text-2xl font-bold mb-6">Rental Information</h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-slate-600 mb-2">Daily Rate</p>
                    <p className="text-3xl font-bold text-amber-500">
                      ${car.dailyPrice}{" "}
                      <span className="text-lg text-slate-600">/day</span>
                    </p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <p className="text-sm text-slate-600 mb-1">Includes</p>
                    <ul className="text-sm space-y-1 text-slate-700">
                      <li>✓ Full Insurance Coverage</li>
                      <li>✓ GPS Navigation</li>
                      <li>✓ 24/7 Roadside Assistance</li>
                      <li>✓ Free Cancellation</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Booking Form */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl p-8 shadow-lg sticky top-32">
                <h2 className="text-2xl font-bold mb-6">Book This Vehicle</h2>

                <div className="space-y-6">
                  {/* Pickup Date */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">
                      Pickup Date
                    </label>
                    <input
                      type="date"
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      min={new Date().toISOString().split("T")[0]}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  {/* Return Date */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">
                      Return Date
                    </label>
                    <input
                      type="date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      min={pickupDate || new Date().toISOString().split("T")[0]}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  {/* Pricing Summary */}
                  {totalDays > 0 && (
                    <div className="bg-slate-50 p-4 rounded-lg">
                      <div className="flex justify-between mb-2">
                        <span className="text-slate-600">Rental Days</span>
                        <span className="font-semibold">{totalDays}</span>
                      </div>
                      <div className="flex justify-between mb-2">
                        <span className="text-slate-600">Daily Rate</span>
                        <span className="font-semibold">${car.dailyPrice}</span>
                      </div>
                      <div className="border-t border-slate-200 pt-2 flex justify-between">
                        <span className="text-slate-900 font-bold">
                          Total Price
                        </span>
                        <span className="text-2xl font-bold text-amber-500">
                          ${totalPrice}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* CTA Button */}
                  <Button
                    onClick={handleBooking}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 text-lg"
                  >
                    Proceed to Booking
                  </Button>

                  {/* Conditions */}
                  <div className="text-xs text-slate-600 space-y-1">
                    <p>✓ Free cancellation up to 24 hours</p>
                    <p>✓ Full refund if cancelled</p>
                    <p>✓ Insurance included</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
