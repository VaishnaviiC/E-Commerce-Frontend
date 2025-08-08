import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrderService } from 'src/app/services/order.service';
import { Order } from 'src/app/models/order';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-order-details',
  templateUrl: './order-details.component.html',
  styleUrls: ['./order-details.component.css'],
})
export class OrderDetailsComponent implements OnInit {
  order: Order = {
    id: 0,
    orderDate: '',
    orderStatus: '',
    totalAmount: 0,
    orderItems: [],
    userId: 0
  };

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const orderId = Number(params['id']);
      const userId = this.authService.getUserId(); 
      if (orderId && userId) {
        this.fetchOrderDetails(orderId, Number(userId));
      }
    });
  }

  fetchOrderDetails(orderId: number, userId: number): void {
    this.orderService.getOrderById(orderId, userId).subscribe({
      next: (data) => {
        this.order = data;
      },
      error: (err) => console.error('Error fetching order details:', err),
    });
  }
}
