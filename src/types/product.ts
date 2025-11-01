export interface Product {
  id: number;
  name: string;
  description: string;
  size:string;
  original_price: number;
  category_id: number;
  discount_percent: number;
  image_path: string;
  quantity: number;
  countRate: number
 created_at: string;
  updated_at: string;
}

export interface ProductFormData {
  name: string;
  description: string;
   size:string;
  original_price: number;
  discount_percent: number;
  quantity: number;
  category_id: number;
  image: File;
}