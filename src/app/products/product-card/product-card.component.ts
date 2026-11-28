import { Component, computed, input, output } from '@angular/core';
import { Product, formatDate, isGiftActive } from '../products.config';

/** Kartica jednog proizvoda (podaci iz products.config.ts) */
@Component({
  selector: 'app-product-card',
  standalone: true,
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css'],
})
export class ProductCardComponent {
  readonly product = input.required<Product>();
  readonly select = output<Product>();

  readonly giftActive = computed(() => isGiftActive(this.product().gift));
  readonly untilText = computed(() => {
    const d = this.product().availableUntil;
    return d ? formatDate(d) : '';
  });
}