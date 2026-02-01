// client/services/userService.ts
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8080/api";

// Données de démonstration
const mockFavorites = [
  {
    id: "car_001",
    name: "911 Turbo S",
    brand: "Porsche",
    model: "992 Turbo S",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop",
    pricePerDay: 1200,
    category: "sport",
    rating: 4.9,
    available: true,
    features: ["PDK", "Sport Chrono", "Carbon Ceramic", "Bose Audio"],
    horsepower: 640,
    fuelType: "gasoline" as const,
    location: "Paris - Champs-Élysées",
    nextAvailable: "Aujourd'hui",
    addedAt: new Date().toISOString(),
  },
  {
    id: "car_002",
    name: "Model S Plaid",
    brand: "Tesla",
    model: "Model S",
    image:
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=600&fit=crop",
    pricePerDay: 800,
    category: "electric",
    rating: 4.8,
    available: true,
    features: ["Autopilot", "Ludicrous Mode", "Glass Roof", "Premium Audio"],
    horsepower: 1020,
    fuelType: "electric" as const,
    location: "Paris - La Défense",
    nextAvailable: "Demain",
    addedAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

const mockNotifications = [
  {
    id: "1",
    title: "Bienvenue sur LuxeDrive",
    message: "Votre compte a été créé avec succès",
    type: "success" as const,
    read: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Réservation confirmée",
    message: "Votre réservation #BK-2024-0015 a été confirmée",
    type: "success" as const,
    read: true,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    actionUrl: "/dashboard/bookings",
    actionText: "Voir la réservation",
  },
];

const mockDocuments = [
  {
    id: "doc_001",
    type: "license" as const,
    name: "permis_conduire.jpg",
    url: "https://example.com/documents/permis.jpg",
    status: "approved" as const,
    uploadedAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "doc_002",
    type: "identity" as const,
    name: "carte_identite.pdf",
    url: "https://example.com/documents/id.pdf",
    status: "pending" as const,
    uploadedAt: "2024-01-20T14:45:00Z",
  },
];

// Fonction utilitaire pour simuler des délais réseau
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Fonction utilitaire pour détecter si le backend est disponible
const isBackendAvailable = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.ok;
  } catch (error) {
    console.warn("Backend not available, using mock data:", error);
    return false;
  }
};

class UserService {
  private useMockData = true; // Par défaut, utiliser les données mockées

  constructor() {
    // Vérifier la disponibilité du backend au démarrage
    this.checkBackendAvailability();
  }

  private async checkBackendAvailability() {
    try {
      this.useMockData = !(await isBackendAvailable());
      console.log(`Using ${this.useMockData ? "mock" : "real"} data`);
    } catch (error) {
      this.useMockData = true;
    }
  }

  // Récupérer les favoris de l'utilisateur
  async getFavorites() {
    await delay(300);

    if (this.useMockData) {
      return mockFavorites;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/users/me/favorites`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.warn("Error fetching favorites, using mock data:", error);
      return mockFavorites;
    }
  }

  // Ajouter un véhicule aux favoris
  async addFavorite(carId: string) {
    await delay(300);

    if (this.useMockData) {
      console.log(`[MOCK] Added car ${carId} to favorites`);
      // Ajouter aux mockFavorites
      const newFavorite = {
        id: carId,
        name: `Car ${carId}`,
        brand: "Brand",
        model: "Model",
        image:
          "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&h=300&fit=crop",
        pricePerDay: 500,
        category: "luxury",
        rating: 4.5,
        available: true,
        features: ["Feature 1", "Feature 2"],
        horsepower: 300,
        fuelType: "gasoline" as const,
        location: "Paris",
        nextAvailable: "Aujourd'hui",
        addedAt: new Date().toISOString(),
      };
      mockFavorites.push(newFavorite);
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/users/me/favorites/${carId}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            "Content-Type": "application/json",
          },
        },
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error("Error adding favorite:", error);
      throw error;
    }
  }

  // Retirer un véhicule des favoris
  async removeFavorite(carId: string) {
    await delay(300);

    if (this.useMockData) {
      console.log(`[MOCK] Removed car ${carId} from favorites`);
      const index = mockFavorites.findIndex((f) => f.id === carId);
      if (index > -1) {
        mockFavorites.splice(index, 1);
      }
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/users/me/favorites/${carId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            "Content-Type": "application/json",
          },
        },
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error("Error removing favorite:", error);
      throw error;
    }
  }

  // Récupérer les notifications
  async getNotifications() {
    await delay(200);

    if (this.useMockData) {
      return mockNotifications;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/users/me/notifications`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.warn("Error fetching notifications, using mock data:", error);
      return mockNotifications;
    }
  }

