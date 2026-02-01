import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { ROUTES } from "@/utils/constants/routes";
import { ArrowLeft, Construction } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <MainLayout>
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="max-w-md text-center space-y-6">
          {/* Icon */}
          <div className="flex justify-center">
            <Construction className="w-16 h-16 text-secondary/60" />
          </div>

          {/* Heading */}
          <div>
            <h1 className="text-6xl md:text-7xl font-bold text-primary mb-4">404</h1>
            <h2 className="text-2xl font-bold text-foreground">Page Not Found</h2>
          </div>

          {/* Description */}
          <p className="text-muted-foreground text-lg">
            The page you're looking for doesn't exist yet or might be under development. Let us know if you'd like us to add this feature!
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Link
              to={ROUTES.HOME}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all hover:shadow-lg"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </Link>
            <Link
              to={ROUTES.CARS}
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-secondary/10 text-secondary font-semibold border border-secondary/20 hover:bg-secondary/20 transition-all"
            >
              Browse Fleet
            </Link>
          </div>

          {/* Additional help */}
          <p className="text-sm text-muted-foreground pt-4">
            If you believe this is an error, please <Link to={ROUTES.CONTACT} className="text-accent hover:text-accent/80">contact our support team</Link>.
          </p>
        </div>
      </div>
    </MainLayout>
  );
};

export default NotFound;
