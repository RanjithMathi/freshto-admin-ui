import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiClient } from './apiClient';
import { API_ENDPOINTS } from '../config/api.config';
import {
  AdminLoginRequest,
  AdminLoginResponse,
  ApiResponse
} from '../types/api.types';

class AuthService {
  private readonly TOKEN_KEY = 'admin_token';
  private readonly ADMIN_DATA_KEY = 'admin_data';

  async login(credentials: AdminLoginRequest): Promise<AdminLoginResponse> {
    try {
      const response = await apiClient.post<AdminLoginResponse>(
        API_ENDPOINTS.ADMIN_LOGIN,
        credentials
      );

      if (response.success && response.token) {
        await AsyncStorage.setItem(this.TOKEN_KEY, response.token);
        await AsyncStorage.setItem(this.ADMIN_DATA_KEY, JSON.stringify(response.admin));
      }

      return response;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Login failed');
    }
  }

  async logout(): Promise<void> {
    try {
      await AsyncStorage.removeItem(this.TOKEN_KEY);
      await AsyncStorage.removeItem(this.ADMIN_DATA_KEY);
    } catch (error) {
      console.error('Error during logout:', error);
    }
  }

  async getToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(this.TOKEN_KEY);
    } catch (error) {
      console.error('Error getting token:', error);
      return null;
    }
  }

  async getAdminData(): Promise<any | null> {
    try {
      const data = await AsyncStorage.getItem(this.ADMIN_DATA_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting admin data:', error);
      return null;
    }
  }

  async isAuthenticated(): Promise<boolean> {
    try {
      const token = await this.getToken();
      const adminData = await this.getAdminData();
      return !!(token && adminData);
    } catch (error) {
      return false;
    }
  }

  async refreshToken(): Promise<boolean> {
    // For now, just check if we have a valid token
    // In a real app, you might want to implement token refresh logic
    return await this.isAuthenticated();
  }
}

export const authService = new AuthService();