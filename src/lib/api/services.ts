import { api } from './client';
import { LoginData, RegisterData, Product, CartItem } from '../types/api';

// Serviços de Autenticação
export const authService = {
  login: async (data: LoginData) => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },
  
  register: async (data: RegisterData) => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },
};

// Serviços de Produtos
export const productsService = {
  getProducts: async () => {
    const response = await api.get('/products');
    return response.data;
  },
  
  getProduct: async (id: number) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },
  
  createProduct: async (data: any) => {
    const response = await api.post('/products', data, {
      headers: { 'Content-Type': 'application/json' },
    });
    return response.data;
  },

  updateProduct: async (id: number, data: FormData) => {
    const response = await api.put(`/products/${id}`, data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  deleteProduct: async (id: number) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },
};

// Serviços do Carrinho
export const cartService = {
  getCart: async (): Promise<{ items: CartItem[]; totalPrice: number }> => {
    const response = await api.get('/cart');
    return response.data;
  },
  
  addToCart: async (productId: number, quantity: number) => {
    const response = await api.post('/cart/add-product', {
      productId,
      quantity,
    });
    return response.data;
  },
  
  removeFromCart: async (productId: number) => {
    const response = await api.delete('/cart/remove-product', {
      data: { productId },
    });
    return response.data;
  },
  
  decreaseQuantity: async (productId: number) => {
    const response = await api.patch('/cart/decrease-quantity', {
      productId,
    });
    return response.data;
  },
};