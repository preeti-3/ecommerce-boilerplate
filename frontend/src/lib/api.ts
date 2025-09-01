import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid, redirect to login
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/auth/login'
    }
    return Promise.reject(error)
  }
)

export const auth = {
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password })
    return response.data
  },

  signup: async (userData: {
    email: string
    password: string
    firstName: string
    lastName: string
  }) => {
    const response = await api.post('/auth/signup', userData)
    return response.data
  },

  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },
}

export const products = {
  getAll: async (params?: any) => {
    const response = await api.get('/products', { params })
    return response.data
  },

  getFeatured: async () => {
    const response = await api.get('/products/featured')
    return response.data
  },

  getByCategory: async (categoryId: string, params?: any) => {
    const response = await api.get(`/products/category/${categoryId}`, { params })
    return response.data
  },

  getBySlug: async (slug: string) => {
    const response = await api.get(`/products/${slug}`)
    return response.data
  },

  getCategories: async () => {
    const response = await api.get('/products/categories')
    return response.data
  },

  // Admin CRUD operations
  create: async (productData: any) => {
    const response = await api.post('/products', productData)
    return response.data
  },

  update: async (id: string, productData: any) => {
    const response = await api.put(`/products/${id}`, productData)
    return response.data
  },

  delete: async (id: string) => {
    const response = await api.delete(`/products/${id}`)
    return response.data
  },
}

export const cart = {
  get: async () => {
    const response = await api.get('/cart')
    return response.data
  },

  addItem: async (productId: string, quantity: number) => {
    const response = await api.post('/cart/add', { productId, quantity })
    return response.data
  },

  updateItem: async (itemId: string, quantity: number) => {
    const response = await api.put(`/cart/${itemId}`, { quantity })
    return response.data
  },

  removeItem: async (itemId: string) => {
    const response = await api.delete(`/cart/${itemId}`)
    return response.data
  },

  clear: async () => {
    const response = await api.delete('/cart')
    return response.data
  },
}

export const orders = {
  create: async (orderData: any) => {
    const response = await api.post('/orders', orderData)
    return response.data
  },

  getAll: async () => {
    const response = await api.get('/orders')
    return response.data
  },

  getById: async (id: string) => {
    const response = await api.get(`/orders/${id}`)
    return response.data
  },
}

export const payments = {
  createIntent: async (orderId: string, amount: number) => {
    const response = await api.post('/payments/create-intent', { orderId, amount })
    return response.data
  },

  confirm: async (paymentIntentId: string) => {
    const response = await api.post(`/payments/confirm/${paymentIntentId}`)
    return response.data
  },
}

// Main API object for easy imports
export { api as default }
export const apiClient = {
  auth,
  products,
  cart,
  orders,
  payments
}
