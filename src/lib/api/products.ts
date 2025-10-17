import { Product, Category, ProductFormData } from "@/types";

const API_BASE_URL = "https://api.bitechx.com";

const getAuthHeaders = () => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};

export const authAPI = {
  async login(email: string): Promise<{ token: string }> {
    const response = await fetch(`${API_BASE_URL}/auth`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) throw new Error("Login failed");
    return response.json();
  },
};

export const productAPI = {
  async getProducts(
    offset: number = 0,
    limit: number = 10,
    categoryId?: string
  ): Promise<Product[]> {
    const queryParams = new URLSearchParams({
      offset: offset.toString(),
      limit: limit.toString(),
      ...(categoryId && { categoryId }),
    });

    const response = await fetch(`${API_BASE_URL}/products?${queryParams}`, {
      headers: getAuthHeaders(),
    });

    if (!response.ok) throw new Error("Failed to fetch products");
    return response.json();
  },

  async getProductBySlug(slug: string): Promise<Product> {
    const response = await fetch(`${API_BASE_URL}/products/${slug}`, {
      headers: getAuthHeaders(),
    });

    if (!response.ok) throw new Error("Failed to fetch product");
    return response.json();
  },

  async searchProducts(searchedText: string): Promise<Product[]> {
    const response = await fetch(
      `${API_BASE_URL}/products/search?searchedText=${encodeURIComponent(
        searchedText
      )}`,
      {
        headers: getAuthHeaders(),
      }
    );

    if (!response.ok) throw new Error("Failed to search products");
    return response.json();
  },

  async createProduct(productData: ProductFormData): Promise<Product> {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(productData),
    });

    if (!response.ok) throw new Error("Failed to create product");
    return response.json();
  },

  async updateProduct(
    id: string,
    productData: Partial<ProductFormData>
  ): Promise<Product> {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(productData),
    });

    if (!response.ok) throw new Error("Failed to update product");
    return response.json();
  },

  async deleteProduct(id: string): Promise<{ id: string }> {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });

    if (!response.ok) throw new Error("Failed to delete product");
    return response.json();
  },
};

export const categoryAPI = {
  async getCategories(
    offset: number = 0,
    limit: number = 50
  ): Promise<Category[]> {
    const queryParams = new URLSearchParams({
      offset: offset.toString(),
      limit: limit.toString(),
    });

    const response = await fetch(`${API_BASE_URL}/categories?${queryParams}`, {
      headers: getAuthHeaders(),
    });

    if (!response.ok) throw new Error("Failed to fetch categories");
    return response.json();
  },

  async searchCategories(searchedText: string): Promise<Category[]> {
    const response = await fetch(
      `${API_BASE_URL}/categories/search?searchedText=${encodeURIComponent(
        searchedText
      )}`,
      {
        headers: getAuthHeaders(),
      }
    );

    if (!response.ok) throw new Error("Failed to search categories");
    return response.json();
  },
};
