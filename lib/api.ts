const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API fetch error:', error);
    throw error;
  }
}

// Posts API
export const postsAPI = {
  getAll: () => fetchAPI('/posts'),
  getById: (id: number) => fetchAPI(`/posts/${id}`),
  create: (data: any) => fetchAPI('/posts', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: any) => fetchAPI(`/posts/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number) => fetchAPI(`/posts/${id}`, { method: 'DELETE' }),
};

// Destinations API
export const destinationsAPI = {
  getAll: () => fetchAPI('/destinations'),
  getById: (id: number) => fetchAPI(`/destinations/${id}`),
  create: (data: any) => fetchAPI('/destinations', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: any) => fetchAPI(`/destinations/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number) => fetchAPI(`/destinations/${id}`, { method: 'DELETE' }),
};

// Tips API
export const tipsAPI = {
  getAll: () => fetchAPI('/tips'),
  getById: (id: number) => fetchAPI(`/tips/${id}`),
  create: (data: any) => fetchAPI('/tips', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: any) => fetchAPI(`/tips/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number) => fetchAPI(`/tips/${id}`, { method: 'DELETE' }),
};

// Categories API
export const categoriesAPI = {
  getAll: () => fetchAPI('/categories'),
  getById: (id: number) => fetchAPI(`/categories/${id}`),
  create: (data: any) => fetchAPI('/categories', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: any) => fetchAPI(`/categories/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number) => fetchAPI(`/categories/${id}`, { method: 'DELETE' }),
};

// Products API
export const productsAPI = {
  getAll: () => fetchAPI('/products'),
  getById: (id: number) => fetchAPI(`/products/${id}`),
  create: (data: any) => fetchAPI('/products', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: any) => fetchAPI(`/products/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number) => fetchAPI(`/products/${id}`, { method: 'DELETE' }),
};

// Testimonials API
export const testimonialsAPI = {
  getAll: () => fetchAPI('/testimonials'),
  getById: (id: number) => fetchAPI(`/testimonials/${id}`),
  create: (data: any) => fetchAPI('/testimonials', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: any) => fetchAPI(`/testimonials/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number) => fetchAPI(`/testimonials/${id}`, { method: 'DELETE' }),
};

// Subscribers API
export const subscribersAPI = {
  getAll: () => fetchAPI('/subscribers'),
  getCount: () => fetchAPI('/subscribers/count'),
  delete: (email: string) => fetchAPI(`/subscribers/${email}`, { method: 'DELETE' }),
};

// Contacts API
export const contactsAPI = {
  getAll: () => fetchAPI('/contacts'),
  getById: (id: number) => fetchAPI(`/contacts/${id}`),
  delete: (id: number) => fetchAPI(`/contacts/${id}`, { method: 'DELETE' }),
};

// Gallery API
export const galleryAPI = {
  getAll: () => fetchAPI('/gallery'),
  getById: (id: number) => fetchAPI(`/gallery/${id}`),
  create: (data: any) => fetchAPI('/gallery', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: any) => fetchAPI(`/gallery/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number) => fetchAPI(`/gallery/${id}`, { method: 'DELETE' }),
};

// Social Stats API
export const socialAPI = {
  getAll: () => fetchAPI('/social'),
  getByPlatform: (platform: string) => fetchAPI(`/social/${platform}`),
  create: (data: any) => fetchAPI('/social', { method: 'POST', body: JSON.stringify(data) }),
  update: (platform: string, data: any) => fetchAPI(`/social/${platform}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (platform: string) => fetchAPI(`/social/${platform}`, { method: 'DELETE' }),
};

// Settings API
export const settingsAPI = {
  getAll: () => fetchAPI('/settings'),
  getByKey: (key: string) => fetchAPI(`/settings/${key}`),
  save: (data: any) => fetchAPI('/settings', { method: 'POST', body: JSON.stringify(data) }),
  update: (key: string, data: any) => fetchAPI(`/settings/${key}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (key: string) => fetchAPI(`/settings/${key}`, { method: 'DELETE' }),
};
