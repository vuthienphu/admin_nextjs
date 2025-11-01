'use client';

import React, { useState, useEffect } from 'react';
import { Category } from '@/types/category';
import { CategoryTable } from './CategoryTable';
import { CategoryForm } from './CategoryForm';
import { CategoryViewModal } from './CategoryViewModal';
import { Button } from '@/components/ui/Button';
import { categoryApi } from '@/lib/api';
import { ConfirmDeleteModal } from '@/components/ui/ConfirmDeleteModal';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
const [isConfirmOpen, setIsConfirmOpen] = useState(false);
const [deleteId, setDeleteId] = useState<number | null>(null);


  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const data = await categoryApi.getAll();
      setCategories(data);
    } catch (error) {
      console.error('Error loading categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingCategory(null);
    setIsFormOpen(true);
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setIsFormOpen(true);
  };

  const handleDelete = (id: number) => {
  setDeleteId(id);
  setIsConfirmOpen(true);
};

const confirmDelete = async () => {
  if (deleteId == null) return;
  try {
    await categoryApi.delete(deleteId);
    await loadCategories();
  } catch (error) {
    console.error('Error deleting category:', error);
  } finally {
    setIsConfirmOpen(false);
  }
};

  // ✅ Khi bấm nút "Xem"
  const handleView = (category: Category) => {
    setSelectedCategory(category);
    setIsViewOpen(true);
  };

  const handleSubmit = async (formData: FormData) => {
    try {
      setIsSubmitting(true);
      if (editingCategory) {
        await categoryApi.update(editingCategory.id, formData);
      } else {
        await categoryApi.create(formData);
      }
      await loadCategories();
    } catch (error) {
      console.error('Error submitting category:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64">Đang tải...</div>;
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Quản lý Danh mục</h1>
        <Button onClick={handleCreate}>Thêm Danh mục</Button>
      </div>

      <CategoryTable
        categories={categories}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onView={handleView}
      />

      {/* Form thêm/sửa danh mục */}
      <CategoryForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingCategory}
        isSubmitting={isSubmitting}
      />

      {/* ✅ Popup xem chi tiết danh mục */}
      <CategoryViewModal
        isOpen={isViewOpen}
        onClose={() => setIsViewOpen(false)}
        category={selectedCategory}
      />

      <ConfirmDeleteModal
  isOpen={isConfirmOpen}
  onConfirm={confirmDelete}
  onCancel={() => setIsConfirmOpen(false)}
/>
    </div>
  );
}
