'use client';

import React, { useState, useEffect } from 'react';
import { validateProduct } from '@/utils/validation';
import { Product } from '@/types/product';
import { Category } from '@/types/category';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

interface ProductFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: FormData) => Promise<void>;
  initialData?: Product | null;
  categories: Category[];
  isSubmitting: boolean;
}

const sizes = ['S','M','L','XL','XXL'];

export const ProductForm: React.FC<ProductFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  categories,
  isSubmitting
}) => {
  const [previewImage, setPreviewImage] = useState<string>('');
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    description: initialData?.description || '',
    size: initialData?.size || '',
     original_price: Number(initialData?.original_price) || 0,
  discount_percent: Number(initialData?.discount_percent) || 0,
  category_id: Number(initialData?.category_id) || 0, // ✅ kiểu số
  image: null as File | null,
  quantity: Number(initialData?.quantity) || 0,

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
            prev.description !== (initialData.description || '')||
           prev.size !== (initialData.size || '')||
          prev.original_price !== Number(initialData.original_price || 0) ||
          prev.category_id !== Number(initialData.category_id || 0) ||
          prev.discount_percent !== Number(initialData.discount_percent || 0) ||
          prev.quantity !== Number(initialData.quantity || 0)
          ) {
            return {
              name: initialData.name || '',
              description: initialData.description || '',
              size:initialData.size||'',
              original_price: Number(initialData.original_price || 0),
            discount_percent: Number(initialData.discount_percent || 0),
            category_id: Number(initialData.category_id || 0),
            quantity: Number(initialData.quantity || 0),
              image:null

            };
          }
          return prev;
        });
  
        if (initialData.image_path) {
          setPreviewImage(initialData.image_path);
        }
      } else {
        setFormData(prev => {
          if (prev.name || 
            prev.description || 
            prev.image ||
            prev.original_price||
            prev.discount_percent||
            prev.size||
            prev.quantity||
            prev.category_id) {
            return { name: '', 
              description: '',
              image: null, 
              original_price:0, 
              discount_percent:0, 
              size:'', 
              quantity:0, 
              category_id:0 };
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
    const numericFields = ['original_price', 'discount_percent', 'quantity','category_id'];
 const newValue =
  numericFields.includes(field) && value !== ''
    ? Number(value)
    : value;
   setFormData(prev => ({ ...prev, [field]: newValue }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    } // Nếu là số → loại bỏ số 0 ở đầu
  if (numericFields.includes(field)) {
    // Giữ rỗng nếu người dùng xóa hết
    if (value === '') {
      setFormData(prev => ({ ...prev, [field]: '' }));
    } else {
      // Loại bỏ số 0 ở đầu, nhưng vẫn giữ '0' nếu giá trị là 0
      const cleanedValue = value.toString().replace(/^0+(?=\d)/, '');
      setFormData(prev => ({ ...prev, [field]: Number(cleanedValue) }));
    }
  } else {
    setFormData(prev => ({ ...prev, [field]: value }));
  }

  // Clear error khi người dùng gõ lại
  if (errors[field]) {
    setErrors(prev => ({ ...prev, [field]: '' }));
  }
  };

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    
    // Validate single field
    const validation = validateProduct(formData, );
    if (validation.errors[field]) {
      setErrors(prev => ({ ...prev, [field]: validation.errors[field]}));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const validation = validateProduct(formData,!!initialData);
    setErrors(validation.errors);
    
    // Mark all fields as touched
    setTouched({
      name: true,
      description: true,
      original_price: true,
      category_id: true,
      image: true,
      discount_percent:true,
      quantity: true,
      size: true
    });

    if (!validation.isValid) {
      return;
    }

    const submitFormData = new FormData();
    submitFormData.append('name', formData.name);
    submitFormData.append('description', formData.description);
     submitFormData.append('size', formData.size);
 submitFormData.append('original_price', formData.original_price.toString());
  submitFormData.append('discount_percent', formData.discount_percent.toString());
  submitFormData.append('quantity', formData.quantity.toString());
  submitFormData.append('category_id', formData.category_id.toString());
    
    if (formData.image) {
      submitFormData.append('image', formData.image);
    }
    await onSubmit(submitFormData);
    
    // Reset form only if not editing
    if (!initialData) {
      setFormData({
        name: '',
        description: '',
      size:'',
        original_price: 0,
        category_id: 0,
        image: null,
        quantity: 0,
        discount_percent:0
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
      <div className="bg-white rounded-lg w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-semibold">
            {initialData ? 'Cập nhật Sản phẩm' : 'Thêm Sản phẩm Mới'}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <Input
            label="Tên sản phẩm"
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

          <div className="grid grid-cols-2 gap-4 mb-4">
           <Input
  label="Giá gốc"
  name="original_price"
  type="number"
  value={formData.original_price}
  onFocus={(e) => {
    // Nếu mặc định là 0 → xóa 0 khi người dùng bắt đầu nhập
    if (e.target.value === '0') {
      e.target.value = '';
    }
  }}
  onBlur={(e) => {
    // Nếu người dùng xóa hết → trả lại 0
    if (e.target.value === '') {
      handleInputChange('original_price', 0);
    } else {
      handleInputChange('original_price', e.target.value);
    }
    handleBlur('original_price');
  }}
  onChange={(e) => handleInputChange('original_price', e.target.value)}
  error={touched.original_price ? errors.original_price : ''}
/>


<Input
  label="Số lượng"
  name="quantity"
  type="number"
  value={formData.quantity}
  onFocus={(e) => {
    if (e.target.value === '0') e.target.value = '';
  }}
  onBlur={(e) => {
    if (e.target.value === '') {
      handleInputChange('quantity', 0);
    } else {
      handleInputChange('quantity', e.target.value);
    }
    handleBlur('quantity');
  }}
  onChange={(e) => handleInputChange('quantity', e.target.value)}
  error={touched.quantity ? errors.quantity : ''}
/>

<Input
  label="Giảm giá"
  name="discount_percent"
  type="number"
  value={formData.discount_percent}
  onFocus={(e) => {
    if (e.target.value === '0') e.target.value = '';
  }}
  onBlur={(e) => {
    if (e.target.value === '') {
      handleInputChange('discount_percent', 0);
    } else {
      handleInputChange('discount_percent', e.target.value);
    }
    handleBlur('discount_percent');
  }}
  onChange={(e) => handleInputChange('discount_percent', e.target.value)}
  error={touched.discount_percent ? errors.discount_percent : ''}
/>


          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Danh mục
            </label>
            <select
  name="category_id"
  value={formData.category_id}
  onChange={(e) => handleInputChange('category_id', Number(e.target.value))} // ✅ ép kiểu số
  onBlur={() => handleBlur('category_id')}
  className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
    touched.category_id && errors.category_id
      ? 'border-red-500'
      : 'border-gray-300'
  }`}
>
  <option value={0}>Chọn danh mục</option> {/* ✅ đổi từ "" thành 0 */}
  {categories.map((category) => (
    <option key={category.id} value={category.id}>
      {category.name}
    </option>
  ))}
</select>
            {touched.category_id && errors.category_id && (
              <p className="mt-1 text-sm text-red-600">{errors.category_id}</p>
            )}
          </div>

         <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Size
            </label>
            <select
              name="size"
              value={formData.size}
              onChange={(e) => handleInputChange('size', e.target.value)}
              onBlur={() => handleBlur('size')}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
                touched.size && errors.size
                  ? 'border-red-500' 
                  : 'border-gray-300'
              }`}
            >
              <option value="">Chọn kích cỡ</option>
              {sizes.map((size,index) => (
                <option key={index} value={size}>
                  {size}
                </option>
              ))}
            </select>
            {touched.size && errors.size && (
              <p className="mt-1 text-sm text-red-600">{errors.size}</p>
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