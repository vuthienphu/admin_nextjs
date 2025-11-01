'use client';

import React, { useState, useEffect } from 'react';
import { validateCategory } from '@/utils/validation';
import { Category } from '@/types/category';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

interface CategoryFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: FormData) => Promise<void>;
  initialData?: Category | null;
  isSubmitting: boolean;
}

export const CategoryForm: React.FC<CategoryFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  isSubmitting
}) => {
  const [previewImage, setPreviewImage] = useState<string>('');
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    description: initialData?.description || '',
    image: null as File | null,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

useEffect(() => {
  if (!isOpen) return;

  // Dùng hàm tạm để đảm bảo React không cảnh báo
  const updateState = () => {
    if (initialData) {
      setFormData(prev => {
        if (
          prev.name !== (initialData.name || '') ||
          prev.description !== (initialData.description || '')
        ) {
          return {
            name: initialData.name || '',
            description: initialData.description || '',
            image: null,
          };
        }
        return prev;
      });

      if (initialData.image_path) {
        setPreviewImage(initialData.image_path);
      }
    } else {
      setFormData(prev => {
        if (prev.name || prev.description || prev.image) {
          return { name: '', description: '', image: null };
        }
        return prev;
      });
      setPreviewImage('');
    }

    // Reset errors & touched
    setErrors({});
    setTouched({});
  };

  // Trì hoãn 1 tick để tránh setState đồng bộ trong effect
  const timer = setTimeout(updateState, 0);
  return () => clearTimeout(timer);
}, [initialData, isOpen]);



  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    
    // Validate single field
    const validation = validateCategory(formData);
    if (validation.errors[field]) {
      setErrors(prev => ({ ...prev, [field]: validation.errors[field] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const validation = validateCategory(formData, !!initialData);
    setErrors(validation.errors);
    
    // Mark all fields as touched
    setTouched({
      name: true,
      description: true,
      image: true,
    });

    if (!validation.isValid) {
      return;
    }

    const submitFormData = new FormData();
    submitFormData.append('name', formData.name);
    submitFormData.append('description', formData.description);
    if (formData.image) {
      submitFormData.append('image', formData.image);
    }

    await onSubmit(submitFormData);
    
    // Reset form only if not editing
    if (!initialData) {
      setFormData({
        name: '',
        description: '',
        image: null,
      });
      setPreviewImage('');
    }
    setErrors({});
    setTouched({});
    onClose();
  };

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    if (file) {
      handleInputChange('image', file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
      
      // Clear image error if file is selected
      if (errors.image) {
        setErrors(prev => ({ ...prev, image: '' }));
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-md mx-4">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-semibold">
            {initialData ? 'Cập nhật Danh mục' : 'Thêm Danh mục Mới'}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <Input
            label="Tên danh mục"
            name="name"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            error={touched.name ? errors.name : ''}
          />

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mô tả
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              onBlur={() => handleBlur('description')}
              rows={3}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
                touched.description && errors.description 
                  ? 'border-red-500' 
                  : 'border-gray-300'
              }`}
            />
            {touched.description && errors.description && (
              <p className="mt-1 text-sm text-red-600">{errors.description}</p>
            )}
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ảnh
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
            {touched.image && errors.image && (
              <p className="mt-1 text-sm text-red-600">{errors.image}</p>
            )}
            {previewImage && (
              <div className="mt-2">
                <img 
                  src={previewImage} 
                  alt="Preview" 
                  className="w-32 h-32 object-cover rounded"
                />
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-3">
            <Button type="button" variant="secondary" onClick={onClose}>
              Hủy
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Đang xử lý...' : initialData ? 'Cập nhật' : 'Thêm mới'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};