// components/layout/Navbar.tsx
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Car, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Accueil" },
    { path: "/cars", label: "Collection" },
    { path: "/about", label: "À Propos" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="relative">
              <Car className="w-8 h-8 text-amber-500" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-slate-900">
                LuxeDrive
              </span>
              <span className="text-xs font-semibold text-amber-500">
                MAROC
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`font-medium transition-colors ${
                  location.pathname === item.path
                    ? "text-amber-600 font-semibold"
                    : "text-slate-700 hover:text-amber-500"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* CTA Buttons */}
            <div className="flex items-center gap-4">
              <Link to="/auth/login">
                <Button variant="ghost" className="hover:bg-slate-100">
                  Connexion
                </Button>
              </Link>
              <Link to="/booking">
                <Button className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-lg hover:shadow-xl">
                  Réserver
                </Button>
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-slate-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-700"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-slate-200 space-y-2">
                <Link to="/auth/login" onClick={() => setIsOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start">
                    Connexion
                  </Button>
                </Link>
                <Link to="/booking" onClick={() => setIsOpen(false)}>
                  <Button className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white">
                    Réserver
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
