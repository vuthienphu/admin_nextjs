// Đây là nơi bạn sẽ ghép API thực tế của mình
// Tôi sẽ tạo các hàm giả định, bạn thay thế bằng API thực tế

export const categoryApi = {
  getAll: async (): Promise<any[]> => {
    const res = await fetch("http://127.0.0.1:8000/api/category");
    if (!res.ok) {
      throw new Error("Failed to fetch categories");
    }
    const data = await res.json();
    return data;
  },
  
  getById: async (id: string): Promise<any> => {
    // Thay bằng API thực: GET /categories/{id}
    return null;
  },
  
  create: async (data: FormData): Promise<any> => {
  const res = await fetch("http://127.0.0.1:8000/api/category", {
      method: "POST",
      body: data,
    });
    if (!res.ok) throw new Error("Failed to create category");
    return await res.json();
  },
  
  update: async (id: number, data: FormData): Promise<any> => {
     const res = await fetch(`http://127.0.0.1:8000/api/category/${id}`, {
      method: "POST",
      body: data,
    });
    if (!res.ok) throw new Error("Failed to update category");
    return await res.json();
  },
  
  delete: async (id: number): Promise<void> => {
   const res = await fetch(`http://127.0.0.1:8000/api/category/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete category");
  }
};

export const productApi = {
  getAll: async (): Promise<any[]> => {
  const res = await fetch("http://127.0.0.1:8000/api/products");
    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }
    const data = await res.json();
    return data;
  },
  
  getById: async (id: string): Promise<any> => {
    // Thay bằng API thực: GET /products/{id}
    return null;
  },
  
  create: async (data: FormData): Promise<any> => {
     const res = await fetch("http://127.0.0.1:8000/api/products", {
      method: "POST",
      body: data,
    });
    if (!res.ok) throw new Error("Failed to create product");
    return await res.json();
  },
  
  update: async (id: number, data: FormData): Promise<any> => {
    const res = await fetch(`http://127.0.0.1:8000/api/products/${id}`, {
      method: "POST",
      body: data,
    });
    if (!res.ok) throw new Error("Failed to update product");
    return await res.json();
  },
  
  delete: async (id: number): Promise<void> => {
  const res = await fetch(`http://127.0.0.1:8000/api/products/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete product");
  }
};