import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { CartService } from 'src/app/services/cart.service';
import { HeaderService } from 'src/app/services/header.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent implements OnInit {
  searchKeyword: string = '';
  isDropdownOpen: boolean = false;
  cartCount: number = 0;
  showLogoutPopup: boolean = false;

  constructor(public router: Router, public headerService: HeaderService, private cartService: CartService,
    private authService: AuthService
  ) { }

  ngOnInit() {
    const userId = this.authService.getUserId();
    if (userId) {
      this.cartService.getCart(Number(userId)).subscribe((cart) => {
        if (cart) {
          this.cartCount = cart.items.length;
        }
      });
    }
  }

  onSearch() {
    if (this.searchKeyword.trim()) {
      this.router.navigate(['/'], { queryParams: { keyword: this.searchKeyword.trim() } });
    }
  }

  onLogout() {
    this.showLogoutPopup = true;
  }

  confirmLogout() {
    this.showLogoutPopup = false;
    this.headerService.clearLoginState();
    this.authService.clearUserId();
    this.router.navigate(['/home']);
  }

  cancelLogout() {
    this.showLogoutPopup = false;
  }
  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  navigateTo(route: string) {
    this.isDropdownOpen = false;
    this.router.navigate(['/order-history']);
  }
}
