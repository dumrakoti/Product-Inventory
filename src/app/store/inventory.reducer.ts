import { createReducer, on } from '@ngrx/store';
import * as InventoryActions from './inventory.actions';
import { ProductState } from '../core/models/product-model';

export const initialState: ProductState = {
  products: [],
  searchTerm: '',
  category: 'All',
  loading: false,
  error: undefined,
};

export const inventoryReducer = createReducer(
  initialState,
  on(InventoryActions.loadProducts, (state) => ({
    ...state,
    loading: true,
    error: undefined,
  })),
  on(InventoryActions.loadProductsSuccess, (state, { products }) => ({
    ...state,
    products,
    loading: false,
  })),
  on(InventoryActions.loadProductsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  on(InventoryActions.updateSearchTerm, (state, { searchTerm }) => ({
    ...state,
    searchTerm,
  })),
  on(InventoryActions.updateCategoryFilter, (state, { category }) => ({
    ...state,
    category,
  })),
  on(InventoryActions.addProduct, (state, { product }) => ({
    ...state,
    products: [...state.products, product],
  }))
);