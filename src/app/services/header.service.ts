import { Injectable, signal, WritableSignal } from '@angular/core';
import { CartService } from './cart.service';

@Injectable({
  providedIn: 'root',
})
export class HeaderService {
  firstName: WritableSignal<string> = signal('Guest');
  username: WritableSignal<string> = signal('');
  isLoggedIn: WritableSignal<boolean> = signal(false);

  constructor(private cartService: CartService) {
    const storedFirstName = localStorage.getItem('firstName');
    const storedUsername = localStorage.getItem('username');
    const storedLoginState = localStorage.getItem('isLoggedIn');

    if (storedLoginState === 'true' && storedFirstName && storedUsername) {
      this.firstName.set(storedFirstName);
      this.username.set(storedUsername);
      this.isLoggedIn.set(true);
    }
  }
  
  setLoginState(firstName: string, username: string) {
    this.firstName.set(firstName);
    this.username.set(username);
    this.isLoggedIn.set(true);

    localStorage.setItem('firstName', firstName);
    localStorage.setItem('username', username);
    localStorage.setItem('isLoggedIn', 'true');

  }


  clearLoginState() {
    this.firstName.set('Guest');
    this.username.set('');
    this.isLoggedIn.set(false);

    localStorage.removeItem('firstName');
    localStorage.removeItem('username');
    localStorage.removeItem('isLoggedIn');
  }
}


