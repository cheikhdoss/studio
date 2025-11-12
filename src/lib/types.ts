
export type MenuItemData = {
  id: string;
  name: string;
  description: string;
  price: number;
  isVariant?: boolean;
};

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

export type FullMenuItem = MenuItemData & {
  image: string;
  imageHint: string;
}

export type Order = {
    id: string;
    customerId: string;
    orderDate: string;
    pickup: boolean;
    deliveryAddress?: string;
    totalAmount: number;
    status: 'pending' | 'processing' | 'completed' | 'cancelled';
    customerInfo?: {
        firstName?: string;
        lastName?: string;
        phone?: string;
        address?: string;
    }
};

export type OrderItem = {
    id: string;
    orderId: string;
    menuItemId: string;
    quantity: number;
    unitPrice: number;
    name?: string; // Add name field
};

export type OrderWithItems = Order & {
  items: OrderItem[];
};
