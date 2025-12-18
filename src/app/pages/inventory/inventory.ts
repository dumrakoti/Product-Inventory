import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageTitle } from '../shared/page-title/page-title';

import { Store } from '@ngrx/store';
import { Observable, Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import * as InventoryActions from '../../store/inventory.actions';
import * as InventorySelectors from '../../store/inventory.selectors';
import { Product } from '../../core/models/product-model';
import { ProductForm } from '../components/product-form/product-form';
import { ProductList } from '../components/product-list/product-list';
import { inventoryReducer } from '../../store/inventory.reducer';
import { InventoryEffects } from '../../store/inventory.effects';


@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [
    CommonModule,
    PageTitle,
    FormsModule,
    MatToolbarModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    ProductForm,
    ProductList
  ],
  templateUrl: './inventory.html',
  styleUrl: './inventory.scss',
})
export class Inventory implements OnInit, OnDestroy {
  filteredProducts$!: Observable<Product[]>;
  loading$!: Observable<boolean>;
  showForm = false;
  searchTerm = '';
  categoryFilter = 'All';

  private searchSubject = new Subject<string>();
  private destroy$ = new Subject<void>();
  private nextId = 7;

  constructor(private store: Store) { }

  ngOnInit(): void {
    // Dispatch load products action
    this.store.dispatch(InventoryActions.loadProducts());

    // Select observables from store
    this.filteredProducts$ = this.store.select(
      InventorySelectors.selectFilteredProducts
    );
    this.loading$ = this.store.select(InventorySelectors.selectLoading);
    console.log('filtered products', this.filteredProducts$);

    this.searchSubject
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe((searchTerm) => {
        this.store.dispatch(InventoryActions.updateSearchTerm({ searchTerm }));
      });

    this.watchSearchTerm();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private watchSearchTerm(): void {
    const checkInterval = setInterval(() => {
      this.searchSubject.next(this.searchTerm);
    }, 100);

    this.destroy$.subscribe(() => clearInterval(checkInterval));
  }

  onCategoryChange(category: string): void {
    this.store.dispatch(InventoryActions.updateCategoryFilter({ category }));
  }

  onAddProduct(productData: Omit<Product, 'id'>): void {
    const newProduct: Product = {
      ...productData,
      id: this.nextId++,
    };
    this.store.dispatch(InventoryActions.addProduct({ product: newProduct }));
    this.showForm = false;
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }


}
