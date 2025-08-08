import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from 'src/app/models/product';
import { AuthService } from 'src/app/services/auth.service';
import { CartService } from 'src/app/services/cart.service';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  products: Product[] = [];
  searchQuery: string = '';
  cart: any = {
    items: [],
  };

  isModalOpen: boolean = false; 
  modalMessage: string = ''; 

  constructor(private route: ActivatedRoute, private productService: ProductService, public router: Router, private cartService: CartService,
    private authService: AuthService
  ) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const keyword = params['keyword'];
      this.searchQuery = keyword || '';
      if (keyword) {
        this.searchProducts(keyword);
      } else {
        this.fetchAllProducts();
      }
    });

    const userId = Number(this.authService.getUserId());
    if (userId) {
      this.fetchCart(userId);
    } else {
      this.loadGuestCart();
    }
  }

  fetchAllProducts() {
    this.productService.getAllProducts().subscribe((data: Product[]) => {
      this.products = data;
    });
  }

  searchProducts(keyword: string) {
    this.productService.searchProducts(keyword).subscribe((data: Product[]) => {
      this.products = data;
    });
  }

  viewProductDetails(productId: number) {
    this.router.navigate(['/product', productId]);
  }
  
  fetchCart(userId: number) {
    this.cartService.getCart(userId).subscribe({
      next: (data) => {
        this.cart = data;
      },
      error: (err) => console.error('Error fetching cart:', err),
    });
  }

  openModal(message: string) {
    this.modalMessage = message;
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.modalMessage = '';
  }

  addToCart(productId: number) {
    const userId = Number(this.authService.getUserId());
    const quantity = 1;

    if (userId) {
      this.cartService.addToCart(userId, productId, quantity).subscribe({
        next: (response) => {
          this.openModal('Product added to cart successfully!');
          this.fetchCart(userId);
        },
        error: (err) => console.error('Error adding product to cart:', err),
      });
    } else {
      this.addToGuestCart(productId, quantity);
    }
  }

  loadGuestCart() {
    const cart = JSON.parse(localStorage.getItem('guestCart') || '{"items": []}');
    if (cart.items) {
      this.cart = cart;
    }
  }

  addToGuestCart(productId: number, quantity: number) {
    const cart = JSON.parse(localStorage.getItem('guestCart') || '{"items": []}');
    const existingItemIndex = cart.items.findIndex((item: any) => item.productId === productId);

    if (existingItemIndex > -1) {
      this.openModal('Product is already in the cart!');
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      this.productService.getProductById(productId).subscribe({
        next: (product) => {
          cart.items.push({
            productId: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity,
          });
          localStorage.setItem('guestCart', JSON.stringify(cart));
          this.cart = cart;

          this.openModal('Product added to Guest cart!');
        },
        error: (err) => console.error('Error fetching product details:', err),
      });
    }
  }
}