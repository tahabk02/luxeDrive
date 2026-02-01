const mongoose = require("mongoose");

const carSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    brand: {
      type: String,
      required: true,
      trim: true,
    },
    model: {
      type: String,
      required: true,
      trim: true,
    },
    year: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      enum: ["sports", "luxury", "suv", "electric", "classic"],
      required: true,
    },
    pricePerDay: {
      type: Number,
      required: true,
      min: 0,
    },
    discount: {
      percentage: {
        type: Number,
        default: 0,
        min: 0,
        max: 100,
      },
      validUntil: Date,
    },
    images: [
      {
        url: String,
        publicId: String,
        isPrimary: {
          type: Boolean,
          default: false,
        },
      },
    ],
    features: [
      {
        name: String,
        icon: String,
        description: String,
      },
    ],
    specifications: {
      engine: String,
      horsepower: Number,
      torque: Number,
      acceleration: String,
      topSpeed: Number,
      fuelType: {
        type: String,
        enum: ["petrol", "diesel", "electric", "hybrid"],
      },
      transmission: {
        type: String,
        enum: ["automatic", "manual", "semi-automatic"],
      },
      seats: Number,
      doors: Number,
      color: String,
      interiorColor: String,
    },
    location: {
      city: String,
      address: String,
      coordinates: {
        lat: Number,
        lng: Number,
      },
    },
    availability: {
      status: {
        type: String,
        enum: ["available", "booked", "maintenance", "unavailable"],
        default: "available",
      },
      nextAvailable: Date,
      maintenanceSchedule: [
        {
          startDate: Date,
          endDate: Date,
          description: String,
        },
      ],
    },
    insurance: {
      provider: String,
      policyNumber: String,
      coverageAmount: Number,
      validUntil: Date,
    },
    ratings: {
      average: {
        type: Number,
        default: 0,
        min: 0,
        max: 5,
      },
      count: {
        type: Number,
        default: 0,
      },
      reviews: [
        {
          user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
          },
          rating: Number,
          comment: String,
          date: {
            type: Date,
            default: Date.now,
          },
        },
      ],
    },
    bookingsCount: {
      type: Number,
      default: 0,
    },
    revenue: {
      type: Number,
      default: 0,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

// Virtual for discounted price
carSchema.virtual("discountedPrice").get(function () {
  if (
    this.discount.percentage > 0 &&
    (!this.discount.validUntil || this.discount.validUntil > new Date())
  ) {
    return this.pricePerDay * (1 - this.discount.percentage / 100);
  }
  return this.pricePerDay;
});

// Method to check availability for a date range
carSchema.methods.isAvailable = function (startDate, endDate) {
  if (this.availability.status !== "available") return false;

  if (
    this.availability.nextAvailable &&
    startDate < this.availability.nextAvailable
  ) {
    return false;
  }

  // Check maintenance schedule
  for (const maintenance of this.availability.maintenanceSchedule) {
    if (
      (startDate >= maintenance.startDate &&
        startDate <= maintenance.endDate) ||
      (endDate >= maintenance.startDate && endDate <= maintenance.endDate) ||
      (startDate <= maintenance.startDate && endDate >= maintenance.endDate)
    ) {
      return false;
    }
  }

  return true;
};

// Method to update average rating
carSchema.methods.updateRating = function () {
  if (this.ratings.reviews.length === 0) {
    this.ratings.average = 0;
    this.ratings.count = 0;
    return;
  }

  const total = this.ratings.reviews.reduce(
    (sum, review) => sum + review.rating,
    0,
  );
  this.ratings.average = total / this.ratings.reviews.length;
  this.ratings.count = this.ratings.reviews.length;
};

module.exports = mongoose.model("Car", carSchema);
