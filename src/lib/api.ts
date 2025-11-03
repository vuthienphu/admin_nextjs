import { isTokenExpired, decodeJWT } from '@/utils/jwt';

const API_BASE = 'http://127.0.0.1:8000/api';

// Lấy token từ sessionStorage
const getToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return sessionStorage.getItem('access_token');
  }
  return null;
};

// Hàm gọi refresh token ở backend
export const refreshAccessToken = async (): Promise<string | null> => {
  const token = getToken();
  if (!token) return null;

  try {
    const response = await fetch(`${API_BASE}/refreshToken`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      console.error('Refresh token failed');
      return null;
    }

    const data = await response.json();
    if (data.access_token) {
      sessionStorage.setItem('access_token', data.access_token);
      return data.access_token;
    }

    return null;
  } catch (error) {
    console.error('Error refreshing token:', error);
    return null;
  }
};

// fetchWithAuth tự động refresh token nếu sắp hết hạn
const fetchWithAuth = async (url: string, options: RequestInit = {}) => {
  let token = getToken();
  
  if (!token) {
    console.log('No token found');
    window.location.href = '/';
    throw new Error('No authentication token');
  }

  // Tự refresh nếu token còn dưới 1 phút
  const decoded = decodeJWT(token);
  const now = Date.now() / 1000;
  if (decoded?.exp && decoded.exp - now < 60) { // < 60 giây
    const newToken = await refreshAccessToken();
    if (newToken) {
      token = newToken;
    } else {
      // Nếu refresh thất bại → logout
      sessionStorage.removeItem('access_token');
      sessionStorage.removeItem('user');
      window.location.href = '/';
      throw new Error('Token expired and refresh failed');
    }
  }

  // Kiểm tra role admin
  if (decoded && decoded.role !== 'admin') {
    console.log('User is not admin, redirecting to login');
    sessionStorage.removeItem('access_token');
    sessionStorage.removeItem('user');
    window.location.href = '/';
    throw new Error('User is not admin');
  }

  const headers: Record<string, string> = {
    'Accept': 'application/json',
    'Authorization': `Bearer ${token}`,
  };

  if (options.headers) {
    Object.assign(headers, options.headers);
  }

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(`${API_BASE}${url}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    sessionStorage.removeItem('access_token');
    sessionStorage.removeItem('user');
    window.location.href = '/';
    throw new Error('Unauthorized');
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
  }

  return response.json();
};

// API functions
export const categoryApi = {
  getAll: async (): Promise<any[]> => fetchWithAuth('/category'),
  getById: async (id: string): Promise<any> => fetchWithAuth(`/category/${id}`),
  create: async (data: FormData): Promise<any> => fetchWithAuth('/category', { method: 'POST', body: data }),
  update: async (id: number, data: FormData): Promise<any> => fetchWithAuth(`/category/${id}`, { method: 'POST', body: data }),
  delete: async (id: number): Promise<void> => fetchWithAuth(`/category/${id}`, { method: 'DELETE' }),
};

export const productApi = {
  getAll: async (): Promise<any[]> => fetchWithAuth('/products'),
  getById: async (id: string): Promise<any> => fetchWithAuth(`/products/${id}`),
  create: async (data: FormData): Promise<any> => fetchWithAuth('/products', { method: 'POST', body: data }),
  update: async (id: number, data: FormData): Promise<any> => fetchWithAuth(`/products/${id}`, { method: 'POST', body: data }),
  delete: async (id: number): Promise<void> => fetchWithAuth(`/products/${id}`, { method: 'DELETE' }),
};
