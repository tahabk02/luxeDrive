// components/layout/MainLayout.tsx
import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

interface MainLayoutProps {
  children: ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-16">
        {" "}
        {/* pt-16 pour compenser la navbar fixe */}
        {children}
      </main>
      <Footer />
    </div>
  );
};
