import { useState, useEffect, useRef } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  MessageSquare,
  Headphones,
  AlertCircle,
  Video,
  Play,
  X,
  Sparkles,
  Zap,
  ChevronRight,
  Star,
  Users,
  Car,
  CreditCard,
  ShieldCheck,
  ExternalLink,
  Mic,
  Video as VideoIcon,
  Upload,
  Globe,
  Crown,
} from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/utils/constants/routes";
import { motion, AnimatePresence } from "framer-motion";

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  type: "general" | "support" | "booking" | "complaint" | "vip";
  preferredContact: "email" | "phone" | "whatsapp" | "video";
}

interface FormErrors {
  [key: string]: string;
}

interface VideoCallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const VideoCallModal = ({ isOpen, onClose }: VideoCallModalProps) => {
  const [isConnecting, setIsConnecting] = useState(true);
  const [timeElapsed, setTimeElapsed] = useState(0);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => setIsConnecting(false), 2000);
      const interval = setInterval(() => {
        setTimeElapsed((prev) => prev + 1);
      }, 1000);

      return () => {
        clearTimeout(timer);
        clearInterval(interval);
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="relative w-full max-w-4xl bg-gradient-to-br from-gray-900 to-black rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
              <VideoIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">VIP Video Call</h3>
              <p className="text-sm text-gray-400">
                Connecting to LuxeDrive Concierge
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Video Content */}
        <div className="p-8">
          {isConnecting ? (
            <div className="text-center py-12">
              <div className="relative inline-block mb-6">
                <div className="w-24 h-24 rounded-full border-4 border-primary/30 animate-ping" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                    <VideoIcon className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>
              <h4 className="text-2xl font-bold text-white mb-2">
                Connecting...
              </h4>
              <p className="text-gray-400">
                Please wait while we connect you with our VIP concierge
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-8">
              {/* Agent Video */}
              <div className="col-span-2">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-32 h-32 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center mx-auto mb-6">
                        <Users className="w-16 h-16 text-white" />
                      </div>
                      <h4 className="text-2xl font-bold text-white mb-2">
                        Emma Wilson
                      </h4>
                      <p className="text-gray-300">
                        Senior Concierge Specialist
                      </p>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg px-3 py-2">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-sm text-white">Live</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Controls & Info */}
              <div className="space-y-6">
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4">
                  <h5 className="font-bold text-white mb-3">
                    Call Information
                  </h5>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-400">Duration</span>
                      <span className="text-sm text-white">
                        {Math.floor(timeElapsed / 60)}:
                        {String(timeElapsed % 60).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-400">Agent</span>
                      <span className="text-sm text-white">Emma Wilson</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-400">
                        Service Level
                      </span>
                      <span className="text-sm text-secondary font-semibold">
                        VIP Platinum
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <button className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg transition-all">
                    <Mic className="w-5 h-5" />
                    Unmute
                  </button>
                  <button className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-white/10 text-white font-semibold hover:bg-white/20 transition-all">
                    <VideoIcon className="w-5 h-5" />
                    Turn On Camera
                  </button>
                  <button className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-red-500/20 text-red-300 font-semibold hover:bg-red-500/30 transition-all">
                    <Phone className="w-5 h-5 rotate-135" />
                    End Call
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    type: "general",
    preferredContact: "email",
  });

  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const formRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  // Custom cursor effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Floating particles avec setInterval au lieu de GSAP
  useEffect(() => {
    const particles = document.querySelectorAll(".particle");
    particles.forEach((particle, i) => {
      let x = 0;
      let y = 0;
      let direction = 1;

      const animate = () => {
        x += Math.random() * 0.5 * direction;
        y += Math.random() * 0.5 * direction;

        if (Math.abs(x) > 20 || Math.abs(y) > 20) {
          direction *= -1;
        }

        (particle as HTMLElement).style.transform = `translate(${x}px, ${y}px)`;
      };

      const interval = setInterval(animate, 50);
      return () => clearInterval(interval);
    });
  }, []);

  const validateForm = (): boolean => {
    const errors: FormErrors = {};

    if (!formData.firstName.trim()) errors.firstName = "First name is required";
    if (!formData.lastName.trim()) errors.lastName = "Last name is required";
    if (!formData.email.trim()) errors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      errors.email = "Please enter a valid email";
    if (!formData.phone.trim()) errors.phone = "Phone number is required";
    if (!formData.subject.trim()) errors.subject = "Subject is required";
    if (!formData.message.trim()) errors.message = "Message is required";
    if (formData.message.trim().length < 10)
      errors.message = "Message must be at least 10 characters";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (formErrors[name]) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    // Animation simple au lieu de GSAP
    if (formRef.current) {
      formRef.current.style.transform = "scale(0.95)";
      setTimeout(() => {
        if (formRef.current) {
          formRef.current.style.transform = "scale(1)";
        }
      }, 300);
    }

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setIsSubmitted(true);

    // Confetti animation
    launchConfetti();

    // Reset form after 5 seconds
    setTimeout(() => {
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        type: "general",
        preferredContact: "email",
      });
      setIsSubmitted(false);
    }, 5000);
  };

  const launchConfetti = () => {
    const colors = ["#FF6B6B", "#4ECDC4", "#FFD166", "#06D6A0", "#118AB2"];

    for (let i = 0; i < 150; i++) {
      const confetti = document.createElement("div");
      confetti.className = "confetti";
      confetti.style.cssText = `
        position: fixed;
        width: 10px;
        height: 10px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        top: -20px;
        left: ${Math.random() * 100}vw;
        border-radius: ${Math.random() > 0.5 ? "50%" : "0"};
        z-index: 1000;
        pointer-events: none;
      `;

      document.body.appendChild(confetti);

      const animation = confetti.animate(
        [
          { transform: `translateY(0) rotate(0deg)`, opacity: 1 },
          {
            transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 720}deg)`,
            opacity: 0,
          },
        ],
        {
          duration: Math.random() * 3000 + 2000,
          easing: "cubic-bezier(.1,.2,.3,1)",
        },
      );

      animation.onfinish = () => confetti.remove();
    }
  };

  const contactMethods = [
    {
      icon: Phone,
      title: "Phone Support VIP",
      description: "24/7 Concierge Service",
      details: "+1 (800) LUXE-PRO",
      actionText: "Call Now",
      color: "from-blue-500 to-cyan-500",
      action: () => (window.location.href = "tel:+18005893743"),
      badge: "Ultra Fast",
      features: ["Direct Line", "No Wait Time", "Priority Routing"],
    },
    {
      icon: Video,
      title: "Video Consultation",
      description: "Face-to-face Luxury Experience",
      details: "Book 1-on-1 Session",
      actionText: "Start Video Call",
      color: "from-purple-500 to-pink-500",
      action: () => setShowVideoModal(true),
      badge: "Premium",
      features: ["HD Video", "Screen Sharing", "Digital Showroom"],
    },
    {
      icon: MessageSquare,
      title: "Live Chat Elite",
      description: "Instant Response &lt; 60s",
      details: "Available 24/7",
      actionText: "Chat Now",
      color: "from-green-500 to-emerald-500",
      action: () => window.open("https://chat.luxedrive.com", "_blank"),
      badge: "Live Now",
      features: ["AI Assistant", "File Transfer", "Multilingual"],
    },
    {
      icon: Crown,
      title: "Dedicated Concierge",
      description: "Personal Account Manager",
      details: "+1 (800) PREMIUM-1",
      actionText: "VIP Access",
      color: "from-amber-500 to-yellow-500",
      action: () => (window.location.href = "tel:+18007734686"),
      badge: "Exclusive",
      features: ["24/7 Direct", "Event Planning", "Global Support"],
    },
  ];

  const faqs = [
    {
      question: "How quickly do VIP requests get processed?",
      answer:
        "VIP requests receive priority processing with guaranteed response within 15 minutes 24/7. Our dedicated concierge team ensures immediate attention to all premium inquiries.",
      icon: Zap,
    },
    {
      question: "What exclusive services come with VIP membership?",
      answer:
        "VIP members enjoy: Personal concierge, airport meet & greet, priority vehicle selection, exclusive event access, complimentary upgrades, and global 24/7 support in 12 languages.",
      icon: Crown,
    },
    {
      question: "Can I book last-minute luxury vehicles?",
      answer:
        "Yes! Our 'Last Minute Luxury' service guarantees availability within 2 hours for most metropolitan areas. Ultra-urgent requests (within 60 minutes) available for VIP members.",
      icon: Clock,
    },
    {
      question: "What security measures protect my data?",
      answer:
        "Military-grade AES-256 encryption, biometric authentication, anonymous payment options, and regular security audits ensure your privacy and data protection at the highest level.",
      icon: ShieldCheck,
    },
    {
      question: "Do you offer worldwide delivery services?",
      answer:
        "Yes! Our global network enables vehicle delivery to 50+ countries. White-glove delivery available in major cities with customs clearance and local registration assistance.",
      icon: Globe,
    },
    {
      question: "What makes LuxeDrive different from competitors?",
      answer:
        "Unlike competitors, we offer: AI-powered personalization, blockchain verification for authenticity, metaverse showroom experiences, and sustainability-focused luxury options.",
      icon: Sparkles,
    },
  ];

  const testimonials = [
    {
      name: "Alexander Sterling",
      role: "Tech CEO",
      text: "The video consultation changed everything. Seeing the Lamborghini in VR before delivery was incredible!",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
      rating: 5,
      video: "https://player.vimeo.com/video/822732720?h=8f5c9c5e1a",
    },
    {
      name: "Isabella Rossi",
      role: "Fashion Director",
      text: "24/7 VIP support saved my Milan Fashion Week. Car delivered to the runway in 45 minutes!",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
      rating: 5,
      video: "https://player.vimeo.com/video/822732721?h=8f5c9c5e1a",
    },
  ];

  return (
    <MainLayout>
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle absolute w-1 h-1 bg-primary/20 rounded-full transition-all duration-1000"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Custom Cursor Effect */}
      <div
        className="fixed w-8 h-8 pointer-events-none z-50 transition-transform duration-100 ease-out"
        style={{
          left: cursorPosition.x - 16,
          top: cursorPosition.y - 16,
          transform: `scale(${isLoading ? 1.5 : 1})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur-sm opacity-50" />
        <div className="absolute inset-2 bg-gradient-to-r from-primary to-secondary rounded-full" />
      </div>

      {/* Video Modal */}
      <VideoCallModal
        isOpen={showVideoModal}
        onClose={() => setShowVideoModal(false)}
      />

      {/* Hero Section with Video Background */}
      <div ref={heroRef} className="relative min-h-[80vh] overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          >
            <source
              src="https://player.vimeo.com/external/464331108.sd.mp4?s=99b7ce6dcb66a5c6756d8d14702b6bc4986e2bb7&profile_id=164"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        </div>

        {/* Animated Content */}
        <div className="container relative px-4 md:px-6 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            {/* Animated Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/20 to-secondary/20 backdrop-blur-sm border border-white/10 rounded-full px-6 py-3 mb-8"
            >
              <Sparkles className="w-4 h-4 text-secondary" />
              <span className="text-sm font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                ULTIMATE LUXURY SUPPORT
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-primary via-white to-secondary bg-clip-text text-transparent">
                Beyond
              </span>
              <br />
              <span className="text-white">Premium Support</span>
            </h1>

            <p className="text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
              Experience concierge-level service with cutting-edge technology.
              From AI-powered assistance to immersive video consultations, we
              redefine luxury support.
            </p>

            {/* Animated Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-8 mb-12"
            >
              {[
                { value: "24/7", label: "Support" },
                { value: "&lt; 60s", label: "Response Time" },
                { value: "99.9%", label: "Satisfaction" },
                { value: "50+", label: "Countries" },
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 + idx * 0.1 }}
                  className="text-center"
                >
                  <div
                    className="text-3xl font-bold text-white mb-1"
                    dangerouslySetInnerHTML={{ __html: stat.value }}
                  />
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Animated CTA Buttons */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={() => {
                  const formSection = document.querySelector("#contact-form");
                  formSection?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Start Premium Inquiry
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </button>

              <button
                onClick={() => setShowVideoModal(true)}
                className="group px-8 py-4 rounded-xl border-2 border-white/20 text-white font-bold hover:bg-white/10 backdrop-blur-sm transition-all duration-300 flex items-center gap-2"
              >
                <Video className="w-5 h-5" />
                <span>Video Tour</span>
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <Play className="w-4 h-4" />
                </div>
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-10 w-24 h-24 rounded-full bg-gradient-to-r from-primary/20 to-transparent blur-xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
          className="absolute bottom-1/4 left-10 w-32 h-32 rounded-full bg-gradient-to-r from-secondary/20 to-transparent blur-xl"
        />
      </div>

      {/* Contact Methods - Interactive Grid */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-gray-900" />

        <div className="container relative px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Elite <span className="text-primary">Connection</span> Channels
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Choose your preferred method of luxury communication
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, idx) => {
              const Icon = method.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group"
                >
                  <div
                    className={`relative h-full bg-gradient-to-br ${method.color} rounded-2xl overflow-hidden transform-gpu transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-primary/30`}
                  >
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.1)_1px,transparent_0)] bg-[length:40px_40px]" />
                    </div>

                    <div className="relative p-8 h-full flex flex-col">
                      {/* Badge */}
                      <div className="inline-flex items-center gap-2 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 mb-6 self-start">
                        <span className="text-xs font-semibold text-white">
                          {method.badge}
                        </span>
                      </div>

                      {/* Icon */}
                      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-10 h-10 text-white" />
                      </div>

                      {/* Content */}
                      <h3 className="text-xl font-bold text-white mb-2">
                        {method.title}
                      </h3>
                      <p
                        className="text-sm text-gray-300 mb-4"
                        dangerouslySetInnerHTML={{ __html: method.description }}
                      />
                      <p className="font-semibold text-white mb-6">
                        {method.details}
                      </p>

                      {/* Features */}
                      <div className="space-y-2 mb-8">
                        {method.features.map((feature, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-xs text-gray-300">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Action Button */}
                      <button
                        onClick={method.action}
                        className="mt-auto w-full py-3 px-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold hover:bg-white/20 transition-all duration-300 group-hover:border-primary/50 flex items-center justify-center gap-2"
                      >
                        <span>{method.actionText}</span>
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Contact Form - Interactive */}
      <section id="contact-form" ref={formRef} className="relative py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-black to-gray-900" />

        <div className="container relative px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form Section */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-white">
                      Premium Inquiry Form
                    </h2>
                    <p className="text-gray-400">
                      AI-powered response optimization
                    </p>
                  </div>
                </div>

                {!isSubmitted ? (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Name Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {[
                        {
                          label: "First Name",
                          name: "firstName",
                          placeholder: "James",
                          icon: Users,
                        },
                        {
                          label: "Last Name",
                          name: "lastName",
                          placeholder: "Bond",
                          icon: Users,
                        },
                      ].map((field) => {
                        const FieldIcon = field.icon;
                        return (
                          <div key={field.name} className="group">
                            <label className="block text-sm font-semibold text-white mb-2">
                              {field.label}
                            </label>
                            <div className="relative">
                              <FieldIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary" />
                              <input
                                type="text"
                                name={field.name}
                                value={
                                  formData[
                                    field.name as keyof ContactFormData
                                  ] as string
                                }
                                onChange={handleInputChange}
                                className={`w-full pl-12 pr-4 py-4 rounded-xl bg-white/5 backdrop-blur-sm border text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${
                                  formErrors[field.name]
                                    ? "border-red-500/50"
                                    : "border-white/10 group-hover:border-primary/30"
                                }`}
                                placeholder={field.placeholder}
                              />
                            </div>
                            {formErrors[field.name] && (
                              <motion.p
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-xs text-red-400 mt-2"
                              >
                                {formErrors[field.name]}
                              </motion.p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Contact Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {[
                        {
                          label: "Email Address",
                          name: "email",
                          type: "email",
                          placeholder: "james@bond.com",
                          icon: Mail,
                        },
                        {
                          label: "Phone Number",
                          name: "phone",
                          type: "tel",
                          placeholder: "+1 (555) 007-007",
                          icon: Phone,
                        },
                      ].map((field) => {
                        const FieldIcon = field.icon;
                        return (
                          <div key={field.name} className="group">
                            <label className="block text-sm font-semibold text-white mb-2">
                              {field.label}
                            </label>
                            <div className="relative">
                              <FieldIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary" />
                              <input
                                type={field.type}
                                name={field.name}
                                value={
                                  formData[
                                    field.name as keyof ContactFormData
                                  ] as string
                                }
                                onChange={handleInputChange}
                                className={`w-full pl-12 pr-4 py-4 rounded-xl bg-white/5 backdrop-blur-sm border text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${
                                  formErrors[field.name]
                                    ? "border-red-500/50"
                                    : "border-white/10 group-hover:border-primary/30"
                                }`}
                                placeholder={field.placeholder}
                              />
                            </div>
                            {formErrors[field.name] && (
                              <motion.p
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-xs text-red-400 mt-2"
                              >
                                {formErrors[field.name]}
                              </motion.p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Inquiry Type & Preferences */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-white mb-2">
                          Inquiry Type
                        </label>
                        <select
                          name="type"
                          value={formData.type}
                          onChange={handleInputChange}
                          className="w-full px-4 py-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all hover:border-primary/30"
                        >
                          <option value="general">General Inquiry</option>
                          <option value="vip">VIP Concierge Request</option>
                          <option value="booking">Exclusive Booking</option>
                          <option value="support">Premium Support</option>
                          <option value="complaint">Critical Feedback</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-white mb-2">
                          Preferred Contact
                        </label>
                        <select
                          name="preferredContact"
                          value={formData.preferredContact}
                          onChange={handleInputChange}
                          className="w-full px-4 py-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all hover:border-primary/30"
                        >
                          <option value="email">Email (Recommended)</option>
                          <option value="phone">Phone Call</option>
                          <option value="whatsapp">WhatsApp</option>
                          <option value="video">Video Call</option>
                        </select>
                      </div>
                    </div>

                    {/* Subject */}
                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-4 rounded-xl bg-white/5 backdrop-blur-sm border text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${
                          formErrors.subject
                            ? "border-red-500/50"
                            : "border-white/10 hover:border-primary/30"
                        }`}
                        placeholder="How can we exceed your expectations?"
                      />
                      {formErrors.subject && (
                        <p className="text-xs text-red-400 mt-2">
                          {formErrors.subject}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">
                        Your Message
                      </label>
                      <div className="relative">
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          rows={8}
                          className={`w-full px-4 py-4 rounded-xl bg-white/5 backdrop-blur-sm border text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none transition-all ${
                            formErrors.message
                              ? "border-red-500/50"
                              : "border-white/10 hover:border-primary/30"
                          }`}
                          placeholder="Describe your luxury requirements in detail..."
                        />
                        <div className="absolute bottom-4 right-4 text-xs text-gray-400">
                          {formData.message.length}/5000
                        </div>
                      </div>
                      {formErrors.message && (
                        <p className="text-xs text-red-400 mt-2">
                          {formErrors.message}
                        </p>
                      )}
                    </div>

                    {/* File Upload */}
                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">
                        Attachments (Optional)
                      </label>
                      <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:border-primary/30 transition-colors cursor-pointer">
                        <div className="flex flex-col items-center">
                          <Upload className="w-12 h-12 text-gray-400 mb-4" />
                          <p className="text-white mb-1">
                            Drop files here or click to upload
                          </p>
                          <p className="text-sm text-gray-400">
                            Up to 10 files, 50MB each
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      disabled={isLoading}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="group relative w-full py-5 px-6 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-3">
                        {isLoading ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Processing with AI...
                          </>
                        ) : (
                          <>
                            <Send className="w-5 h-5" />
                            Submit Premium Request
                            <Sparkles className="w-5 h-5" />
                          </>
                        )}
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    </motion.button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 p-12 text-center"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-green-500/5 to-transparent rounded-full -translate-y-16 translate-x-16" />

                    <CheckCircle className="w-20 h-20 text-green-400 mx-auto mb-6" />
                    <h3 className="text-3xl font-bold text-white mb-3">
                      Request Elevated!
                    </h3>
                    <p className="text-lg text-gray-300 mb-6">
                      Your luxury inquiry has been prioritized. Our VIP
                      concierge will contact you within 15 minutes.
                    </p>

                    <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                      <div className="text-center p-3 rounded-lg bg-white/5">
                        <div className="text-2xl font-bold text-white">15</div>
                        <div className="text-xs text-gray-400">Minutes</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-white/5">
                        <div className="text-2xl font-bold text-white">VIP</div>
                        <div className="text-xs text-gray-400">Priority</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-white/5">
                        <div className="text-2xl font-bold text-white">
                          24/7
                        </div>
                        <div className="text-xs text-gray-400">Support</div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            </div>

            {/* Sidebar - Interactive Info */}
            <div className="space-y-8">
              {/* Emergency Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/20 p-6"
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-red-500/10 to-transparent rounded-full -translate-y-8 translate-x-8" />

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-2">
                      24/7 Emergency Assistance
                    </h3>
                    <p className="text-sm text-gray-300 mb-4">
                      Immediate support for critical situations anywhere in the
                      world
                    </p>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-red-400" />
                      <span className="text-lg font-bold text-white">
                        +1 (800) EMERGENCY
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Location Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="card-luxury p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-3">
                      Global Headquarters
                    </h3>
                    <div className="space-y-2">
                      <p className="text-sm text-gray-300">
                        One World Trade Center
                        <br />
                        Suite 8501
                        <br />
                        New York, NY 10007
                      </p>
                      <div className="pt-3 border-t border-white/10">
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                          <span>Accessible 24/7 with biometric entry</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Hours Card with Live Status */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="card-luxury p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-3">
                      Operational Status
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-300">
                          VIP Concierge
                        </span>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                          <span className="text-sm font-semibold text-green-400">
                            Online
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-300">
                          Global Support
                        </span>
                        <span className="text-sm font-semibold text-secondary">
                          24/7
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-300">
                          Response Time
                        </span>
                        <span className="text-sm font-semibold text-primary">
                          &lt; 60s
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Live Support Widget */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 p-6"
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-primary/10 to-transparent rounded-full -translate-y-8 translate-x-8" />

                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center mx-auto mb-4">
                    <Headphones className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-white mb-2">
                    Live Agent Available
                  </h3>
                  <p className="text-sm text-gray-300 mb-4">
                    Connect instantly with a luxury specialist
                  </p>
                  <button
                    onClick={() =>
                      window.open("https://chat.luxedrive.com", "_blank")
                    }
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-5 h-5" />
                    Start Live Chat
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive FAQ with Video Testimonials */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black to-gray-900" />

        <div className="container relative px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Elite <span className="text-primary">Knowledge</span> Base
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Answers to our most exclusive inquiries
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* FAQ Section */}
            <div>
              <div className="space-y-4">
                {faqs.map((faq, idx) => {
                  const Icon = faq.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className="group"
                    >
                      <button
                        onClick={() =>
                          setActiveFAQ(activeFAQ === idx ? null : idx)
                        }
                        className="w-full p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 text-left hover:border-primary/30 transition-all duration-300 group-hover:shadow-xl group-hover:shadow-primary/10"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 flex items-center justify-center flex-shrink-0">
                              <Icon className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <h3 className="font-bold text-white mb-2 text-lg">
                                {faq.question}
                              </h3>
                              <AnimatePresence>
                                {activeFAQ === idx && (
                                  <motion.p
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="text-gray-300 overflow-hidden"
                                  >
                                    {faq.answer}
                                  </motion.p>
                                )}
                              </AnimatePresence>
                            </div>
                          </div>
                          <ChevronRight
                            className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
                              activeFAQ === idx ? "rotate-90" : ""
                            }`}
                          />
                        </div>
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Video Testimonials */}
            <div>
              <div className="sticky top-24">
                <h3 className="text-2xl font-bold text-white mb-8">
                  Client <span className="text-secondary">Experiences</span>
                </h3>

                <div className="space-y-8">
                  {testimonials.map((testimonial, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.2 }}
                      className="group"
                    >
                      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10">
                        {/* Video Thumbnail */}
                        <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
                          <div className="absolute inset-0 flex items-center justify-center">
                            <button className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center hover:scale-110 transition-transform">
                              <Play className="w-6 h-6 text-white" />
                            </button>
                          </div>
                        </div>

                        <div className="p-6">
                          <div className="flex items-center gap-4 mb-4">
                            <img
                              src={testimonial.image}
                              alt={testimonial.name}
                              className="w-12 h-12 rounded-full object-cover"
                            />
                            <div>
                              <h4 className="font-bold text-white">
                                {testimonial.name}
                              </h4>
                              <p className="text-sm text-gray-400">
                                {testimonial.role}
                              </p>
                            </div>
                            <div className="ml-auto flex items-center gap-1">
                              {[...Array(testimonial.rating)].map((_, i) => (
                                <Star
                                  key={i}
                                  className="w-4 h-4 fill-yellow-400 text-yellow-400"
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-gray-300 italic">
                            "{testimonial.text}"
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ultimate CTA with 3D Animation */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80')] bg-cover bg-center opacity-10" />

          {/* Animated Rings */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, delay: i }}
              className="absolute inset-0 border border-primary/20 rounded-full"
              style={{ margin: `${(i + 1) * 5}rem` }}
            />
          ))}
        </div>

        <div className="container relative px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/20 to-secondary/20 backdrop-blur-sm border border-white/10 rounded-full px-6 py-3 mb-8">
              <Crown className="w-5 h-5 text-secondary" />
              <span className="text-sm font-semibold text-white">
                ULTIMATE LUXURY EXPERIENCE AWAITS
              </span>
            </div>

            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white leading-tight">
              Ready for the{" "}
              <span className="bg-gradient-to-r from-primary via-white to-secondary bg-clip-text text-transparent">
                Ultimate Drive
              </span>
              ?
            </h2>

            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Experience automotive perfection with our exclusive collection of
              hypercars, supercars, and luxury vehicles. Your journey to
              extraordinary begins here.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                to={ROUTES.CARS}
                className="group relative px-10 py-5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-3">
                  <Car className="w-6 h-6" />
                  Explore Ultimate Collection
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </Link>

              <button
                onClick={() => setShowVideoModal(true)}
                className="group px-10 py-5 rounded-xl border-2 border-white/20 text-white font-bold hover:bg-white/10 backdrop-blur-sm transition-all duration-300 flex items-center gap-3"
              >
                <Video className="w-6 h-6" />
                <span>Virtual Showroom Tour</span>
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <ExternalLink className="w-5 h-5" />
                </div>
              </button>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
                {[
                  { icon: ShieldCheck, text: "Verified Luxury" },
                  { icon: Globe, text: "Global Delivery" },
                  { icon: CreditCard, text: "Secure Payment" },
                  { icon: Headphones, text: "24/7 Concierge" },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + idx * 0.1 }}
                      className="flex items-center gap-2 text-sm text-gray-400"
                    >
                      <Icon className="w-4 h-4 text-primary" />
                      <span>{item.text}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </MainLayout>
  );
}
