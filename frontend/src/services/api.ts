import { Product } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

export const fetchProducts = async (category?: string): Promise<Product[]> => {
  const url = category && category !== 'All' 
    ? `${API_BASE_URL}/products?category=${category}` 
    : `${API_BASE_URL}/products`;
  
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }
  return response.json();
};

export const fetchCategories = async (): Promise<string[]> => {
  const response = await fetch(`${API_BASE_URL}/categories`);
  if (!response.ok) {
    throw new Error('Failed to fetch categories');
  }
  return response.json();
};
