import { MainLayout } from "@/components/layout/MainLayout";
import {
  Award,
  Users,
  Globe,
  Zap,
  Heart,
  Shield,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Target,
  Leaf,
  TrendingUp,
  Clock,
  MapPin,
  Car,
  Star,
  Ribbon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/utils/constants/routes";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function AboutPage() {
  const [animatedStats, setAnimatedStats] = useState({
    customers: 0,
    vehicles: 0,
    cities: 0,
    years: 0,
  });

  const statsRef = useRef(null);
  const [isStatsVisible, setIsStatsVisible] = useState(false);

  // Animation pour les statistiques
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isStatsVisible) {
      const duration = 2000;
      const steps = 60;
      const interval = duration / steps;

      const animateValue = (
        start: number,
        end: number,
        setter: (val: number) => void,
      ) => {
        let current = start;
        const increment = (end - start) / steps;
        const timer = setInterval(() => {
          current += increment;
          if (current >= end) {
            current = end;
            clearInterval(timer);
          }
          setter(Math.floor(current));
        }, interval);
      };

      animateValue(0, 50000, (val) =>
        setAnimatedStats((prev) => ({ ...prev, customers: val })),
      );
      animateValue(0, 500, (val) =>
        setAnimatedStats((prev) => ({ ...prev, vehicles: val })),
      );
      animateValue(0, 30, (val) =>
        setAnimatedStats((prev) => ({ ...prev, cities: val })),
      );
      animateValue(0, 15, (val) =>
        setAnimatedStats((prev) => ({ ...prev, years: val })),
      );
    }
  }, [isStatsVisible]);

  const values = [
    {
      icon: Award,
      title: "Excellence",
      description:
        "Nous livrons une qualité premium dans chaque interaction, garantissant à nos clients uniquement le meilleur.",
      color: "from-amber-500 to-yellow-500",
      gradient: "bg-gradient-to-br from-amber-500/10 to-yellow-500/10",
    },
    {
      icon: Heart,
      title: "Client d'Abord",
      description:
        "Votre satisfaction est notre priorité. Nous faisons l'extra pour dépasser les attentes.",
      color: "from-rose-500 to-pink-500",
      gradient: "bg-gradient-to-br from-rose-500/10 to-pink-500/10",
    },
    {
      icon: Shield,
      title: "Confiance & Sécurité",
      description:
        "Nous maintenons les plus hauts standards de sécurité et de fiabilité pour votre tranquillité d'esprit.",
      color: "from-emerald-500 to-teal-500",
      gradient: "bg-gradient-to-br from-emerald-500/10 to-teal-500/10",
    },
    {
      icon: Sparkles,
      title: "Innovation",
      description:
        "Nous évoluons continuellement et adoptons les technologies de pointe pour améliorer votre expérience.",
      color: "from-purple-500 to-indigo-500",
      gradient: "bg-gradient-to-br from-purple-500/10 to-indigo-500/10",
    },
  ];

  const stats = [
    {
      number: animatedStats.customers.toLocaleString() + "+",
      label: "Clients Satisfaits",
      icon: Users,
      suffix: "K",
    },
    {
      number: animatedStats.vehicles,
      label: "Véhicules de Luxe",
      icon: Car,
      suffix: "+",
    },
    {
      number: animatedStats.cities,
      label: "Villes Mondiales",
      icon: MapPin,
      suffix: "+",
    },
    {
      number: animatedStats.years,
      label: "Années d'Excellence",
      icon: Star,
      suffix: "+",
    },
  ];

  const team = [
    {
      name: "Marcus Richardson",
      role: "Fondateur & PDG",
      bio: "Leader visionnaire avec 20+ ans dans l'industrie automobile de luxe",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      social: {
        linkedin: "#",
        twitter: "#",
      },
      achievements: ["Prix de l'Innovation 2023", "Forbes 30 Under 30"],
    },
    {
      name: "Elena Vasquez",
      role: "Directrice des Opérations",
      bio: "Experte en logistique et gestion de flotte, assurant un service premium",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face",
      social: {
        linkedin: "#",
        twitter: "#",
      },
      achievements: ["Meilleure Opérations 2022", "Certifiée Six Sigma"],
    },
    {
      name: "David Chen",
      role: "Responsable Expérience Client",
      bio: "Dédié à créer des parcours clients exceptionnels et une satisfaction maximale",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
      social: {
        linkedin: "#",
        twitter: "#",
      },
      achievements: ["NPS 98%", "Prix Service Client"],
    },
    {
      name: "Sarah Johnson",
      role: "Directrice de l'Innovation",
      bio: "Pilote l'avancement technologique et la transformation digitale",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      social: {
        linkedin: "#",
        twitter: "#",
      },
      achievements: ["15 Brevets", "Innovation Award 2024"],
    },
  ];

  const milestones = [
    {
      year: "2009",
      title: "Fondation de LuxeDrive",
      description:
        "Démarrage avec une flotte de 50 véhicules premium à New York",
      icon: Target,
      achievements: ["Première location", "50 véhicules"],
    },
    {
      year: "2014",
      title: "Expansion à 10 Villes",
      description: "Croissance dans les principales zones métropolitaines",
      icon: Globe,
      achievements: ["10 villes", "200 véhicules"],
    },
    {
      year: "2018",
      title: "Services Premium Lancés",
      description:
        "Introduction de services concierges et d'expériences personnalisées",
      icon: Ribbon,
      achievements: ["Service 5 étoiles", "Conciergerie 24/7"],
    },
    {
      year: "2021",
      title: "Expansion Mondiale",
      description: "Présence dans 30 villes à travers 15 pays",
      icon: TrendingUp,
      achievements: ["30 villes", "15 pays"],
    },
    {
      year: "2023",
      title: "Transformation Digitale",
      description:
        "Lancement de la plateforme de réservation et application mobile de pointe",
      icon: Zap,
      achievements: ["App mobile", "IA intégrée"],
    },
    {
      year: "2024",
      title: "Lancement LuxeDrive Pro",
      description: "Révolution de la location avec personnalisation par IA",
      icon: Sparkles,
      achievements: ["LuxeDrive Pro", "Expérience IA"],
    },
  ];

  const certifications = [
    { name: "ISO 9001:2015", description: "Qualité Premium" },
    { name: "Safety Excellence", description: "Sécurité Maximale" },
    { name: "Eco-Luxury Certified", description: "Durabilité" },
    { name: "Customer Excellence", description: "Satisfaction 99%" },
  ];

  return (
    <MainLayout>
      {/* Hero Section avec Parallax */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-black to-primary/90 text-primary-foreground py-20 md:py-32">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920&q=80')] bg-cover bg-center opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        </div>

        <div className="container relative px-4 md:px-6 z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">
                Leader du Luxe depuis 2009
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 bg-clip-text text-transparent">
                Redéfinir
              </span>
              <br />
              l'Expérience Automobile
            </h1>

            <p className="text-xl text-primary-foreground/80 max-w-2xl mb-8">
              LuxeDrive Pro transforme la location de voitures de luxe grâce à
              l'innovation, l'excellence du service et une passion inébranlable
              pour l'exceptionnel.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to={ROUTES.CARS}
                className="group relative px-8 py-4 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-bold hover:from-amber-600 hover:to-yellow-600 transition-all duration-300 shadow-2xl shadow-amber-500/30 inline-flex items-center justify-center gap-2 overflow-hidden"
              >
                <span className="relative z-10">Explorer la Flotte</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </Link>

              <button className="px-8 py-4 rounded-lg border-2 border-white/30 text-white font-bold hover:bg-white/10 backdrop-blur-sm transition-all group">
                <span className="flex items-center gap-2">
                  <span>Visionner le Film</span>
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <div className="w-0 h-0 border-t-4 border-b-4 border-l-8 border-transparent border-l-white ml-1" />
                  </div>
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mission & Vision avec Effet Glassmorphism */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-primary/5" />

        <div className="container relative px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-br from-amber-500/20 to-transparent rounded-full blur-xl" />

              <div className="bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-sm border border-white/10 rounded-2xl p-8 shadow-2xl">
                <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  Notre Mission
                </h2>

                <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                  Offrir l'expérience de location de voiture de luxe la plus
                  exceptionnelle au monde en combinant des véhicules premium, un
                  service d'excellence et une technologie de pointe. Nous
                  croyons que chaque client mérite de se sentir comme de la
                  royauté.
                </p>

                <div className="space-y-4">
                  {[
                    "Flotte soigneusement sélectionnée des véhicules les plus prestigieux",
                    "Support concierge 24/7 et service personnalisé",
                    "Tarification transparente sans frais cachés",
                    "Livraison et reprise sur mesure",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 group">
                      <div className="w-2 h-2 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full group-hover:scale-150 transition-transform" />
                      <span className="text-gray-300 group-hover:text-white transition-colors">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-12"
            >
              <div>
                <h3 className="text-3xl font-bold mb-4">Notre Vision</h3>
                <p className="text-lg text-muted-foreground">
                  Devenir la plateforme de location de voitures de luxe la plus
                  innovante et fiable, reconnue mondialement pour établir de
                  nouveaux standards dans les expériences clients premium.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {certifications.map((cert, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: idx * 0.1 }}
                    className="bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm border border-white/5 rounded-xl p-4 text-center hover:border-amber-500/30 transition-all group"
                  >
                    <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-amber-500/20 to-transparent rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <CheckCircle className="w-6 h-6 text-amber-400" />
                    </div>
                    <h4 className="font-bold text-sm mb-1">{cert.name}</h4>
                    <p className="text-xs text-gray-400">{cert.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section Interactive */}
      <section ref={statsRef} className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-primary/5" />

        <div className="container relative px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Notre <span className="text-primary">Impact</span> en Chiffres
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Des chiffres qui racontent notre histoire de succès et
              d'excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="group relative"
                >
                  <div className="relative bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center overflow-hidden hover:border-primary/30 transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative z-10">
                      <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-primary/20 to-primary/5 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>

                      <p className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                        {stat.number}
                      </p>
                      <p className="text-sm text-muted-foreground font-medium">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values Section avec Effet 3D */}
      <section className="py-20">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Nos <span className="text-primary">Valeurs</span> Fondamentales
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Les principes qui guident chaque décision et action chez LuxeDrive
              Pro
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group perspective"
                >
                  <div
                    className={`relative h-full ${value.gradient} border border-white/10 rounded-2xl p-8 text-center transform-style-3d transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-primary/10`}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}
                    />

                    <div className="relative z-10">
                      <div
                        className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center transform transition-transform duration-500 group-hover:rotate-y-180`}
                      >
                        <Icon className="w-10 h-10 text-white" />
                      </div>

                      <h3 className="text-xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                          {value.title}
                        </span>
                      </h3>

                      <p className="text-muted-foreground leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline Section Interactive */}
      <section className="py-20 bg-gradient-to-b from-background via-background to-primary/5">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Notre <span className="text-primary">Parcours</span> d'Excellence
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              De nos humbles débuts à notre leadership mondial actuel
            </p>
          </motion.div>

          <div className="relative max-w-4xl mx-auto">
            {/* Ligne centrale */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary via-primary/50 to-transparent" />

            {milestones.map((milestone, idx) => {
              const Icon = milestone.icon;
              const isLeft = idx % 2 === 0;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className={`relative flex ${isLeft ? "justify-start" : "justify-end"} mb-16 last:mb-0`}
                >
                  <div
                    className={`w-5/12 ${isLeft ? "pr-8 text-right" : "pl-8"}`}
                  >
                    <div
                      className={`${isLeft ? "ml-auto" : "mr-auto"} max-w-md`}
                    >
                      <div
                        className={`inline-flex items-center gap-2 mb-3 ${isLeft ? "flex-row-reverse" : ""}`}
                      >
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 flex items-center justify-center">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <div
                          className={`${isLeft ? "mr-3 text-right" : "ml-3"}`}
                        >
                          <div className="text-2xl font-bold text-primary">
                            {milestone.year}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Année
                          </div>
                        </div>
                      </div>

                      <div
                        className={`bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-xl p-6 ${isLeft ? "text-right" : "text-left"}`}
                      >
                        <h3 className="text-lg font-bold mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          {milestone.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {milestone.achievements.map((achievement, i) => (
                            <span
                              key={i}
                              className="inline-block px-3 py-1 text-xs bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-full"
                            >
                              {achievement}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Point sur la ligne */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-primary to-primary/70 border-4 border-background" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section avec Effet Hover */}
      <section className="py-20">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Rencontrez Nos <span className="text-primary">Leaders</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              L'équipe visionnaire qui propulse LuxeDrive Pro vers l'excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-primary/30 transition-all duration-300">
                  {/* Image avec effet de révélation */}
                  <div className="relative h-48 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10" />
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />

                    {/* Overlay social */}
                    <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex gap-2">
                        <button className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-primary transition-colors">
                          <span className="text-xs">in</span>
                        </button>
                        <button className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-blue-400 transition-colors">
                          <span className="text-xs">𝕏</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 relative">
                    {/* Badges de réalisations */}
                    <div className="absolute -top-3 left-6 right-6 flex flex-wrap gap-1 justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {member.achievements.map((achievement, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 text-xs bg-gradient-to-r from-primary/20 to-primary/10 border border-primary/20 rounded-full backdrop-blur-sm"
                        >
                          {achievement}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                    <p className="text-sm text-primary font-semibold mb-3">
                      {member.role}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Section avec Animation */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-500/5 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=1920&q=80')] bg-cover bg-center opacity-5" />
        </div>

        <div className="container relative px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-6">
                <Leaf className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-medium text-emerald-400">
                  Durabilité & Impact
                </span>
              </div>

              <h2 className="text-4xl font-bold mb-6">
                Luxe <span className="text-emerald-400">Responsable</span>
              </h2>

              <p className="text-lg text-muted-foreground mb-8">
                Chez LuxeDrive Pro, nous nous engageons en faveur de la
                responsabilité environnementale et du développement durable.
                Nous transformons notre flotte pour inclure davantage de
                véhicules électriques et hybrides, réduisant notre empreinte
                carbone tout en maintenant l'expérience de luxe que nos clients
                attendent.
              </p>

              <div className="space-y-6">
                {[
                  {
                    icon: Zap,
                    title: "Initiative Flotte Verte",
                    description:
                      "30% de notre flotte est composée de véhicules électriques ou hybrides",
                    progress: 30,
                    color: "from-emerald-500 to-teal-500",
                  },
                  {
                    icon: Globe,
                    title: "Opérations Neutres en Carbone",
                    description:
                      "Nous compensons 100% des émissions carbone de nos locations",
                    progress: 100,
                    color: "from-blue-500 to-cyan-500",
                  },
                  {
                    icon: Heart,
                    title: "Don Communautaire",
                    description:
                      "1% de toutes les réservations va à des œuvres caritatives environnementales",
                    progress: 100,
                    color: "from-rose-500 to-pink-500",
                  },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="group"
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}
                        >
                          <Icon className="w-6 h-6 text-white" />
                        </div>

                        <div className="flex-1">
                          <h3 className="font-bold text-foreground mb-1">
                            {item.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-3">
                            {item.description}
                          </p>

                          {/* Progress bar */}
                          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${item.progress}%` }}
                              transition={{ duration: 1, delay: idx * 0.2 }}
                              className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                            />
                          </div>
                          <div className="text-right mt-1">
                            <span className="text-xs text-muted-foreground">
                              {item.progress}% accompli
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1560958089-b8a46dd52291?w=800&h=800&fit=crop"
                  alt="Véhicule électrique de luxe"
                  className="w-full h-auto"
                />

                {/* Overlay de données */}
                <div className="absolute bottom-6 left-6 right-6 bg-black/50 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-sm text-gray-300">
                        Impact Carbone Réduit
                      </div>
                      <div className="text-2xl font-bold text-emerald-400">
                        45%
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-300">
                        Véhicules Électriques
                      </div>
                      <div className="text-2xl font-bold text-emerald-400">
                        150+
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-300">CO2 Compensé</div>
                      <div className="text-2xl font-bold text-emerald-400">
                        500T
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section Finale avec Effet Glow */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80')] bg-cover bg-center opacity-10" />

          {/* Particules animées */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-primary/30 rounded-full"
                initial={{
                  x: Math.random() * 100 + "vw",
                  y: Math.random() * 100 + "vh",
                  opacity: 0,
                }}
                animate={{
                  x: Math.random() * 100 + "vw",
                  y: Math.random() * 100 + "vh",
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: i * 0.1,
                }}
              />
            ))}
          </div>
        </div>

        <div className="container relative px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-primary/30">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="font-medium">Prêt pour l'Expérience Ultime</span>
            </div>

            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Votre Voyage de{" "}
              <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 bg-clip-text text-transparent">
                Luxe
              </span>{" "}
              Commence Ici
            </h2>

            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Rejoignez des milliers de clients satisfaits qui ont choisi
              LuxeDrive Pro pour leurs besoins de location premium.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                to={ROUTES.CARS}
                className="group relative px-10 py-5 rounded-xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-bold hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 inline-flex items-center justify-center gap-3"
              >
                <span className="relative z-10 text-lg">
                  Explorer Notre Flotte
                </span>
                <ArrowRight className="w-6 h-6 relative z-10 group-hover:translate-x-2 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </Link>

              <Link
                to={ROUTES.CONTACT}
                className="px-10 py-5 rounded-xl border-2 border-primary/30 text-foreground font-bold hover:bg-primary/5 backdrop-blur-sm transition-all duration-300 group"
              >
                <span className="flex items-center justify-center gap-3">
                  <span className="text-lg">Réservation VIP</span>
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <div className="w-0 h-0 border-t-4 border-b-4 border-l-6 border-transparent border-l-primary ml-1" />
                  </div>
                </span>
              </Link>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10">
              <p className="text-sm text-muted-foreground">
                ⚡ Livraison en 60 minutes • 🛡️ Assurance Premium Incluse • ✨
                Service Concierge 24/7
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </MainLayout>
  );
}
