'use client';

import React, { useState, useEffect } from 'react';
import { Product } from '@/types/product';
import { Category } from '@/types/category';
import { ProductTable } from './ProductTable';
import { ProductForm } from './ProductForm';
import { Button } from '@/components/ui/Button';
import { productApi, categoryApi } from '@/lib/api';
import { ProductViewModal } from './ProductViewModal'; 
import { ConfirmDeleteModal } from '@/components/ui/ConfirmDeleteModal';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isViewOpen, setIsViewOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
const [isConfirmOpen, setIsConfirmOpen] = useState(false);
const [deleteId, setDeleteId] = useState<number | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [productsData, categoriesData] = await Promise.all([
        productApi.getAll(),
        categoryApi.getAll()
      ]);
      setProducts(productsData);
      setCategories(categoriesData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };


  const handleCreate = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

   const handleDelete = (id: number) => {
    setDeleteId(id);
    setIsConfirmOpen(true);
  };
  
  const confirmDelete = async () => {
    if (deleteId == null) return;
    try {
      await productApi.delete(deleteId);
      await loadData();
    } catch (error) {
      console.error('Error deleting category:', error);
    } finally {
      setIsConfirmOpen(false);
    }
  };

  const handleView = (product: Product) => {
    setSelectedProduct(product);
    setIsViewOpen(true); 
  };

  const handleSubmit = async (formData: FormData) => {
    try {
      setIsSubmitting(true);
      if (editingProduct) {
        await productApi.update(editingProduct.id, formData);
      } else {
        await productApi.create(formData);
      }
      await loadData();
    } catch (error) {
      console.error('Error submitting product:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg">Đang tải...</div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Quản lý Sản phẩm</h1>
        <Button onClick={handleCreate}>
          Thêm Sản phẩm
        </Button>
      </div>

      {products.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <div className="text-gray-500 text-lg mb-4">
            Chưa có sản phẩm nào
          </div>
          <Button onClick={handleCreate}>
            Thêm sản phẩm đầu tiên
          </Button>
        </div>
      ) : (
        <ProductTable
          products={products}
          categories={categories}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onView={handleView}
        />
      )}

      <ProductForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingProduct}
        categories={categories}
        isSubmitting={isSubmitting}
      />

      <ProductViewModal
  isOpen={isViewOpen}
  onClose={() => setIsViewOpen(false)}
  product={selectedProduct}
/>

  <ConfirmDeleteModal
  isOpen={isConfirmOpen}
  onConfirm={confirmDelete}
  onCancel={() => setIsConfirmOpen(false)}
/>
    </div>
  );
}