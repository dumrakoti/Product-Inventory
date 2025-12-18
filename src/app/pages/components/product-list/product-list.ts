import { Component, Input } from '@angular/core';
import { Product } from '../../../core/models/product-model';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-product-list',
  imports: [
    CommonModule,
    MatCardModule,
    MatChipsModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList {
  @Input() products: Product[] | null = [];
  @Input() loading: boolean | null = false;

  trackByProductId(index: number, product: Product): number {
    return product.id;
  }

}
