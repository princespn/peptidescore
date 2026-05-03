// Simple backend sync utility for OAuth data
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

class BackendSync {
  constructor() {
    this.token = null;
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('backend_token');
    }
  }

  setToken(token) {
    this.token = token;
    if (typeof window !== 'undefined') {
      localStorage.setItem('backend_token', token);
    }
  }

  removeToken() {
    this.token = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('backend_token');
    }
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
      },
      ...options,
    };

    if (config.body && typeof config.body === 'object') {
      config.body = JSON.stringify(config.body);
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'API request failed');
      }

      return data;
    } catch (error) {
      console.error('API request error:', error);
      throw error;
    }
  }

  // Sync OAuth user data with backend
  async syncOAuthUser(sessionUser) {
    try {
      const response = await this.request('/auth/oauth', {
        method: 'POST',
        body: {
          email: sessionUser.email,
          image: sessionUser.image,
          provider: sessionUser.provider || 'google', // Default to google if not specified
          socialId: sessionUser.id || sessionUser.sub,
        },
      });

      if (response.success && response.token) {
        this.setToken(response.token);
        return response.user;
      }

      return null;
    } catch (error) {
      console.error('OAuth sync error:', error);
      return null;
    }
  }

  // Get current user profile
  async getProfile() {
    try {
      const response = await this.request('/auth/me');
      return response.success ? response.user : null;
    } catch (error) {
      console.error('Profile fetch error:', error);
      return null;
    }
  }

  // Register new user with email/password
  async register(userData) {
    try {
      const response = await this.request('/auth/register', {
        method: 'POST',
        body: userData,
      });

      return response;
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  }

  // Login user with email/password
  async login(credentials) {
    try {
      const response = await this.request('/auth/login', {
        method: 'POST',
        body: credentials,
      });

      if (response.success && response.token) {
        this.setToken(response.token);
      }

      return response;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  // Check if user is authenticated
  isAuthenticated() {
    return !!this.token;
  }

  // Get stored token
  getToken() {
    return this.token;
  }

  // Logout from backend
  async logout() {
    try {
      // Call logout endpoint (no authentication required)
      await this.request('/auth/logout', { method: 'POST' });
    } catch (error) {
      console.error('Logout error:', error.message);
      // Don't throw error for logout - just log it
      // The important thing is clearing the local token
    } finally {
      this.removeToken();
    }
  }
}

export default new BackendSync();
