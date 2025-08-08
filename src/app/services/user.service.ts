import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user';
import { API_URL } from '../constants';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = `${API_URL}users`;

  constructor(private http: HttpClient) {}

  login(user: User): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, user);
  }
  
  signup(user: User): Observable<any> {
    return this.http.post(`${this.apiUrl}/signup`, user);
  }
  
  forgotPassword(username: string, newPassword: string) {
    return this.http.post<string>(`${this.apiUrl}/forgetpassword`, { username, newPassword });
  }  
  
}
