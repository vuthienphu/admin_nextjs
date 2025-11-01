'use client';

import React, { useState, useEffect } from 'react';
import { Product } from '@/types/product';
import { Category } from '@/types/category';
import { categoryApi } from '@/lib/api';

interface ProductViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
}

export const ProductViewModal: React.FC<ProductViewModalProps> = ({
  isOpen,
  onClose,
  product,
}) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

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

  const getCategoryName = (categoryId: number): string => {
    const category = categories.find((c) => c.id === categoryId);
    return category ? category.name : 'Không xác định';
  };

  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-3xl p-6 relative max-h-[90vh] overflow-y-auto">
        {/* Nút đóng */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-2xl"
        >
          ×
        </button>

        {/* Tiêu đề */}
        <h2 className="text-2xl font-bold mb-5 text-gray-800 text-center">
          Chi tiết sản phẩm
        </h2>

        {/* Ảnh sản phẩm */}
        <div className="flex justify-center mb-6">
          <img
            src={product.image_path}
            alt={product.name}
            className="w-60 h-60 object-cover rounded-lg border shadow"
          />
        </div>

        {/* Thông tin chi tiết */}
        <div className="grid grid-cols-2 gap-4 divide-y sm:divide-y-0">
          <div className="space-y-2">
            <InfoItem label="ID" value={product.id} />
            <InfoItem label="Tên sản phẩm" value={product.name} />
            <InfoItem label="Mô tả" value={product.description} />
            <InfoItem label="Size" value={product.size} />
            <InfoItem label="Giá gốc" value={`${product.original_price}$`} />
          </div>

          <div className="space-y-2">
            <InfoItem label="Giảm giá" value={`${product.discount_percent}%`} />
            <InfoItem label="Số lượng" value={product.quantity} />
            <InfoItem
              label="Danh mục"
              value={getCategoryName(product.category_id)}
            />
            <InfoItem
              label="Ngày tạo"
              value={new Date(product.created_at).toLocaleString('vi-VN')}
            />
            <InfoItem
              label="Cập nhật lần cuối"
              value={new Date(product.updated_at).toLocaleString('vi-VN')}
            />
          </div>
        </div>

        {/* Nút đóng */}
        <div className="mt-8 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-md transition"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};

// 🧩 Component con hiển thị từng dòng thông tin
const InfoItem: React.FC<{ label: string; value: React.ReactNode }> = ({
  label,
  value,
}) => (
  <div>
    <p className="text-gray-500 text-sm">{label}:</p>
    <p className="font-semibold text-gray-800 break-words">{value}</p>
  </div>
);
