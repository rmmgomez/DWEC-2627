import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { Product } from '../interfaces/product';
import { FormsModule } from '@angular/forms';
import { ProductItem } from '../product-item/product-item';
import { ProductsService } from '../../services/products-service';

@Component({
  selector: 'products-page',
  imports: [FormsModule, ProductItem],
  templateUrl: './products-page.html',
  styleUrl: './products-page.css'
})
export class ProductsPage {
  title = 'Mi lista de productos';
  #productsService = inject(ProductsService); // Inyectamos el servicio
  readonly productsResource = this.#productsService.productsResource;
  products = linkedSignal(() => this.productsResource.value().products);
  showImage = signal(true);
  search = signal('');
  fileName = '';
  

  filteredProducts = computed(() => {
    return this.search()
      ? this.products().filter((p) =>
          p.description.toLowerCase().includes(this.search().toLowerCase())
        )
      : this.products();
  });

  
  // constructor() {
  //   this.#productsService.getProducts().subscribe({
  //     next: (products) => this.products.set(products),
  //     error: (error) => console.error(error),
  //   }).add(/* Este es el finally del try-catch */);
  // }

  toggleImage() {
    this.showImage.update((show) => !show);
  }

  addProduct(product: Product) {
    this.products.update((products) => [...products, product]);
  }
  
  deleteProduct(product: Product) {
    this.products.update(products => products.filter(p => p !== product));
  }
}

