import { apiClient } from './apiClient';
import { API_ENDPOINTS } from '../config/api.config';
import {
  OrderDTO,
  OrderListResponse,
  UpdateOrderStatusRequest,
  OrderStatus
} from '../types/api.types';

class OrderService {
  async getAllOrders(
    page: number = 0,
    size: number = 10,
    status?: OrderStatus,
    dateFrom?: string,
    dateTo?: string
  ): Promise<OrderListResponse> {
    let url = `${API_ENDPOINTS.ORDERS}?page=${page}&size=${size}`;
    if (status) url += `&status=${status}`;
    if (dateFrom) url += `&dateFrom=${dateFrom}`;
    if (dateTo) url += `&dateTo=${dateTo}`;

    const response = await apiClient.get<OrderListResponse>(url);
    return response;
  }

  async getOrderById(id: string): Promise<OrderDTO> {
    const response = await apiClient.get<OrderDTO>(API_ENDPOINTS.ORDER_BY_ID(id));
    return response;
  }

  async updateOrderStatus(id: string, request: UpdateOrderStatusRequest): Promise<OrderDTO> {
    const response = await apiClient.put<OrderDTO>(
      API_ENDPOINTS.ORDER_STATUS(id),
      request
    );
    return response;
  }

  async getDeliveryTracking(): Promise<OrderDTO[]> {
    const response = await apiClient.get<OrderDTO[]>(API_ENDPOINTS.DELIVERY_TRACKING);
    return response;
  }
}

export const orderService = new OrderService();