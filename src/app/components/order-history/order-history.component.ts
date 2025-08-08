import { Component, OnInit } from '@angular/core';
import { Order } from 'src/app/models/order';
import { AuthService } from 'src/app/services/auth.service';
import { OrderService } from 'src/app/services/order.service';

@Component({
  selector: 'app-order-history',
  templateUrl: './order-history.component.html',
  styleUrls: ['./order-history.component.css']
})
export class OrderHistoryComponent implements OnInit {
  orders: Order[] = [];
  userId: number = 0;

  constructor(private orderService: OrderService, private authService: AuthService) { }

  ngOnInit(): void {
    const userId = this.authService.getUserId(); 
    if (userId) {
      this.userId = Number(userId); 
      this.fetchOrderHistory();
    } else {
      console.error('User is not logged in.');
    }
  }

  fetchOrderHistory(): void {
    this.orderService.getOrderHistory(this.userId).subscribe({
      next: (data) => {
        this.orders = data.sort((a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()); 
      },
      error: (err) => console.error('Error fetching order history:', err),
    });
  }

  getTopFiveOrders(): Order[] {
    return this.orders.slice(0, 5);
  }
}
