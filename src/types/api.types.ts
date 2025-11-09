// Admin Authentication Types
export interface AdminLoginRequest {
  username: string;
  password: string;
}

export interface AdminLoginResponse {
  success: boolean;
  token: string;
  admin: {
    id: string;
    name: string;
    role: string;
  };
}

// Product Types
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stockQuantity: number;
  unit: string;
  imagePath: string;
  isAvailable: boolean;
  saleType?: string;
  discountPercentage?: number;
  originalPrice?: number;
}

export interface CreateProductRequest {
  name: string;
  description: string;
  price: number;
  category: string;
  stockQuantity: number;
  unit: string;
  isAvailable: boolean;
  saleType?: string;
  discountPercentage?: number;
  originalPrice?: number;
}

export interface UpdateProductRequest extends Partial<CreateProductRequest> {
  image?: any;
}

export interface ProductListResponse {
  products: Product[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Category Types
export interface Category {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCategoryRequest {
  name: string;
  description: string;
  image?: any;
}

export interface UpdateCategoryRequest extends Partial<CreateCategoryRequest> {
  isActive?: boolean;
}

// Order Types
export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  total: number;
}

export interface OrderDTO {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  deliveryAddress: Address;
  deliverySlot: DeliverySlot;
  orderDate: string;
  deliveryDate: string;
  notes?: string;
}

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PROCESSING'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED';

export interface Address {
  id: string;
  type: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  isDefault: boolean;
}

export interface DeliverySlot {
  id: string;
  date: string;
  timeSlot: string;
  isAvailable: boolean;
}

export interface UpdateOrderStatusRequest {
  status: OrderStatus;
  notes?: string;
}

export interface OrderListResponse {
  orders: OrderDTO[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
}

// Customer Types
export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: string;
  isActive: boolean;
  createdAt: string;
}

export interface CustomerDto {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: string;
  isActive: boolean;
  createdAt: string;
}

export interface CustomerListResponse {
  customers: CustomerDto[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface UpdateCustomerRequest {
  name?: string;
  email?: string;
  phone?: string;
  isActive?: boolean;
}

// Reports Types
export interface SalesReportResponse {
  period: string;
  totalSales: number;
  totalRevenue: number;
  orderCount: number;
  topProducts: ProductPerformance[];
  dailyBreakdown: DailySales[];
}

export interface RevenueReportResponse {
  period: string;
  totalRevenue: number;
  averageOrderValue: number;
  revenueByCategory: CategoryRevenue[];
  monthlyBreakdown: MonthlyRevenue[];
}

export interface CustomerAnalyticsResponse {
  totalCustomers: number;
  activeCustomers: number;
  newCustomersThisMonth: number;
  customerRetentionRate: number;
  averageOrdersPerCustomer: number;
  topCustomers: TopCustomer[];
}

export interface ProductPerformanceResponse {
  period: string;
  topProducts: ProductPerformance[];
  totalProductsSold: number;
  totalRevenue: number;
}

export interface ProductPerformance {
  productId: string;
  productName: string;
  quantitySold: number;
  revenue: number;
  orderCount: number;
}

export interface DailySales {
  date: string;
  sales: number;
  revenue: number;
  orderCount: number;
}

export interface CategoryRevenue {
  categoryId: string;
  categoryName: string;
  revenue: number;
  percentage: number;
}

export interface MonthlyRevenue {
  month: string;
  revenue: number;
  orderCount: number;
  growth: number;
}

export interface TopCustomer {
  customerId: string;
  customerName: string;
  totalSpent: number;
  orderCount: number;
  lastOrderDate: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Filter Types
export interface OrderFilters {
  status?: OrderStatus;
  dateFrom?: string;
  dateTo?: string;
  customerId?: string;
}

export interface ProductFilters {
  categoryId?: string;
  isAvailable?: boolean;
  search?: string;
}

export interface CustomerFilters {
  search?: string;
  isActive?: boolean;
  dateFrom?: string;
  dateTo?: string;
}

// Form Types
export interface LoginForm {
  username: string;
  password: string;
}

export interface ProductForm {
  name: string;
  description: string;
  price: string;
  categoryId: string;
  stockQuantity: string;
  imageUri?: string;
}

export interface CategoryForm {
  name: string;
  description: string;
  imageUri?: string;
}