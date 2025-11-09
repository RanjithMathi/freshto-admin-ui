export const API_CONFIG = {
  BASE_URL: 'https://freshto-service-production.up.railway.app/api',
  TIMEOUT: 10000,
};

export const API_ENDPOINTS = {
  // Authentication
  ADMIN_LOGIN: '/admin/auth/login',

  // Products
  PRODUCTS: '/admin/products',
  PRODUCT_BY_ID: (id: string) => `/admin/products/${id}`,
  PRODUCT_STOCK: (id: string) => `/admin/products/${id}/stock`,

  // Categories
  CATEGORIES: '/admin/categories',
  CATEGORY_BY_ID: (id: string) => `/admin/categories/${id}`,
  ACTIVE_CATEGORIES: '/admin/categories/active',

  // Orders
  ORDERS: '/admin/orders',
  ORDER_BY_ID: (id: string) => `/admin/orders/${id}`,
  ORDER_STATUS: (id: string) => `/admin/orders/${id}/status`,
  DELIVERY_TRACKING: '/admin/orders/delivery-tracking',

  // Customers
  CUSTOMERS: '/admin/customers',
  CUSTOMER_BY_ID: (id: string) => `/admin/customers/${id}`,
  CUSTOMER_ORDERS: (id: string) => `/admin/customers/${id}/orders`,

  // Reports
  SALES_REPORT: '/admin/reports/sales',
  REVENUE_REPORT: '/admin/reports/revenue',
  CUSTOMER_ANALYTICS: '/admin/reports/customers',
  PRODUCT_PERFORMANCE: '/admin/reports/products',
};