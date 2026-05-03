import { Component, OnInit, signal, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MandiService } from '../../core/services/mandi.service';
import { Product } from '../../core/models/product';
import { DatePipe } from '@angular/common';
import { Location } from '@angular/common';

@Component({
  selector: 'app-product-detail',
  imports: [DatePipe],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private mandiService = inject(MandiService);
  private location = inject(Location);

  product = signal<Product | undefined>(undefined);
  today = new Date();

  ngOnInit() {
    // URL se ID nikalna (e.g., /product/1)
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const allProducts = this.mandiService.getProducts()();
    this.product.set(allProducts.find(p => p.id === id));
  }
  goBack() {
    this.location.back();
  }
}
