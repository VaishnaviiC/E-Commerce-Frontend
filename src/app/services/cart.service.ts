import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cart } from '../models/cart';
import { API_URL } from '../constants';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private baseUrl = `${API_URL}cart`;

  constructor(private http: HttpClient) {}

  getCart(userId: number): Observable<Cart> {
    return this.http.get<Cart>(`${this.baseUrl}/${userId}`);
  }

  addToCart(userId: number, productId: number, quantity: number): Observable<Cart> {
    return this.http.post<Cart>(`${this.baseUrl}/${userId}/add`, null, {
      params: { productId, quantity }
    });
  }

  updateCartItem(userId: number, productId: number, quantity: number): Observable<Cart> {
    return this.http.put<Cart>(`${this.baseUrl}/${userId}/update/${productId}`, null, {
      params: { quantity }
    });
  }

  removeCartItem(userId: number, productId: number): Observable<Cart> {
    return this.http.delete<Cart>(`${this.baseUrl}/${userId}/remove/${productId}`);
  }

  clearCart(userId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${userId}/clear`);
  }

}


