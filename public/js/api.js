// api.js - Gestion des appels API pour remplacer localStorage

const API_BASE_URL = 'http://localhost:3000/api'; // Changez en production

// Fonction utilitaire pour les requêtes API
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Erreur API');
    }

    return data;
  } catch (error) {
    console.error('Erreur API:', error);
    throw error;
  }
}

// Authentification
export async function login(username, password) {
  return await apiRequest('/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}

export async function register(userData) {
  return await apiRequest('/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  });
}

// Gestion des profils
export async function getProfiles() {
  return await apiRequest('/profiles');
}

export async function getProfile(username) {
  return await apiRequest(`/profile/${username}`);
}

export async function updateProfile(username, updates) {
  return await apiRequest(`/profile/${username}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export async function changePassword(username, oldPassword, newPassword) {
  return await apiRequest(`/profile/${username}/password`, {
    method: 'PUT',
    body: JSON.stringify({ oldPassword, newPassword }),
  });
}

// Fonctions de compatibilité pour remplacer localStorage
// (À adapter selon l'utilisation actuelle dans le code)

export const STORAGE_KEYS = {
  profiles: 'ulm_profiles',
  adminPermissionOwner: 'ulm_admin_permission_owner',
  currentUser: 'ulm_current_user',
};

// Simuler localStorage avec l'API
export class ApiStorage {
  static async getProfiles() {
    try {
      const data = await getProfiles();
      return data.reduce((acc, user) => {
        acc[user.username] = user;
        return acc;
      }, {});
    } catch (error) {
      console.error('Erreur lors de la récupération des profils:', error);
      return {};
    }
  }

  static async getProfile(username) {
    try {
      return await getProfile(username);
    } catch (error) {
      return null;
    }
  }

  static async updateProfile(username, updates) {
    try {
      await updateProfile(username, updates);
      return true;
    } catch (error) {
      return false;
    }
  }

  static async loginUser(username, password) {
    try {
      const result = await login(username, password);
      if (result.success) {
        // Stocker l'utilisateur connecté (peut-être dans sessionStorage ou un état global)
        sessionStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(result.user));
        return result.user;
      }
    } catch (error) {
      throw error;
    }
  }

  static logoutUser() {
    sessionStorage.removeItem(STORAGE_KEYS.currentUser);
  }

  static getCurrentUser() {
    const user = sessionStorage.getItem(STORAGE_KEYS.currentUser);
    return user ? JSON.parse(user) : null;
  }
}