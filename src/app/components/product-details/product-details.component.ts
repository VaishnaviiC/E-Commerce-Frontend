import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from 'src/app/models/product';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent {
  product: Product | undefined;
  quantity: number = 1;
  constructor(private route: ActivatedRoute, private productService: ProductService, private router: Router,) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
    const productId = Number(params['id']);
    if (productId) {
      this.productService.getProductById(productId).subscribe((data: Product) => {
        this.product = data;
      });
    }
  });
  }

  goBack(){
    this.router.navigate(['/home']);
  }
}
