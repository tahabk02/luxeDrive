import { MainLayout } from "@/components/layout/MainLayout";
import { ROUTES } from "@/utils/constants/routes";
import { Link } from "react-router-dom";
import { Zap, ArrowLeft } from "lucide-react";

interface PlaceholderPageProps {
  title: string;
}

export const PlaceholderPage = ({ title }: PlaceholderPageProps) => {
  return (
    <MainLayout>
      <div className="min-h-[60vh] flex items-center justify-center px-4 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-lg w-full space-y-8 text-center">
          {/* Icon */}
          <div className="flex justify-center">
            <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center">
              <Zap className="w-10 h-10 text-secondary animate-pulse" />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              {title}
            </h1>
            
            <p className="text-lg text-muted-foreground">
              This page is coming soon! We're working hard to bring you an amazing experience.
            </p>
            
            <div className="bg-card border border-border rounded-lg p-6 mt-8">
              <p className="text-sm text-muted-foreground mb-4">
                Have suggestions for what should go here? Let us know!
              </p>
              <p className="text-xs text-muted-foreground">
                Contact us at <a href="mailto:hello@luxedrive.pro" className="text-accent hover:text-accent/80 font-semibold">hello@luxedrive.pro</a>
              </p>
            </div>
          </div>

          {/* CTA */}
          <Link
            to={ROUTES.HOME}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all hover:shadow-lg"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
        </div>
      </div>
    </MainLayout>
  );
};
