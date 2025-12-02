import { Order } from '../order/order.entity';
import { OrderEvent } from '../order-event/order-event.entity';
import { OrderResponse, OrderEventResponse } from './types';

export class OrderMapper {
  static toResponse(order: Order): OrderResponse {
    return {
      id: order.id,
      customerName: order.customerName,
      status: order.status,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    };
  }

  static toResponses(orders: Order[]): OrderResponse[] {
    return orders.map(order => this.toResponse(order));
  }
}

export class OrderEventMapper {
  static toResponse(event: OrderEvent): OrderEventResponse {
    return {
      orderId: event.order?.id || 0,
      eventType: event.eventType,
      eventTime: event.eventTime,
      description: event.description,
    };
  }

  static toResponses(events: OrderEvent[]): OrderEventResponse[] {
    return events.map(event => this.toResponse(event));
  }
}
