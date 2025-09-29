'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Product } from '@/lib/types/api';

interface EditProductModalProps {
  product: Product;
  onClose: () => void;
  onSubmit: (productId: number, data: FormData) => void;
}

interface ProductFormData {
  name: string;
  description: string;
  price: number;
  stock: number;
  image?: File;
}

export function EditProductModal({ product, onClose, onSubmit }: EditProductModalProps) {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ProductFormData>();

  // Preencher formulário com dados atuais do produto
  useEffect(() => {
    reset({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
    });
  }, [product, reset]);

  const handleFormSubmit = async (data: ProductFormData) => {
  setLoading(true);
  
  const formData = new FormData();
  formData.append('name', data.name);
  formData.append('description', data.description);
  formData.append('price', data.price.toString());
  formData.append('stock', data.stock.toString());
  
  // ✅ CORREÇÃO: Verificar se há arquivo antes de adicionar
  if (data.image && data.image[0]) {
    formData.append('image', data.image[0]);
  } else {
    // ✅ Adicionar campo vazio para evitar erro na API
    formData.append('image', '');
  }

  await onSubmit(product.id, formData);
  setLoading(false);
    };  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Editar Produto</h2>
        
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Nome</label>
            <input
              {...register('name', { required: 'Nome é obrigatório' })}
              type="text"
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
              placeholder="Nome do produto"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Descrição</label>
            <textarea
              {...register('description', { required: 'Descrição é obrigatória' })}
              rows={3}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
              placeholder="Descrição do produto"
            />
            {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Preço</label>
              <input
                {...register('price', { 
                  required: 'Preço é obrigatório',
                  min: { value: 0.01, message: 'Preço deve ser maior que 0' }
                })}
                type="number"
                step="0.01"
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
                placeholder="0.00"
              />
              {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Estoque</label>
              <input
                {...register('stock', { 
                  required: 'Estoque é obrigatório',
                  min: { value: 0, message: 'Estoque não pode ser negativo' }
                })}
                type="number"
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
                placeholder="0"
              />
              {errors.stock && <p className="text-red-500 text-sm mt-1">{errors.stock.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Imagem (opcional)
              {product.image && (
                <span className="text-sm text-gray-500 ml-2">
                  Imagem atual: {product.image.split('/').pop()}
                </span>
              )}
            </label>
            <input
              {...register('image')}
              type="file"
              accept="image/*"
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-gray-900 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50"
            >
              {loading ? 'Atualizando...' : 'Atualizar Produto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}