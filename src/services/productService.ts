import { apiClient } from './apiClient';
import { API_ENDPOINTS } from '../config/api.config';
import {
  Product,
  CreateProductRequest,
  UpdateProductRequest,
  ProductListResponse
} from '../types/api.types';

class ProductService {
  async getAllProducts(page: number = 0, size: number = 10): Promise<ProductListResponse> {
    const response = await apiClient.get<ProductListResponse>(
      `${API_ENDPOINTS.PRODUCTS}?page=${page}&size=${size}`
    );
    return response;
  }

  async getProductById(id: string): Promise<Product> {
    const response = await apiClient.get<Product>(API_ENDPOINTS.PRODUCT_BY_ID(id));
    return response;
  }

  async createProduct(productData: CreateProductRequest, image: any): Promise<Product> {
    const formData = new FormData();

    // Add product data
    Object.keys(productData).forEach(key => {
      if (key !== 'image' && productData[key as keyof CreateProductRequest] !== undefined) {
        formData.append(key, productData[key as keyof CreateProductRequest]?.toString() || '');
      }
    });

    // Add image with proper format for multipart upload
    if (image) {
      const imageData = {
        uri: image.uri,
        type: image.type || 'image/jpeg',
        name: image.fileName || `product_${Date.now()}.jpg`,
      };
      formData.append('image', imageData as any);
    }

    const response = await apiClient.uploadFile(API_ENDPOINTS.PRODUCTS, formData);
    return response;
  }

  async updateProduct(id: string, productData: UpdateProductRequest, image?: any): Promise<Product> {
    const formData = new FormData();

    // Add product data
    Object.keys(productData).forEach(key => {
      if (key !== 'image' && productData[key as keyof UpdateProductRequest] !== undefined) {
        formData.append(key, productData[key as keyof UpdateProductRequest]?.toString() || '');
      }
    });

    // Add image if provided
    if (image) {
      formData.append('image', image);
    }

    const response = await apiClient.uploadFile(API_ENDPOINTS.PRODUCT_BY_ID(id), formData, {
      method: 'PUT'
    });
    return response;
  }

  async deleteProduct(id: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.PRODUCT_BY_ID(id));
  }

  async updateStock(id: string, quantity: number): Promise<Product> {
    const response = await apiClient.patch<Product>(
      API_ENDPOINTS.PRODUCT_STOCK(id),
      { quantity }
    );
    return response;
  }
}

export const productService = new ProductService();