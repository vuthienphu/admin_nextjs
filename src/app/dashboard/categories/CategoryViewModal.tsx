'use client';

import React from 'react';
import { Category } from '@/types/category';

interface CategoryViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: Category | null;
}

export const CategoryViewModal: React.FC<CategoryViewModalProps> = ({
  isOpen,
  onClose,
  category,
}) => {
  if (!isOpen || !category) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
        >
          ×
        </button>

        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
          Chi tiết danh mục
        </h2>

        <div className="space-y-3">
          <div>
            <p className="text-gray-500 text-sm">ID:</p>
            <p className="font-medium">{category.id}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Tên danh mục:</p>
            <p className="font-medium">{category.name}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Mô tả:</p>
            <p className="font-medium">{category.description}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm mb-1">Ảnh:</p>
            <img
              src={category.image_path}
              alt={category.name}
              className="w-40 h-40 object-cover rounded-md border"
            />
          </div>

          <div>
            <p className="text-gray-500 text-sm">Ngày tạo:</p>
            <p className="font-medium">
              {new Date(category.created_at).toLocaleString('vi-VN')}
            </p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Cập nhật lần cuối:</p>
            <p className="font-medium">
              {new Date(category.updated_at).toLocaleString('vi-VN')}
            </p>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-md transition"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
