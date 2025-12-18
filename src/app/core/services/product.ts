import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Product } from '../models/product-model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private mockProducts: Product[] = [
    { id: 1, name: 'Laptop', category: 'Electronics', price: 1200 },
    { id: 2, name: 'T-Shirt', category: 'Clothing', price: 30 },
    { id: 3, name: 'Phone', category: 'Electronics', price: 999 },
    { id: 4, name: 'Headphones', category: 'Electronics', price: 150 },
    { id: 5, name: 'Jeans', category: 'Clothing', price: 80 },
    { id: 6, name: 'Watch', category: 'Accessories', price: 250 },
  ];

  getProducts(): Observable<Product[]> {
    return of(this.mockProducts).pipe(delay(800));
  }
}