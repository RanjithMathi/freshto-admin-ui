import { apiClient } from './apiClient';
import { API_ENDPOINTS } from '../config/api.config';
import {
  Category,
  CreateCategoryRequest,
  UpdateCategoryRequest
} from '../types/api.types';

class CategoryService {
  async getAllCategories(): Promise<Category[]> {
    const response = await apiClient.get<Category[]>(API_ENDPOINTS.CATEGORIES);
    return response;
  }

  async getActiveCategories(): Promise<Category[]> {
    const response = await apiClient.get<Category[]>(API_ENDPOINTS.ACTIVE_CATEGORIES);
    return response;
  }

  async getCategoryById(id: string): Promise<Category> {
    const response = await apiClient.get<Category>(API_ENDPOINTS.CATEGORY_BY_ID(id));
    return response;
  }

  async createCategory(categoryData: CreateCategoryRequest): Promise<Category> {
    const formData = new FormData();

    // Add category data
    Object.keys(categoryData).forEach(key => {
      if (key !== 'image' && categoryData[key as keyof CreateCategoryRequest] !== undefined) {
        formData.append(key, categoryData[key as keyof CreateCategoryRequest]?.toString() || '');
      }
    });

    // Add image with proper format for multipart upload
    if (categoryData.image) {
      const imageData = {
        uri: categoryData.image.uri,
        type: categoryData.image.type || 'image/jpeg',
        name: categoryData.image.fileName || `category_${Date.now()}.jpg`,
      };
      formData.append('image', imageData as any);
    }

    const response = await apiClient.uploadFile(API_ENDPOINTS.CATEGORIES, formData);
    return response;
  }

  async updateCategory(id: string, categoryData: UpdateCategoryRequest): Promise<Category> {
    const response = await apiClient.put<Category>(
      API_ENDPOINTS.CATEGORY_BY_ID(id),
      categoryData
    );
    return response;
  }

  async deleteCategory(id: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.CATEGORY_BY_ID(id));
  }
}

export const categoryService = new CategoryService();