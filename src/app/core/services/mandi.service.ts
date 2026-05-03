import { Inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { Product } from '../models/product';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class MandiService {
  favorites = signal<number[]>([]);

  // Logic: Products ko signal mein rakhein taaki UI reactive rahe
  private productsSignal = signal<Product[]>([
    { id: 1, name: 'Gehun (Wheat)', price: 2125, category: 'Grain', stock: 450, unit: 'quintal' },
    { id: 2, name: 'Sarso (Mustard)', price: 5400, category: 'Oilseed', stock: 120, unit: 'quintal' },
    { id: 3, name: 'Aloo (Potato)', price: 1200, category: 'Vegetable', stock: 800, unit: 'quintal' }
  ]);

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem('mandi_favs');
      if (saved) {
        this.favorites.set(JSON.parse(saved));
      }

      // Bonus Logic: Agar aap chahte hain naye products bhi localstorage mein save hon
      const savedProducts = localStorage.getItem('mandi_data');
      if (savedProducts) {
        this.productsSignal.set(JSON.parse(savedProducts));
      }
    }
  }

  // Logic: Naya product add karne ka function
  addNewProduct(product: Product) {
    const updatedProducts = [...this.productsSignal(), product];
    this.productsSignal.set(updatedProducts);

    // LocalStorage mein sync karein
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('mandi_data', JSON.stringify(updatedProducts));
    }
  }

  getProducts() {
    return this.productsSignal; // Ab ye ek signal return kar raha hai
  }

  toggleFavorite(productId: number) {
    // Logic: Ensure productId is a number
    const idToToggle = Number(productId);
    let current = [...this.favorites()]; // Spread operator use karein naya reference dene ke liye

    if (current.includes(idToToggle)) {
      current = current.filter(id => id !== idToToggle);
    } else {
      current.push(idToToggle);
    }

    // CRITICAL: Signal ko update karein taaki UI ko notification mile
    this.favorites.set(current);

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('mandi_favs', JSON.stringify(current));
    }
  }

  getSlug(name: string): string {
    return name
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[()]/g, '');
  }
}