import { Product } from './types';

const API_BASE = 'https://fakestoreapi.com';

export class ApiService {
  private static async fetchWithErrorHandling<T>(url: string): Promise<T> {
    try {
      const response = await fetch(url, {
        next: { revalidate: 3600 },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  static async getAllProducts(): Promise<Product[]> {
    return this.fetchWithErrorHandling<Product[]>(`${API_BASE}/products`);
  }

  static async getProduct(id: string): Promise<Product> {
    return this.fetchWithErrorHandling<Product>(`${API_BASE}/products/${id}`);
  }

  static async getCategories(): Promise<string[]> {
    return this.fetchWithErrorHandling<string[]>(`${API_BASE}/products/categories`);
  }

  static async getProductsByCategory(category: string): Promise<Product[]> {
    return this.fetchWithErrorHandling<Product[]>(
      `${API_BASE}/products/category/${category}`
    );
  }
}
