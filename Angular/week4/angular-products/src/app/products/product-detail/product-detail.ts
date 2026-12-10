import { ChangeDetectorRef, Component, computed, DestroyRef, effect, inject, input, numberAttribute } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ProductsService } from '../../services/products-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { StarRating } from '../../shared/star-rating/star-rating';
import { IntlCurrencyPipe } from '../../shared/pipes/intl-currency-pipe';
import { DatePipe } from '@angular/common';

@Component({
  imports: [StarRating, IntlCurrencyPipe, DatePipe],
  selector: 'product-detail',
  styleUrl: './product-detail.css',
  templateUrl: './product-detail.html',
})
export class ProductDetail {
  id = input.required({ transform: numberAttribute });
  #router = inject(Router);
  #productsService = inject(ProductsService);

  productResource = this.#productsService.getProductIdResource(this.id);
  product = computed(() => this.productResource.value()?.product);
  #title = inject(Title);
  #destroyRef = inject(DestroyRef);
  #changeDetector = inject(ChangeDetectorRef);

  constructor() {
    effect(() => {
      if (this.productResource.hasValue()) this.#title.setTitle(this.product()?.description + ' | Angular Products');
      if (this.productResource.error()) this.#router.navigate(['/products']);
    });
  }

  changeRating(rating: number) {
    const product = this.product()!;
    const oldRating = product.rating;
    product.rating = rating;

    this.#productsService
      .changeRating(product.id!, rating)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        error: () => {
          product.rating = oldRating;
          this.#changeDetector.markForCheck();
        },
      });
  }

  goBack() {
    this.#router.navigate(['/products']);
  }
}
