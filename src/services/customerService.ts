import { apiClient } from './apiClient';
import { API_ENDPOINTS } from '../config/api.config';
import {
  CustomerDto,
  CustomerListResponse,
  UpdateCustomerRequest,
  OrderDTO
} from '../types/api.types';

class CustomerService {
  async getAllCustomers(page: number = 0, size: number = 10): Promise<CustomerListResponse> {
    const response = await apiClient.get<CustomerListResponse>(
      `${API_ENDPOINTS.CUSTOMERS}?page=${page}&size=${size}`
    );
    return response;
  }

  async getCustomerById(id: string): Promise<CustomerDto> {
    const response = await apiClient.get<CustomerDto>(API_ENDPOINTS.CUSTOMER_BY_ID(id));
    return response;
  }

  async updateCustomer(id: string, customerData: UpdateCustomerRequest): Promise<CustomerDto> {
    const response = await apiClient.put<CustomerDto>(
      API_ENDPOINTS.CUSTOMER_BY_ID(id),
      customerData
    );
    return response;
  }

  async getCustomerOrders(id: string): Promise<OrderDTO[]> {
    const response = await apiClient.get<OrderDTO[]>(API_ENDPOINTS.CUSTOMER_ORDERS(id));
    return response;
  }
}

export const customerService = new CustomerService();