export interface OrderItem {
    productId: number
    productName: string;
    quantity: number;
    priceAtPurchase: number;
  }

export interface Order {
    id: number;
    userId: number;
    orderDate: string;
    orderStatus: string;
    totalAmount: number;
    orderItems: OrderItem[];
  }
  