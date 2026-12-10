import { Component,  DestroyRef,  inject,  output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Product } from '../interfaces/product';
import { EncodeBase64Directive } from '../../shared/directives/encode-base64-directive';
import { ProductsService } from '../../services/products-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { CanComponentDeactivate } from '../../shared/guards/leave-page-guard';

@Component({
  imports: [FormsModule, EncodeBase64Directive],
  selector: 'product-form',
  styleUrl: './product-form.css',
  templateUrl: './product-form.html',
})
export class ProductForm implements CanComponentDeactivate{
   #productsService = inject(ProductsService);
  #destroyRef = inject(DestroyRef);
  saved = false;

  newProduct: Product = {
    description: '',
    available: '',
    imageUrl: '',
    rating: 1,
    price: 0,
  };
#router = inject(Router);

  // Este método cambia (no gestionamos la inserción en el array de productos)
  addProduct() {
    this.#productsService
      .insertProduct(this.newProduct)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe(() => {
        this.saved = true;
        this.#router.navigate(['/products']);
      });
  }
  canDeactivate() {
    return this.saved || confirm('¿Quieres abandonar la página?. Los cambios se perderán...');
  }
}
