import { Link } from "react-router-dom";
import { ROUTES } from "@/utils/constants/routes";
import { ArrowRight, Zap } from "lucide-react";

export const CTASection = () => {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-primary via-primary to-blue-900 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 right-0 transform translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl z-0" />
      <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-secondary/10 rounded-full blur-3xl z-0" />

      <div className="container relative z-10 px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/40 backdrop-blur">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">
              Limited Time Offer
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight">
            Ready to Drive in Style?
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust LuxeDrive Pro for
            their premium vehicle rental needs. Start your journey today.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              to={ROUTES.CARS}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/90 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              Browse Fleet Now
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to={ROUTES.CONTACT}
              className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-primary-foreground/10 text-primary-foreground font-semibold border border-primary-foreground/20 hover:bg-primary-foreground/20 transition-all duration-300"
            >
              Schedule a Test Drive
            </Link>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-6 justify-center pt-8 text-sm text-primary-foreground/80">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary" />
              <span>SSL Secure Booking</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent" />
              <span>Money-Back Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary" />
              <span>Fully Insured</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
