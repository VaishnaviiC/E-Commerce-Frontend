import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Order } from '../models/order';
import { API_URL } from '../constants';


@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private url = `${API_URL}orders`;

  constructor(private http: HttpClient) { }

  placeOrder(userId: number): Observable<any> {
    const params = new HttpParams().set('userId', String(userId)); 
    return this.http.post(`${this.url}`, null, { params }); 
  }

  getOrderHistory(userId: number):Observable<Order[]>{
    return this.http.get<Order[]>(`${this.url}/history/${userId}`);
  }

  getOrderById(orderId: number, userId: number): Observable<Order> {
    const params = new HttpParams().set('userId', String(userId)); 
    return this.http.get<Order>(`${this.url}/${orderId}`, {params});
  }  
  
}
