import { CAR_BRANDS, CAR_CATEGORIES, FUEL_TYPES } from "@/utils/constants/carBrands";
import { CarFilter } from "@/types/car";
import { X } from "lucide-react";

interface CarFiltersProps {
  filters: CarFilter;
  onFilterChange: (filters: CarFilter) => void;
  onReset: () => void;
}

export const CarFilters = ({ filters, onFilterChange, onReset }: CarFiltersProps) => {
  const handleBrandChange = (brand: string) => {
    onFilterChange({
      ...filters,
      brand: filters.brand === brand ? undefined : brand,
    });
  };

  const handleCategoryChange = (category: any) => {
    onFilterChange({
      ...filters,
      category: filters.category === category ? undefined : category,
    });
  };

  const handleFuelTypeChange = (fuelType: string) => {
    onFilterChange({
      ...filters,
      fuelType: filters.fuelType === fuelType ? undefined : fuelType,
    });
  };

  const handlePriceChange = (min: number, max: number) => {
    onFilterChange({
      ...filters,
      priceRange: [min, max],
    });
  };

  const handleSeatsChange = (seats: number) => {
    onFilterChange({
      ...filters,
      seats: filters.seats === seats ? undefined : seats,
    });
  };

  return (
    <div className="card-luxury p-6 h-fit sticky top-24 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-foreground">Filters</h3>
        {(filters.brand || filters.category || filters.fuelType || filters.priceRange || filters.seats) && (
          <button
            onClick={onReset}
            className="flex items-center gap-1 text-sm text-accent hover:text-accent/80 transition-colors"
          >
            <X className="w-4 h-4" />
            Reset
          </button>
        )}
      </div>

      {/* Brand Filter */}
      <div className="space-y-3 border-b border-border pb-6">
        <h4 className="font-semibold text-foreground text-sm">Brand</h4>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {CAR_BRANDS.map((brand) => (
            <label key={brand} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.brand === brand}
                onChange={() => handleBrandChange(brand)}
                className="w-4 h-4 rounded border-border bg-input cursor-pointer"
              />
              <span className="text-sm text-foreground hover:text-primary transition-colors">
                {brand}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div className="space-y-3 border-b border-border pb-6">
        <h4 className="font-semibold text-foreground text-sm">Category</h4>
        <div className="space-y-2">
          {CAR_CATEGORIES.map((cat) => (
            <label key={cat.value} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.category === cat.value}
                onChange={() => handleCategoryChange(cat.value)}
                className="w-4 h-4 rounded border-border bg-input cursor-pointer"
              />
              <span className="text-sm text-foreground hover:text-primary transition-colors">
                {cat.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Fuel Type Filter */}
      <div className="space-y-3 border-b border-border pb-6">
        <h4 className="font-semibold text-foreground text-sm">Fuel Type</h4>
        <div className="space-y-2">
          {FUEL_TYPES.map((fuel) => (
            <label key={fuel.value} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.fuelType === fuel.value}
                onChange={() => handleFuelTypeChange(fuel.value)}
                className="w-4 h-4 rounded border-border bg-input cursor-pointer"
              />
              <span className="text-sm text-foreground hover:text-primary transition-colors">
                {fuel.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-3 border-b border-border pb-6">
        <h4 className="font-semibold text-foreground text-sm">Price Range (per day)</h4>
        <div className="space-y-3">
          <div>
            <label className="text-xs text-muted-foreground">Min: ${filters.priceRange?.[0] || 100}</label>
            <input
              type="range"
              min="100"
              max="5000"
              step="100"
              value={filters.priceRange?.[0] || 100}
              onChange={(e) =>
                handlePriceChange(parseInt(e.target.value), filters.priceRange?.[1] || 5000)
              }
              className="w-full cursor-pointer"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Max: ${filters.priceRange?.[1] || 5000}</label>
            <input
              type="range"
              min="100"
              max="5000"
              step="100"
              value={filters.priceRange?.[1] || 5000}
              onChange={(e) =>
                handlePriceChange(filters.priceRange?.[0] || 100, parseInt(e.target.value))
              }
              className="w-full cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Seats Filter */}
      <div className="space-y-3">
        <h4 className="font-semibold text-foreground text-sm">Number of Seats</h4>
        <div className="space-y-2">
          {[2, 4, 5, 7, 8].map((seats) => (
            <label key={seats} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.seats === seats}
                onChange={() => handleSeatsChange(seats)}
                className="w-4 h-4 rounded border-border bg-input cursor-pointer"
              />
              <span className="text-sm text-foreground hover:text-primary transition-colors">
                {seats} Seats
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};
