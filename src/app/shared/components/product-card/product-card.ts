import { CommonModule } from '@angular/common';
import { MandiService } from '../../../core/services/mandi.service';
import { Router } from '@angular/router';
import { trigger, state, style, animate, transition } from '@angular/animations';
import { Product } from '../../../core/models/product';
import { Component, Output, Input, EventEmitter, Inject, computed, inject } from '@angular/core';


@Component({
  selector: 'app-product-card',
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',

  animations: [
    trigger('heartAnimation', [
      transition(':increment', [
        style({ transform: 'scale(1)' }),
        animate('150ms ease-out', style({ transform: 'scale(1.5)' })),
        animate('150ms ease-in', style({ transform: 'scale(1)' }))
      ])
    ])
  ]
})

export class ProductCard {
  private router = inject(Router);
  private mandiService = inject(MandiService)

  // Input: Parent se data lene ke liye
  @Input({ required: true }) productData!: Product;

  // Output: Parent ko event bhejne ke liye
  @Output() actionTriggered = new EventEmitter<string>();

  onAction(product: Product) {
    const slug = this.mandiService.getSlug(product.name);
    this.router.navigate(['/product', slug])
  }

  // Sahi Logic: Ye automatically update hoga jab service ka signal badlega
  isFavorite = computed(() =>
    this.mandiService.favorites().includes(this.productData.id)
  );

  onFavoriteClick() {
    this.mandiService.toggleFavorite(this.productData.id);
  }
}