  // Marquer une notification comme lue
  async markNotificationAsRead(notificationId: string) {
    await delay(200);

    if (this.useMockData) {
      const notification = mockNotifications.find(
        (n) => n.id === notificationId,
      );
      if (notification) {
        notification.read = true;
      }
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/users/me/notifications/${notificationId}/read`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            "Content-Type": "application/json",
          },
        },
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error("Error marking notification as read:", error);
      throw error;
    }
  }

  // Marquer toutes les notifications comme lues
  async markAllNotificationsAsRead() {
    await delay(200);

    if (this.useMockData) {
      mockNotifications.forEach((n) => (n.read = true));
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/users/me/notifications/read-all`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            "Content-Type": "application/json",
          },
        },
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error("Error marking all notifications as read:", error);
      throw error;
    }
  }

  // Récupérer les documents
  async getDocuments() {
    await delay(300);

    if (this.useMockData) {
      return mockDocuments;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/users/me/documents`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.warn("Error fetching documents, using mock data:", error);
      return mockDocuments;
    }
  }

  // Télécharger un document
  async uploadDocument(formData: FormData) {
    await delay(1000);

    if (this.useMockData) {
      console.log("[MOCK] Uploading document");
      const newDocument = {
        id: `doc_${Date.now()}`,
        type: (formData.get("type") as string) || "other",
        name: (formData.get("file") as File)?.name || "document.jpg",
        url: "",
        status: "pending" as const,
        uploadedAt: new Date().toISOString(),
      };
      mockDocuments.push(newDocument);
      return newDocument;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/users/me/documents`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Error uploading document:", error);
      throw error;
    }
  }

  // Mettre à jour les préférences
  async updatePreferences(preferences: any) {
    await delay(300);

    if (this.useMockData) {
      console.log("[MOCK] Preferences updated:", preferences);
      localStorage.setItem("user_preferences", JSON.stringify(preferences));
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/users/me/preferences`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(preferences),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error("Error updating preferences:", error);
      throw error;
    }
  }

  // Exporter les données utilisateur
  async exportData() {
    await delay(500);

    if (this.useMockData) {
      const data = {
        user: JSON.parse(localStorage.getItem("user_data") || "{}"),
        bookings: [],
        favorites: mockFavorites,
        notifications: mockNotifications,
        documents: mockDocuments,
        exportDate: new Date().toISOString(),
      };

      return new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });
    }

    try {
      const response = await fetch(`${API_BASE_URL}/users/me/export-data`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.blob();
    } catch (error) {
      console.error("Error exporting data:", error);
      throw error;
    }
  }

  // Supprimer le compte utilisateur
  async deleteAccount() {
    await delay(500);

    if (this.useMockData) {
      console.log("[MOCK] Account deletion requested");
      // Nettoyer le localStorage
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user_data");
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/users/me`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error("Error deleting account:", error);
      throw error;
    }
  }

  // Autres méthodes simplifiées
  async updateAvatar(file: File) {
    await delay(1000);

    if (this.useMockData) {
      const reader = new FileReader();
      return new Promise<{ avatarUrl: string }>((resolve) => {
        reader.onloadend = () => {
          resolve({
            avatarUrl: reader.result as string,
          });
        };
        reader.readAsDataURL(file);
      });
    }

    try {
      const formData = new FormData();
      formData.append("avatar", file);

      const response = await fetch(`${API_BASE_URL}/users/me/avatar`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Error updating avatar:", error);
      throw error;
    }
  }

  async getStats() {
    await delay(300);

    if (this.useMockData) {
      return {
        totalBookings: 5,
        totalSpent: 12500,
        favoriteCar: mockFavorites[0],
        averageRating: 4.8,
        lastBooking: {
          id: "BK-2024-0015",
          date: "2024-01-15",
          car: mockFavorites[0].name,
        },
      };
    }

    try {
      const response = await fetch(`${API_BASE_URL}/users/me/stats`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Error fetching stats:", error);
      throw error;
    }
  }

  async getPaymentMethods() {
    await delay(300);

    if (this.useMockData) {
      return [
        {
          id: "pm_1",
          type: "card" as const,
          last4: "4242",
          expiry: "12/25",
          primary: true,
          brand: "Visa",
        },
      ];
    }

    try {
      const response = await fetch(`${API_BASE_URL}/users/me/payment-methods`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Error fetching payment methods:", error);
      throw error;
    }
  }

  async getVerificationStatus() {
    await delay(200);

    if (this.useMockData) {
      return {
        verified: false,
        documents: mockDocuments,
        status: "pending",
        requiredDocuments: ["license", "identity"],
      };
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/users/me/verification-status`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            "Content-Type": "application/json",
          },
        },
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Error fetching verification status:", error);
      throw error;
    }
  }
}

export const userService = new UserService();
