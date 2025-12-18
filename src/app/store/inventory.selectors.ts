import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ProductState } from '../core/models/product-model';

export const selectInventoryState =
  createFeatureSelector<ProductState>('inventory');

export const selectAllProducts = createSelector(
  selectInventoryState,
  (state) => state.products
);

export const selectSearchTerm = createSelector(
  selectInventoryState,
  (state) => state.searchTerm
);

export const selectCategoryFilter = createSelector(
  selectInventoryState,
  (state) => state.category
);

export const selectLoading = createSelector(
  selectInventoryState,
  (state) => state.loading
);

export const selectError = createSelector(
  selectInventoryState,
  (state) => state.error
);

export const selectFilteredProducts = createSelector(
  selectAllProducts,
  selectSearchTerm,
  selectCategoryFilter,
  (products, searchTerm, category) => {
    return products.filter((product: any) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesCategory = category === 'All' || product.category === category;
      return matchesSearch && matchesCategory;
    });
  }
);