export interface DashboardStats {
  totalCategories: number;
  totalProducts: number;
  activeProducts: number;
  inactiveProducts: number;
  lowStockProducts: number;
  totalRevenue: number;
}

export interface RecentItem {
  id: string;
  name: string;
  type: 'product' | 'category';
  image?: string;
  status: 'active' | 'inactive';
  createdAt: string;
}