import { apiClient } from './apiClient';
import { API_ENDPOINTS } from '../config/api.config';
import {
  SalesReportResponse,
  RevenueReportResponse,
  CustomerAnalyticsResponse,
  ProductPerformanceResponse
} from '../types/api.types';

class ReportsService {
  async getSalesReport(startDate: string, endDate: string): Promise<SalesReportResponse> {
    const response = await apiClient.get<SalesReportResponse>(
      `${API_ENDPOINTS.SALES_REPORT}?startDate=${startDate}&endDate=${endDate}`
    );
    return response;
  }

  async getRevenueReport(startDate: string, endDate: string): Promise<RevenueReportResponse> {
    const response = await apiClient.get<RevenueReportResponse>(
      `${API_ENDPOINTS.REVENUE_REPORT}?startDate=${startDate}&endDate=${endDate}`
    );
    return response;
  }

  async getCustomerAnalytics(): Promise<CustomerAnalyticsResponse> {
    const response = await apiClient.get<CustomerAnalyticsResponse>(API_ENDPOINTS.CUSTOMER_ANALYTICS);
    return response;
  }

  async getProductPerformance(startDate: string, endDate: string): Promise<ProductPerformanceResponse> {
    const response = await apiClient.get<ProductPerformanceResponse>(
      `${API_ENDPOINTS.PRODUCT_PERFORMANCE}?startDate=${startDate}&endDate=${endDate}`
    );
    return response;
  }
}

export const reportsService = new ReportsService();