export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: 'ADMIN' | 'CUSTOMER'
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface Category {
  id: string
  name: string
  description?: string
  image?: string
  createdAt: string
  updatedAt: string
  _count?: {
    products: number
  }
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  comparePrice?: number
  images: string[]
  stock: number
  isActive: boolean
  categoryId: string
  createdAt: string
  updatedAt: string
  category: Category
  _count?: {
    reviews: number
  }
}

export interface CartItem {
  id: string
  userId: string
  productId: string
  quantity: number
  createdAt: string
  updatedAt: string
  product: Product
}

export interface Cart {
  items: CartItem[]
  total: number
  itemCount: number
}

export interface Address {
  name: string
  street: string
  apartment?: string
  city: string
  state: string
  zipCode: string
  country: string
  phone: string
}

export interface OrderItem {
  id: string
  orderId: string
  productId: string
  quantity: number
  price: number
  createdAt: string
  product: Product
}

export interface Order {
  id: string
  userId: string
  orderNumber: string
  status: 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED'
  total: number
  subtotal: number
  tax: number
  shipping: number
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED'
  paymentIntent?: string
  shippingAddress: Address
  billingAddress: Address
  notes?: string
  createdAt: string
  updatedAt: string
  orderItems: OrderItem[]
  user: {
    firstName: string
    lastName: string
    email: string
  }
}

export interface Review {
  id: string
  userId: string
  productId: string
  rating: number
  comment?: string
  createdAt: string
  updatedAt: string
  user: {
    firstName: string
    lastName: string
  }
}

export interface AuthResponse {
  access_token: string
  user: {
    id: string
    email: string
    firstName: string
    lastName: string
    role: string
  }
}

export interface ApiResponse<T> {
  success: boolean
  message: string
  data?: T
  error?: string
  meta?: {
    page?: number
    limit?: number
    total?: number
    totalPages?: number
  }
}
