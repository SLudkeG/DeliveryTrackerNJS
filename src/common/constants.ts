// Paginando
export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 10;
export const MAX_LIMIT = 100;


export const ORDER_STATUS_TRANSITIONS: Record<string, string[]> = {
  CREATED: ['DISPATCHED', 'CANCELLED'],
  DISPATCHED: ['IN_TRANSIT', 'CANCELLED'],
  IN_TRANSIT: ['OUT_FOR_DELIVERY', 'CANCELLED'],
  OUT_FOR_DELIVERY: ['DELIVERED'],
  DELIVERED: [],
  CANCELLED: [],
};

// tipos de evento
export const EVENT_TYPES = {
  ORDER_CREATED: 'ORDER_CREATED',
  STATUS_CHANGED: 'STATUS_CHANGED',
} as const;

// mensagens
export const ERROR_MESSAGES = {
  ORDER_NOT_FOUND: 'Pedido não encontrado',
  INVALID_STATUS_TRANSITION: 'Transição invalida de {current} para {new}',
} as const;

export const SUCCESS_MESSAGES = {
  ORDER_CREATED: 'Pedido criado com sucesso.',
  STATUS_UPDATED: 'Status atualizado para: {status}',
} as const;
