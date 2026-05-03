import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCard } from '../../shared/components/product-card/product-card';
import { MandiService } from '../../core/services/mandi.service';
import { Product } from '../../core/models/product';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true, // Angular 21 standard
  imports: [CommonModule, ProductCard, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private mandiService = inject(MandiService);
  productList = signal<Product[]>([]);

  // Logic: Two-way binding ke liye empty object (v1.5.0)
  newProduct: Product = {
    id: 0,
    name: '',
    price: 0,
    category: 'Grain',
    stock: 0,
    unit: 'kg'
  };



  ngOnInit(): void {
    this.loadProducts();

  }

  // Logic: Data load karne ka method
  loadProducts() {
    const data = this.mandiService.getProducts();
    this.productList.set(data());
  }

  // Logic: Form submit handle karne ke liye (v1.5.0)
  onSubmit() {
    if (this.newProduct.name && this.newProduct.price > 0) {
      // Temporary ID generation
      const productToAdd = { ...this.newProduct, id: Date.now() };

      // Yahan humne service ka use kiya naya product add karne ke liye
      // (Note: Iske liye MandiService mein 'addProduct' method hona chahiye)
      this.mandiService.addNewProduct(productToAdd);

      // UI refresh karne ke liye list ko update karein
      this.loadProducts();

      // Form reset logic
      this.resetForm();
    }
  }

  resetForm() {
    this.newProduct = { id: 0, name: '', price: 0, category: 'Grain', stock: 0, unit: 'kg' };
  }

  handleAction(productName: string) {
    console.log('Action on:', productName);
  }
}