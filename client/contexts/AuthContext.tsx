// client/contexts/AuthContext.tsx
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { authService } from "@/services/authService";
import { toast } from "sonner";

interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  name?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  tier?: string;
  loyaltyPoints?: number;
  totalBookings?: number;
  membershipSince?: string;
  avatar?: string;
  [key: string]: any;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: any) => Promise<void>;
  changePassword: (oldPassword: string, newPassword: string) => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Charger l'utilisateur au démarrage
  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      setLoading(true);
      // Vérifier si un token existe dans le localStorage
      const token = localStorage.getItem("access_token");
      if (token) {
        // Récupérer les données utilisateur
        const userData = await authService.getCurrentUser();
        setUser(userData);
      }
    } catch (error) {
      console.error("Erreur lors du chargement de l'utilisateur:", error);
      // Nettoyer les tokens invalides
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      const response = await authService.login({ email, password });

      // Stocker les tokens
      localStorage.setItem("access_token", response.access_token);
      if (response.refresh_token) {
        localStorage.setItem("refresh_token", response.refresh_token);
      }

      // Stocker les données utilisateur
      localStorage.setItem("user_data", JSON.stringify(response.user));

      // Mettre à jour l'état
      setUser(response.user);

      toast.success("Connexion réussie !");
    } catch (error: any) {
      toast.error(error.message || "Erreur de connexion");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (data: any) => {
    try {
      setLoading(true);
      const response = await authService.register(data);

      // Stocker les tokens
      localStorage.setItem("access_token", response.access_token);
      if (response.refresh_token) {
        localStorage.setItem("refresh_token", response.refresh_token);
      }

      // Stocker les données utilisateur
      localStorage.setItem("user_data", JSON.stringify(response.user));

      // Mettre à jour l'état
      setUser(response.user);

      toast.success("Inscription réussie !");
    } catch (error: any) {
      toast.error(error.message || "Erreur d'inscription");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setLoading(true);
      await authService.logout();
    } catch (error) {
      console.error("Erreur lors de la déconnexion:", error);
    } finally {
      // Nettoyer le localStorage
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user_data");

      // Réinitialiser l'état
      setUser(null);
      setLoading(false);

      toast.success("Déconnexion réussie");
    }
  };

  const updateProfile = async (data: any) => {
    try {
      setLoading(true);
      const updatedUser = await authService.updateProfile(data);

      // Mettre à jour le localStorage
      const currentUserData = localStorage.getItem("user_data");
      if (currentUserData) {
        const userData = JSON.parse(currentUserData);
        localStorage.setItem(
          "user_data",
          JSON.stringify({ ...userData, ...updatedUser }),
        );
      }

      // Mettre à jour l'état
      setUser((prev) => (prev ? { ...prev, ...updatedUser } : null));

      toast.success("Profil mis à jour avec succès");
    } catch (error: any) {
      toast.error(error.message || "Erreur lors de la mise à jour du profil");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const changePassword = async (oldPassword: string, newPassword: string) => {
    try {
      setLoading(true);
      await authService.changePassword({ oldPassword, newPassword });
      toast.success("Mot de passe changé avec succès");
    } catch (error: any) {
      toast.error(error.message || "Erreur lors du changement de mot de passe");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const refreshUser = async () => {
    try {
      const userData = await authService.getCurrentUser();

      // Mettre à jour le localStorage
      localStorage.setItem("user_data", JSON.stringify(userData));

      // Mettre à jour l'état
      setUser(userData);
    } catch (error) {
      console.error("Erreur lors du rafraîchissement de l'utilisateur:", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateProfile,
        changePassword,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
