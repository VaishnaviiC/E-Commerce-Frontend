export interface CartItem {
    productId: number;
    productName: string;
    quantity: number;
    totalPrice: number;
  }
  
  export interface Cart {
    cartId: number;
    userId: number;
    totalPrice: number;
    items: CartItem[];
  }
  