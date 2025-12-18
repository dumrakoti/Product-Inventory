export interface Product {
  id: number;
  name: string;
  category: 'Electronics' | 'Clothing' | 'Accessories';
  price: number;
}

export interface ProductState {
  products: Product[];
  searchTerm: string;
  category: string;
  loading: boolean;
  error?: string;
}