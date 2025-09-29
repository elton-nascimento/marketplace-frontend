'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/auth/ProtectedRoute'; // ✅ Adicionar import
import { useAuthStore } from '@/store/authStore';
import { useAuthActions } from '@/hooks/useAuth';
import { productsService } from '@/lib/api/services';
import { Product } from '@/lib/types/api';
import { CreateProductModal } from '@/components/products/CreateProductModal';
import { EditProductModal } from '@/components/products/EditProductModal';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function AdminPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const { handleLogout } = useAuthActions();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Verificação mais robusta de acesso ADMIN
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    
    if (user && user.role !== 'ADMIN') {
      toast.error('Acesso restrito para administradores');
      router.push('/');
      return;
    }
    
    loadProducts();
  }, [user, isAuthenticated, router]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await productsService.getProducts();
      setProducts(response.products || []);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Erro ao carregar produtos';
      toast.error(errorMessage);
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

  const handleCreateProduct = async (productData: any) => {
  try {
    console.log('📦 Enviando dados do produto:', productData);
    
    const response = await productsService.createProduct(productData);
    console.log('✅ Produto criado com sucesso:', response);
    
    toast.success('Produto criado com sucesso!');
    setShowCreateModal(false);
    loadProducts();
  } catch (error: any) {
    console.error('❌ Erro ao criar produto:', error);
    console.error('❌ Resposta do erro:', error.response);
    
    const errorMessage = error.response?.data?.message || 'Erro ao criar produto';
    const errorDetails = error.response?.data?.error || '';
    
    toast.error(`${errorMessage} ${errorDetails ? `- ${errorDetails}` : ''}`);
  }
};
    // No Admin Page, criar uma versão alternativa:
const handleCreateProductJson = async (productData: any) => {
  try {
    // Extrair dados e enviar como JSON
    const product = {
      name: productData.get('name') as string,
      description: productData.get('description') as string,
      price: parseFloat(productData.get('price') as string),
      stock: parseInt(productData.get('stock') as string),
      // image é opcional
    };
    
    // Se quiser tentar a API novamente:
    const response = await fetch('http://localhost:3000/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
      },
      body: JSON.stringify(product)
    });
    
    if (response.ok) {
      toast.success('Produto criado com sucesso!');
      setShowCreateModal(false);
      loadProducts();
    } else {
      throw new Error('Erro na API');
    }
    
  } catch (error: any) {
    console.error('Erro API, usando store local:', error);
    // Fallback para store local
    addProduct(product);
    toast.success('Produto criado localmente!');
    setShowCreateModal(false);
  }
};
  const handleUpdateProduct = async (productId: number, productData: any) => {
    try {
      await productsService.updateProduct(productId, productData);
      toast.success('Produto atualizado com sucesso!');
      setEditingProduct(null);
      loadProducts();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Erro ao atualizar produto';
      toast.error(errorMessage);
    }
  };

  const handleDeleteProduct = async (productId: number) => {
    if (!confirm('Tem certeza que deseja excluir este produto?')) return;
    
    try {
      await productsService.deleteProduct(productId);
      toast.success('Produto excluído com sucesso!');
      loadProducts();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Erro ao excluir produto';
      toast.error(errorMessage);
    }
  };

  // Se não for ADMIN, mostrar mensagem
  if (!isAuthenticated || user?.role !== 'ADMIN') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg text-red-600 mb-4">Acesso não autorizado</div>
          <Link href="/" className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
            Voltar à Loja
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Carregando...</div>
      </div>
    );
  }

  return (
    <ProtectedRoute> {/* ✅ Agora está importado */}
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <h1 className="text-3xl font-bold text-gray-900">Painel Administrativo</h1>
              <button
                onClick={() => router.push('/')}
                className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
              >
                ← Voltar à Loja
              </button>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Admin: {user?.name}</span>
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
          <div className="px-4 py-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Gerenciar Produtos</h2>
              <button
                onClick={() => setShowCreateModal(true)}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                + Criar Produto
              </button>
            </div>

            {products.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">Nenhum produto cadastrado</p>
                <p className="text-gray-400 mt-2">Clique em "Criar Produto" para começar</p>
              </div>
            ) : (
              <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <ul className="divide-y divide-gray-200">
                  {products.map((product) => (
                    <li key={product.id}>
                      <div className="px-4 py-4 flex items-center justify-between hover:bg-gray-50">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-16 w-16 bg-gray-200 rounded flex items-center justify-center">
                            {product.image ? (
                              <img
                                src={product.image}
                                alt={product.name}
                                className="h-16 w-16 object-cover rounded"
                              />
                            ) : (
                              <span className="text-gray-400 text-xs">Sem imagem</span>
                            )}
                          </div>
                          <div className="ml-4">
                            <h3 className="text-lg font-medium text-gray-900">{product.name}</h3>
                            <p className="text-sm text-gray-500">{product.description}</p>
                            <div className="flex space-x-4 mt-1">
                              <span className="text-green-600 font-bold">{formatPrice(product.price)}</span>
                              <span className="text-gray-500">Estoque: {product.stock}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => setEditingProduct(product)}
                            className="bg-blue-600 text-white px-3 py-2 rounded hover:bg-blue-700"
                            title="Editar produto"
                          >
                            ✏️ Editar
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700"
                            title="Excluir produto"
                          >
                            🗑️ Excluir
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </main>

        {/* Modais */}
        {showCreateModal && (
          <CreateProductModal 
            onClose={() => setShowCreateModal(false)}
            onSubmit={handleCreateProduct}
          />
        )}

        {editingProduct && (
          <EditProductModal 
            product={editingProduct}
            onClose={() => setEditingProduct(null)}
            onSubmit={handleUpdateProduct}
          />
        )}
      </div>
    </ProtectedRoute>
  );
}