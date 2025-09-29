import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, CartItem } from '@/lib/types/api';
import { cartService } from '@/lib/api/services';

interface CartState {
  items: CartItem[];
  totalPrice: number;
  loading: boolean;
  error: string | null;
  
  // Ações
  loadCart: () => Promise<void>;
  addToCart: (product: Product, quantity: number) => Promise<void>;
  removeFromCart: (productId: number) => Promise<void>;
  updateQuantity: (productId: number, quantity: number) => Promise<void>;
  clearCart: () => void;
  clearError: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      totalPrice: 0,
      loading: false,
      error: null,

      loadCart: async () => {
        try {
          set({ loading: true, error: null });
          const cart = await cartService.getCart();
          set({ 
            items: cart.items || [],
            totalPrice: cart.totalPrice || 0,
            loading: false 
          });
        } catch (error: any) {
          set({ 
            error: error.response?.data?.message || 'Erro ao carregar carrinho',
            loading: false 
          });
        }
      },

      addToCart: async (product: Product, quantity: number) => {
        try {
          set({ loading: true, error: null });
          await cartService.addToCart(product.id, quantity);
          
          // Recarrega o carrinho para ter os dados atualizados
          const cart = await cartService.getCart();
          set({ 
            items: cart.items || [],
            totalPrice: cart.totalPrice || 0,
            loading: false 
          });
        } catch (error: any) {
          set({ 
            error: error.response?.data?.message || 'Erro ao adicionar ao carrinho',
            loading: false 
          });
        }
      },

      removeFromCart: async (productId: number) => {
        try {
          set({ loading: true, error: null });
          await cartService.removeFromCart(productId);
          
          const cart = await cartService.getCart();
          set({ 
            items: cart.items || [],
            totalPrice: cart.totalPrice || 0,
            loading: false 
          });
        } catch (error: any) {
          set({ 
            error: error.response?.data?.message || 'Erro ao remover do carrinho',
            loading: false 
          });
        }
      },

      updateQuantity: async (productId: number, quantity: number) => {
        try {
          set({ loading: true, error: null });
          
          if (quantity <= 0) {
            await get().removeFromCart(productId);
            return;
          }

          // Para aumentar quantidade, adicionamos mais
          const currentItem = get().items.find(item => item.productId === productId);
          if (currentItem && quantity > currentItem.quantity) {
            const quantityToAdd = quantity - currentItem.quantity;
            await cartService.addToCart(productId, quantityToAdd);
          } 
          // Para diminuir, usamos o endpoint de decrease
          else if (currentItem && quantity < currentItem.quantity) {
            const quantityToDecrease = currentItem.quantity - quantity;
            for (let i = 0; i < quantityToDecrease; i++) {
              await cartService.decreaseQuantity(productId);
            }
          }
          
          const cart = await cartService.getCart();
          set({ 
            items: cart.items || [],
            totalPrice: cart.totalPrice || 0,
            loading: false 
          });
        } catch (error: any) {
          set({ 
            error: error.response?.data?.message || 'Erro ao atualizar quantidade',
            loading: false 
          });
        }
      },

      clearCart: () => {
        set({ items: [], totalPrice: 0, error: null });
      },

      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);