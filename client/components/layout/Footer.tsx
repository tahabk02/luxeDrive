import { Link } from "react-router-dom";
import { ROUTES } from "@/utils/constants/routes";
import { Mail, MapPin, Phone } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-black text-slate-100">
      <div className="container px-4 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center font-bold text-slate-900">
                LD
              </div>
              <div>
                <span className="font-bold text-lg text-white">LuxeDrive</span>
                <p className="text-xs text-amber-400">🇲🇦 Maroc</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              La meilleure plateforme de location de véhicules premium au Maroc.
              Service exceptionnel et voitures de luxe pour vos déplacements.
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-amber-400" />
                <a
                  href="tel:+212522123456"
                  className="text-slate-300 hover:text-amber-400 transition-colors"
                >
                  +212 5 22 12 34 56
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-amber-400" />
                <a
                  href="mailto:contact@luxedrive.ma"
                  className="text-slate-300 hover:text-amber-400 transition-colors"
                >
                  contact@luxedrive.ma
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span className="text-slate-300">Casablanca, Maroc</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white text-lg">Explorez</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to={ROUTES.HOME}
                  className="text-slate-400 hover:text-amber-400 transition-colors"
                >
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.CARS}
                  className="text-slate-400 hover:text-amber-400 transition-colors"
                >
                  Nos Voitures
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.ABOUT}
                  className="text-slate-400 hover:text-amber-400 transition-colors"
                >
                  À Propos
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.CONTACT}
                  className="text-slate-400 hover:text-amber-400 transition-colors"
                >
                  Nous Contacter
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white text-lg">Compte</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to={ROUTES.LOGIN}
                  className="text-slate-400 hover:text-amber-400 transition-colors"
                >
                  Connexion
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.REGISTER}
                  className="text-slate-400 hover:text-amber-400 transition-colors"
                >
                  Inscription
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.DASHBOARD}
                  className="text-slate-400 hover:text-amber-400 transition-colors"
                >
                  Tableau de Bord
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-amber-400 transition-colors"
                >
                  Centre d'Aide
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white text-lg">Légal</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-amber-400 transition-colors"
                >
                  Politique de Confidentialité
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-amber-400 transition-colors"
                >
                  Conditions d'Utilisation
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-amber-400 transition-colors"
                >
                  Politique sur les Cookies
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-amber-400 transition-colors"
                >
                  Accessibilité
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 pt-8 border-t border-slate-700/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
            <p>© {currentYear} LuxeDrive. Tous droits réservés. 🇲🇦</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-amber-400 transition-colors">
                Facebook
              </a>
              <a href="#" className="hover:text-amber-400 transition-colors">
                Twitter
              </a>
              <a href="#" className="hover:text-amber-400 transition-colors">
                Instagram
              </a>
              <a href="#" className="hover:text-amber-400 transition-colors">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
