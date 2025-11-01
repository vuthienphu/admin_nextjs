export interface Category {
  id: number;
  name: string;
  description: string;
  image_path: string;
  created_at:string;
  updated_at: string;
}

export interface CategoryFormData {
  name: string;
  description: string;
  image: File | null;
}