// client/services/api.ts - Version avec fetch API
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8080/api";

// Fonction utilitaire pour gérer les requêtes avec fetch
async function apiFetch<T = any>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  // Ajouter le token d'authentification
  const token = localStorage.getItem("access_token");
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
    credentials: "include", // Pour les cookies
  });

  // Gérer les réponses non-OK
  if (!response.ok) {
    // Gérer le refresh token si 401
    if (response.status === 401) {
      const refreshToken = localStorage.getItem("refresh_token");
      if (refreshToken) {
        try {
          const refreshResponse = await fetch(`${API_BASE_URL}/auth/refresh`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ refresh_token: refreshToken }),
          });

          if (refreshResponse.ok) {
            const data = await refreshResponse.json();
            localStorage.setItem("access_token", data.access_token);
            if (data.refresh_token) {
              localStorage.setItem("refresh_token", data.refresh_token);
            }

            // Retenter la requête originale
            return apiFetch(endpoint, options);
          }
        } catch (refreshError) {
          localStorage.removeItem("access_token");
          localStorage.removeItem("refresh_token");
          window.location.href = "/login";
          throw refreshError;
        }
      }
    }

    // Gérer les autres erreurs
    let errorMessage = "Une erreur est survenue";
    try {
      const errorData = await response.json();
      errorMessage = errorData.message || errorMessage;
    } catch {
      // Si la réponse n'est pas du JSON
    }

    throw new Error(errorMessage);
  }

  // Gérer les réponses sans contenu (204 No Content)
  if (response.status === 204) {
    return {} as T;
  }

  // Parser la réponse JSON
  try {
    return await response.json();
  } catch {
    throw new Error("Réponse invalide du serveur");
  }
}

// API simplifiée inspirée d'axios
export const api = {
  get: <T = any>(endpoint: string, params?: Record<string, any>) => {
    const queryString = params
      ? `?${new URLSearchParams(params).toString()}`
      : "";
    return apiFetch<T>(`${endpoint}${queryString}`);
  },

  post: <T = any>(endpoint: string, data?: any) => {
    return apiFetch<T>(endpoint, {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  put: <T = any>(endpoint: string, data?: any) => {
    return apiFetch<T>(endpoint, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  patch: <T = any>(endpoint: string, data?: any) => {
    return apiFetch<T>(endpoint, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },

  delete: <T = any>(endpoint: string) => {
    return apiFetch<T>(endpoint, {
      method: "DELETE",
    });
  },

  // Méthode pour les uploads de fichiers
  upload: <T = any>(endpoint: string, formData: FormData) => {
    return fetch(`${API_BASE_URL}${endpoint}`, {
      method: "POST",
      body: formData,
      headers: {
        Authorization: `Bearer ${localStorage.getItem("access_token")}`,
      },
    }).then(async (response) => {
      if (!response.ok) throw new Error("Upload failed");
      return response.json();
    });
  },
};

// Types pour les réponses API
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Fonctions utilitaires avec gestion d'erreur améliorée
export const apiRequest = {
  async get<T>(endpoint: string, params?: any): Promise<ApiResponse<T>> {
    try {
      const data = await api.get<T>(endpoint, params);
      return {
        success: true,
        data,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || "Erreur réseau",
      };
    }
  },

  async post<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    try {
      const response = await api.post<T>(endpoint, data);
      return {
        success: true,
        data: response,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || "Erreur réseau",
      };
    }
  },

  async put<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    try {
      const response = await api.put<T>(endpoint, data);
      return {
        success: true,
        data: response,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || "Erreur réseau",
      };
    }
  },

  async patch<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    try {
      const response = await api.patch<T>(endpoint, data);
      return {
        success: true,
        data: response,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || "Erreur réseau",
      };
    }
  },

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    try {
      const response = await api.delete<T>(endpoint);
      return {
        success: true,
        data: response,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || "Erreur réseau",
      };
    }
  },
};
