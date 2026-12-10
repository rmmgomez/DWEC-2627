import { ChangeDetectorRef, Component, DestroyRef, inject, input, output } from '@angular/core';
import { IntlCurrencyPipe } from '../../shared/pipes/intl-currency-pipe';
import { Product } from '../interfaces/product';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { StarRating } from '../../shared/star-rating/star-rating';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ProductsService } from '../../services/products-service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [IntlCurrencyPipe, DatePipe, UpperCasePipe, StarRating, RouterLink],
  selector: 'product-item',
  styleUrl: './product-item.css',
  templateUrl: './product-item.html',
})
export class ProductItem {
  showImage = input(true);
  product = input.required<Product>(); // required (obligatorio)
  deleted = output<void>();
  #productsService = inject(ProductsService);
  #changeDetector = inject(ChangeDetectorRef);
  #destroyRef = inject(DestroyRef);


  deleteProduct() {
    this.#productsService
      .deleteProduct(this.product().id!)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe(() => this.deleted.emit());
  }
  
  changeRating(rating: number) {
    const oldRating = this.product().rating; // Guardamos puntuación actual
    this.product().rating = rating; // Modificamos antes de la llamada
    this.#productsService
      .changeRating(this.product().id!, rating)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        error: () => { // Ha habido un error (puntuación no cambiada en el servidor)
          this.product().rating = oldRating; // Restauramos puntuación
          this.#changeDetector.markForCheck(); // Detectar cambio
        },
      });
  }
}
