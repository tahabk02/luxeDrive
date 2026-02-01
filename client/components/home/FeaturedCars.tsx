import { Link } from "react-router-dom";
import { ROUTES } from "@/utils/constants/routes";
import { Star, ArrowRight, Fuel, Users, Zap } from "lucide-react";
import { formatPrice } from "@/utils/helpers/priceCalculator";

interface FeaturedCarProps {
  id: string;
  name: string;
  brand: string;
  image: string;
  pricePerDay: number;
  category: string;
  seats: number;
  fuelType: string;
  rating: number;
}

const CarCard = ({ id, name, brand, image, pricePerDay, category, seats, fuelType, rating }: FeaturedCarProps) => {
  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      luxury: "bg-secondary/10 text-secondary",
      sport: "bg-accent/10 text-accent",
      exotic: "bg-pink-500/10 text-pink-500",
      suv: "bg-blue-500/10 text-blue-500",
    };
    return colors[category] || "bg-primary/10 text-primary";
  };

  return (
    <div className="card-luxury group overflow-hidden">
      {/* Image */}
      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-primary/20 to-blue-900/20">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold capitalize ${getCategoryColor(category)}`}>
          {category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <div>
          <p className="text-sm text-muted-foreground uppercase tracking-wider">{brand}</p>
          <h3 className="text-xl font-bold text-foreground mt-1">{name}</h3>
        </div>

        {/* Features */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground py-3 border-y border-border">
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{seats} Seats</span>
          </div>
          <div className="flex items-center gap-1">
            <Fuel className="w-4 h-4" />
            <span className="capitalize">{fuelType}</span>
          </div>
          <div className="flex items-center gap-1">
            <Zap className="w-4 h-4" />
            <span>Auto</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Starting from</p>
            <p className="text-2xl font-bold text-primary">{formatPrice(pricePerDay)}</p>
            <p className="text-xs text-muted-foreground">/day</p>
          </div>
          <Link
            to={`${ROUTES.CARS}/${id}`}
            className="p-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all group-hover:translate-x-1"
          >
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export const FeaturedCars = () => {
  // Mock featured cars data
  const featuredCars: FeaturedCarProps[] = [
    {
      id: "1",
      name: "911 Turbo",
      brand: "Porsche",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500&h=300&fit=crop",
      pricePerDay: 1200,
      category: "sport",
      seats: 2,
      fuelType: "petrol",
      rating: 4.9,
    },
    {
      id: "2",
      name: "S-Class",
      brand: "Mercedes-Benz",
      image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=500&h=300&fit=crop",
      pricePerDay: 800,
      category: "luxury",
      seats: 5,
      fuelType: "petrol",
      rating: 4.8,
    },
    {
      id: "3",
      name: "Huracán Spyder",
      brand: "Lamborghini",
      image: "https://images.unsplash.com/photo-1567818735868-e71b99932e29?w=500&h=300&fit=crop",
      pricePerDay: 2500,
      category: "exotic",
      seats: 2,
      fuelType: "petrol",
      rating: 5.0,
    },
    {
      id: "4",
      name: "Model S",
      brand: "Tesla",
      image: "https://images.unsplash.com/photo-1560958089-b8a46dd52291?w=500&h=300&fit=crop",
      pricePerDay: 450,
      category: "luxury",
      seats: 5,
      fuelType: "electric",
      rating: 4.7,
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container px-4 md:px-6">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Featured Vehicles
          </h2>
          <p className="text-lg text-muted-foreground">
            Discover our hand-picked selection of premium vehicles, curated specifically for discerning travelers seeking the ultimate driving experience.
          </p>
        </div>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCars.map((car) => (
            <CarCard key={car.id} {...car} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link
            to={ROUTES.CARS}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all hover:shadow-lg hover:-translate-y-1"
          >
            View All Vehicles
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};
