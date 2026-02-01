import { Shield, Zap, Award, Headphones, MapPin, Clock } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Premium Vehicles",
    description:
      "Hand-picked fleet of luxury and exotic cars, meticulously maintained to perfection.",
  },
  {
    icon: Zap,
    title: "Instant Booking",
    description:
      "Book your dream car in seconds with our intuitive and seamless booking system.",
  },
  {
    icon: Award,
    title: "Best Prices",
    description:
      "Competitive rates on luxury vehicles with transparent pricing and no hidden fees.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Dedicated customer support available round the clock to assist you anytime.",
  },
  {
    icon: MapPin,
    title: "Multiple Locations",
    description:
      "Convenient pick-up and drop-off points across major cities and airports.",
  },
  {
    icon: Clock,
    title: "Flexible Duration",
    description:
      "Rent for hours, days, weeks, or months - choose what works best for you.",
  },
];

export const WhyChooseUs = () => {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-primary/5 to-background">
      <div className="container px-4 md:px-6">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Why Choose LuxeDrive Pro?
          </h2>
          <p className="text-lg text-muted-foreground">
            We set the standard for luxury car rentals with exceptional service,
            premium vehicles, and unbeatable value.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="card-luxury p-8 space-y-4 hover:translate-y-[-4px] transition-transform"
              >
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Trust Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-secondary mb-2">
              98%
            </div>
            <p className="text-muted-foreground">Customer Satisfaction Rate</p>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
              15+
            </div>
            <p className="text-muted-foreground">Years of Excellence</p>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-secondary mb-2">
              50+
            </div>
            <p className="text-muted-foreground">Cities Worldwide</p>
          </div>
        </div>
      </div>
    </section>
  );
};
