import { Component, OnInit } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';
import { HeaderService } from 'src/app/services/header.service';
import { OrderService } from 'src/app/services/order.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
})

export class CartComponent implements OnInit {
  cart: any = {items: [], };
  totalAmount: number = 0;

  isModalOpen: boolean = false; 
  modalMessage: string = '';
  private modalCloseCallback?: () => void; 


  constructor(
    private cartService: CartService,
    private headerService: HeaderService,
    private authService: AuthService,
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart() {
    const userId = Number(this.authService.getUserId());
    if (userId) {
      this.fetchCart(userId);
    } else {
      this.loadGuestCart();
    }
  }

  fetchCart(userId: number) {
    this.cartService.getCart(userId).subscribe({
      next: (data) => {
        this.cart = data;
      },
      error: (err) => console.error('Error fetching cart:', err),
    });
  }

  loadGuestCart() {
    const cart = JSON.parse(localStorage.getItem('guestCart') || '{"items": []}');
    cart.items.forEach((item: any) => {
      item.totalPrice = item.price * item.quantity;
    });
  
    this.cart = cart;
    this.calculateTotalAmount();
  }

  updateQuantity(index: number, change: number): void {
    const item = this.cart.items[index];
    const updatedQuantity = item.quantity + change;

    if (updatedQuantity < 1 || updatedQuantity > 5) {
      return;
    }

    item.quantity = updatedQuantity;
    
    const userId = Number(this.authService.getUserId());
    if (userId) {
      this.cartService.updateCartItem(userId, item.productId, updatedQuantity).subscribe({
        next: () => this.fetchCart(userId), 
        error: (err) => console.error('Error updating quantity:', err),
      });
    } else {
      this.updateGuestCart(item.productId, updatedQuantity);
    }
  }

  updateGuestCart(productId: number, updatedQuantity: number) {
    const cart = JSON.parse(localStorage.getItem('guestCart') || '{"items": []}');
    if (!cart.items) {
      cart.items = [];
    }

    const itemIndex = cart.items.findIndex((item: any) => item.productId === productId);
    if (itemIndex > -1) {
      cart.items[itemIndex].quantity = updatedQuantity;
      cart.items[itemIndex].totalPrice = cart.items[itemIndex].price * updatedQuantity;
      localStorage.setItem('guestCart', JSON.stringify(cart));

    }
    this.cart = cart;
    this.calculateTotalAmount();

  }

  removeItem(productId: number): void {
    const userId = Number(this.authService.getUserId());
    if (userId) {
      this.cartService.removeCartItem(userId, productId).subscribe({
        next: () => this.fetchCart(userId),
        error: (err) => console.error('Error removing item:', err),
      });
    } else {
      this.removeFromGuestCart(productId);
    }
  }

  removeFromGuestCart(productId: number) {
    const cart = JSON.parse(localStorage.getItem('guestCart') || '{"items": []}');
    if (cart.items) {
      cart.items = cart.items.filter((item: any) => item.productId !== productId);
    }
    localStorage.setItem('guestCart', JSON.stringify(cart));
    this.cart = cart;
    this.calculateTotalAmount();
  }

  calculateTotalAmount() {
    this.totalAmount = this.cart.items.reduce(
      (acc: number, item: any) => acc + item.price * item.quantity,
      0
    );
  }

  clearCart(): void {
    const userId = Number(this.authService.getUserId());
    if (userId) {
      this.cartService.clearCart(userId).subscribe({
        next: () => this.fetchCart(userId),
        error: (err) => console.error('Error clearing cart:', err),
      });
    } else {
      this.clearGuestCart();
    }
  }

  clearGuestCart() {
    localStorage.removeItem('guestCart');
    this.cart = { items: [] }; 
  }

  continueShopping(){
    this.router.navigate(['/']);
  }

  
  openModal(message: string, afterClose?: () => void): void {
    this.modalMessage = message;
    this.isModalOpen = true;
    this.modalCloseCallback = afterClose; 
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.modalMessage = '';
    if (this.modalCloseCallback) {
      this.modalCloseCallback(); 
      this.modalCloseCallback = undefined; 
    }
  }

  placeOrder(): void {
    if (!this.headerService.isLoggedIn()) {
      this.openModal('Please login to place an order.', () => {
        this.router.navigate(['/login']); 
      });
      return;
    }

    const userId = this.authService.getUserId();

    this.orderService.placeOrder(Number(userId)).subscribe({
      next: (order) => {
        this.openModal('Order placed successfully!', () => {
          this.cartService.clearCart(Number(userId));
          this.router.navigate(['/order-details', order.id]); 
        });
      },
      error: (err) => {
        console.error('Error placing order:', err);
        this.openModal('Failed to place the order. Please try again.');
      },
    });
  }
}