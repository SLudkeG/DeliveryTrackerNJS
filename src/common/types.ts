import { OrderStatus } from './order-status.enum';

export interface PaginatedOrdersResponse {
  orders: OrderResponse[];
  total: number;
  page: number;
  limit: number;
}

export interface OrderResponse {
  id: number;
  customerName: string;
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date | null;
}

export interface OrderEventResponse {
  orderId: number;
  eventType: string;
  eventTime: Date;
  description: string;
}

export interface OrderStatisticsResponse {
  totalOrders: number;
  ordersByStatus: Record<OrderStatus, number>;
  recentOrders: OrderResponse[];
}
