'use client';

import { useEffect, useState } from 'react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAuthStore } from '@/store/authStore';
import { useAuthActions } from '@/hooks/useAuth';
import { productsService } from '@/lib/api/services';
import { useCartStore } from '@/store/cartStore';
import { Product } from '@/lib/types/api';
import { Cart } from '@/components/cart/Cart';
import toast from 'react-hot-toast'; // ✅ Adicionar import do toast

export default function ProductsPage() {
  const { user } = useAuthStore();
  const { handleLogout } = useAuthActions();
  const { addToCart, items } = useCartStore(); // ✅ Adicionar items aqui também
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await productsService.getProducts();
      setProducts(response.products || []);
    } catch (err: any) {
      setError('Erro ao carregar produtos');
      console.error('Erro:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  // ✅ Função atualizada com toast
  const handleAddToCart = async (product: Product) => {
    try {
      await addToCart(product, 1);
      toast.success(`${product.name} adicionado ao carrinho!`);
    } catch (error) {
      toast.error('Erro ao adicionar ao carrinho');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Carregando produtos...</div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">Produtos</h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Olá, {user?.name}</span>
              
              {/* ✅ Botão do carrinho com contador */}
              <button
                onClick={() => setShowCart(!showCart)}
                className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 relative"
              >
                🛒 Carrinho
                {items.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">
                    {items.reduce((total, item) => total + item.quantity, 0)}
                  </span>
                )}
              </button>
              
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                Sair
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          <div className="flex gap-8">
            {/* Lista de Produtos */}
            <div className={`${showCart ? 'w-2/3' : 'w-full'}`}>
              <div className="px-4 py-6">
                {products.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">Nenhum produto encontrado</p>
                    <p className="text-gray-400 mt-2">Os produtos aparecerão aqui quando forem cadastrados</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                      <div
                        key={product.id}
                        className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                      >
                        <div className="h-48 bg-gray-200 flex items-center justify-center">
                          {product.image ? (
                            <img
                              src={product.image}
                              alt={product.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <span className="text-gray-400">📷 Sem imagem</span>
                          )}
                        </div>
                        <div className="p-4">
                          <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                            {product.description}
                          </p>
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-green-600">
                              {formatPrice(product.price)}
                            </span>
                            <span className="text-sm text-gray-500">
                              Estoque: {product.stock}
                            </span>
                          </div>
                          <button 
                            onClick={() => handleAddToCart(product)}
                            disabled={product.stock === 0}
                            className={`w-full mt-4 py-2 rounded transition-colors ${
                              product.stock === 0 
                                ? 'bg-gray-400 cursor-not-allowed text-gray-200' 
                                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                            }`}
                          >
                            {product.stock === 0 ? 'Fora de Estoque' : 'Adicionar ao Carrinho'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Carrinho */}
            {showCart && (
              <div className="w-1/3">
                <Cart />
              </div>
            )}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}