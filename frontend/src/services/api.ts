const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper for making JSON requests
async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (!(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const result = await response.json();

  if (!response.ok) {
    const errorMsg = result.message || 'An error occurred during the request.';
    const errors = result.errors || {};
    throw { message: errorMsg, errors, status: response.status };
  }

  return result as T;
}

// --- TYPES ---

export interface Collection {
  id: number;
  name: string;
  slug: string;
  description?: string;
  cover_image?: string;
  status: 'draft' | 'published' | 'coming_soon';
  created_at?: string;
  updated_at?: string;
}

export interface Collectible {
  id: number;
  collection_id: number;
  name: string;
  slug: string;
  short_description?: string;
  full_story?: string;
  specifications?: Record<string, string>;
  edition_size?: number;
  hero_image?: string;
  gallery_images?: string[];
  featured: boolean;
  status: 'draft' | 'published';
  created_at?: string;
  updated_at?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface ApiErrorResponse {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
}

// --- PUBLIC API SERVICES ---

export const apiService = {
  // Collections
  async getCollections(): Promise<ApiResponse<Collection[]>> {
    return request<ApiResponse<Collection[]>>('/collections');
  },

  async getCollection(slug: string): Promise<ApiResponse<Collection>> {
    return request<ApiResponse<Collection>>(`/collections/${slug}`);
  },

  // Collectibles
  async getCollectibles(filters?: { featured?: boolean; collection?: string }): Promise<ApiResponse<Collectible[]>> {
    let params = new URLSearchParams();
    if (filters?.featured) {
      params.append('featured', 'true');
    }
    if (filters?.collection) {
      params.append('collection', filters.collection);
    }
    const query = params.toString() ? `?${params.toString()}` : '';
    return request<ApiResponse<Collectible[]>>(`/collectibles${query}`);
  },

  async getCollectible(slug: string): Promise<ApiResponse<Collectible>> {
    return request<ApiResponse<Collectible>>(`/collectibles/${slug}`);
  },

  // Forms Submission
  async submitReserveInterest(data: {
    collectible_id: number;
    full_name: string;
    email: string;
    phone?: string;
    country?: string;
    message?: string;
  }): Promise<ApiResponse<any>> {
    return request<ApiResponse<any>>('/reserve-interest', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async subscribeNewsletter(email: string): Promise<ApiResponse<any>> {
    return request<ApiResponse<any>>('/newsletter', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },

  async submitContact(data: {
    name: string;
    email: string;
    subject?: string;
    message: string;
  }): Promise<ApiResponse<any>> {
    return request<ApiResponse<any>>('/contact', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // --- ADMIN API SERVICES ---

  async adminLogin(credentials: { username: string; password: string }): Promise<ApiResponse<{ token: string; user: any }>> {
    return request<ApiResponse<{ token: string; user: any }>>('/admin/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },

  async adminGetCollections(token: string): Promise<ApiResponse<Collection[]>> {
    return request<ApiResponse<Collection[]>>('/admin/collections', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async adminCreateCollection(token: string, data: Partial<Collection>): Promise<ApiResponse<Collection>> {
    return request<ApiResponse<Collection>>('/admin/collections', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async adminUpdateCollection(token: string, id: number, data: Partial<Collection>): Promise<ApiResponse<Collection>> {
    return request<ApiResponse<Collection>>(`/admin/collections/${id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async adminDeleteCollection(token: string, id: number): Promise<ApiResponse<any>> {
    return request<ApiResponse<any>>(`/admin/collections/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async adminGetCollectibles(token: string): Promise<ApiResponse<Collectible[]>> {
    return request<ApiResponse<Collectible[]>>('/admin/collectibles', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async adminCreateCollectible(token: string, data: Partial<Collectible>): Promise<ApiResponse<Collectible>> {
    return request<ApiResponse<Collectible>>('/admin/collectibles', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async adminUpdateCollectible(token: string, id: number, data: Partial<Collectible>): Promise<ApiResponse<Collectible>> {
    return request<ApiResponse<Collectible>>(`/admin/collectibles/${id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async adminDeleteCollectible(token: string, id: number): Promise<ApiResponse<any>> {
    return request<ApiResponse<any>>(`/admin/collectibles/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async adminGetSettings(token: string): Promise<ApiResponse<any>> {
    return request<ApiResponse<any>>('/admin/settings', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async adminUpdateSettings(token: string, data: any): Promise<ApiResponse<any>> {
    return request<ApiResponse<any>>('/admin/settings', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },
};
