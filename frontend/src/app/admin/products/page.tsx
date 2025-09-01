'use client'

import { useState, useEffect } from 'react'
import { products as productsApi } from '@/lib/api'
import { Product, Category } from '@/types'
import { Plus, Edit, Trash2, Search, Filter, X } from 'lucide-react'
import toast from 'react-hot-toast'

export default function AdminProductsPage() {
    const [products, setProducts] = useState<Product[]>([])
    const [categories, setCategories] = useState<Category[]>([])
    const [loading, setLoading] = useState(true)
    const [showModal, setShowModal] = useState(false)
    const [editingProduct, setEditingProduct] = useState<Product | null>(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('')

    const [formData, setFormData] = useState({
        name: '',
        slug: '',
        description: '',
        price: '',
        comparePrice: '',
        stock: '',
        categoryId: '',
        images: [''],
        isActive: true
    })

    // Generate slug from name
    const generateSlug = (name: string): string => {
        return name
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
            .replace(/\s+/g, '-') // Replace spaces with hyphens
            .replace(/-+/g, '-') // Replace multiple hyphens with single
            .trim()
    }

    useEffect(() => {
        fetchProducts()
        fetchCategories()
    }, [])

    const fetchProducts = async () => {
        try {
            const response = await productsApi.getAll({ page: 1, limit: 100 })
            setProducts(response.data.products)
        } catch (error) {
            toast.error('Failed to fetch products')
        } finally {
            setLoading(false)
        }
    }

    const fetchCategories = async () => {
        try {
            const response = await productsApi.getCategories()
            console.log('Fetched categories:', response.data) // Debug log
            setCategories(response.data)
        } catch (error) {
            console.error('Failed to fetch categories:', error)
            toast.error('Failed to fetch categories')
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        // Validate categoryId format (should be UUID)
        if (!formData.categoryId) {
            toast.error('Please select a category')
            return
        }

        const productData = {
            name: formData.name.trim(),
            slug: (formData.slug || generateSlug(formData.name)).trim(),
            description: formData.description.trim(),
            price: parseFloat(formData.price),
            comparePrice: formData.comparePrice ? parseFloat(formData.comparePrice) : null,
            stock: parseInt(formData.stock),
            categoryId: formData.categoryId.trim(), // Ensure no whitespace
            images: formData.images.filter(img => img.trim() !== ''),
            isActive: formData.isActive
        }

        // Validation checks
        if (!productData.name || !productData.slug || !productData.description) {
            toast.error('Please fill in all required fields')
            return
        }

        if (isNaN(productData.price) || productData.price <= 0) {
            toast.error('Please enter a valid price')
            return
        }

        if (isNaN(productData.stock) || productData.stock < 0) {
            toast.error('Please enter a valid stock amount')
            return
        }

        if (!productData.categoryId) {
            toast.error('Please select a category')
            return
        }

        // Remove the UUID check since we're using CUIDs
        // The backend will validate the format

        // Debug: Log the data being sent
        console.log('Sending product data:', productData)
        console.log('CategoryId value:', productData.categoryId)
        console.log('CategoryId type:', typeof productData.categoryId)
        console.log('Available categories:', categories.map(cat => ({ id: cat.id, name: cat.name })))
        console.log('Form Data:', formData);

        try {
            if (editingProduct) {
                await productsApi.update(editingProduct.id, productData)
                toast.success('Product updated successfully!')
            } else {
                await productsApi.create(productData)
                toast.success('Product created successfully!')
            }

            setShowModal(false)
            resetForm()
            fetchProducts()
        } catch (error: any) {
            console.error('Product operation error:', error)

            // Log detailed error information
            if (error.response) {
                console.error('Error response data:', error.response.data)
                console.error('Error status:', error.response.status)

                // Detailed logging of the message array
                if (error.response.data?.message) {
                    console.error('Error messages:', error.response.data.message)
                }

                // Show specific error message from backend
                const errorMessage = error.response.data?.message || error.response.data?.error || 'Unknown error'
                if (Array.isArray(errorMessage)) {
                    toast.error(`Validation errors: ${errorMessage.join(', ')}`)
                } else {
                    toast.error(`Error: ${errorMessage}`)
                }
            } else {
                toast.error(editingProduct ? 'Failed to update product' : 'Failed to create product')
            }
        }
    }

    const handleEdit = (product: Product) => {
        setEditingProduct(product)
        setFormData({
            name: product.name,
            slug: product.slug || generateSlug(product.name),
            description: product.description,
            price: product.price.toString(),
            comparePrice: product.comparePrice?.toString() || '',
            stock: product.stock.toString(),
            categoryId: product.categoryId,
            images: product.images.length ? product.images : [''],
            isActive: product.isActive
        })
        setShowModal(true)
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this product?')) return

        try {
            await productsApi.delete(id)
            toast.success('Product deleted successfully!')
            fetchProducts()
        } catch (error) {
            toast.error('Failed to delete product')
        }
    }

    const resetForm = () => {
        setFormData({
            name: '',
            slug: '',
            description: '',
            price: '',
            comparePrice: '',
            stock: '',
            categoryId: '',
            images: [''],
            isActive: true
        })
        setEditingProduct(null)
    }

    const addImageField = () => {
        setFormData(prev => ({
            ...prev,
            images: [...prev.images, '']
        }))
    }

    const removeImageField = (index: number) => {
        setFormData(prev => ({
            ...prev,
            images: prev.images.filter((_, i) => i !== index)
        }))
    }

    const updateImageField = (index: number, value: string) => {
        setFormData(prev => ({
            ...prev,
            images: prev.images.map((img, i) => i === index ? value : img)
        }))
    }

    const filteredProducts = (products || []).filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = !selectedCategory || product.categoryId === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Product Management</h1>
                <button
                    onClick={() => setShowModal(true)}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus className="w-5 h-5" />
                    Add Product
                </button>
            </div>

            {/* Filters */}
            <div className="card p-6 mb-6">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="input-field pl-10"
                            />
                        </div>
                    </div>
                    <div className="md:w-64">
                        <div className="relative">
                            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="input-field pl-10 appearance-none"
                            >
                                <option value="">All Categories</option>
                                {categories.map((category) => (
                                    <option key={category.id} value={category.id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Products Table */}
            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Product
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Category
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Price
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Stock
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredProducts.map((product) => (
                                <tr key={product.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-12 w-12">
                                                <img
                                                    className="h-12 w-12 rounded-lg object-cover"
                                                    src={product.images[0] || '/placeholder-product.jpg'}
                                                    alt={product.name}
                                                />
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900 truncate max-w-xs">
                                                    {product.name}
                                                </div>
                                                <div className="text-sm text-gray-500 truncate max-w-xs">
                                                    {product.description}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {product.category.name}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        <div>
                                            ${Number(product.price).toFixed(2)}
                                            {product.comparePrice && (
                                                <div className="text-xs text-gray-500 line-through">
                                                    ${Number(product.comparePrice).toFixed(2)}
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${product.stock > 10
                                            ? 'bg-success-100 text-success-800'
                                            : product.stock > 0
                                                ? 'bg-warning-100 text-warning-800'
                                                : 'bg-danger-100 text-danger-800'
                                            }`}>
                                            {product.stock} units
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${product.isActive
                                            ? 'bg-success-100 text-success-800'
                                            : 'bg-gray-100 text-gray-800'
                                            }`}>
                                            {product.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button
                                            onClick={() => handleEdit(product)}
                                            className="text-primary-600 hover:text-primary-900 mr-3"
                                        >
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(product.id)}
                                            className="text-danger-600 hover:text-danger-900"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add/Edit Product Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-gray-900">
                                    {editingProduct ? 'Edit Product' : 'Add New Product'}
                                </h2>
                                <button
                                    onClick={() => {
                                        setShowModal(false)
                                        resetForm()
                                    }}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Product Name
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => {
                                                const name = e.target.value
                                                setFormData(prev => ({
                                                    ...prev,
                                                    name,
                                                    slug: generateSlug(name)
                                                }))
                                            }}
                                            className="input-field"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Category
                                        </label>
                                        <select
                                            required
                                            value={formData.categoryId}
                                            onChange={(e) => setFormData(prev => ({ ...prev, categoryId: e.target.value }))}
                                            className="input-field"
                                        >
                                            <option value="">Select Category</option>
                                            {categories.map((category) => (
                                                <option key={category.id} value={category.id}>
                                                    {category.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Slug (URL-friendly name)
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.slug}
                                        onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
                                        className="input-field"
                                        placeholder="Auto-generated from product name"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">
                                        Leave empty to auto-generate from product name
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Description
                                    </label>
                                    <textarea
                                        required
                                        rows={3}
                                        value={formData.description}
                                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                                        className="input-field"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Price ($)
                                        </label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            required
                                            value={formData.price}
                                            onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                                            className="input-field"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Compare Price ($)
                                        </label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={formData.comparePrice}
                                            onChange={(e) => setFormData(prev => ({ ...prev, comparePrice: e.target.value }))}
                                            className="input-field"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Stock
                                        </label>
                                        <input
                                            type="number"
                                            required
                                            value={formData.stock}
                                            onChange={(e) => setFormData(prev => ({ ...prev, stock: e.target.value }))}
                                            className="input-field"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Product Images
                                    </label>
                                    <div className="space-y-2">
                                        {formData.images.map((image, index) => (
                                            <div key={index} className="flex gap-2">
                                                <input
                                                    type="url"
                                                    placeholder="Image URL"
                                                    value={image}
                                                    onChange={(e) => updateImageField(index, e.target.value)}
                                                    className="input-field flex-1"
                                                />
                                                {formData.images.length > 1 && (
                                                    <button
                                                        type="button"
                                                        onClick={() => removeImageField(index)}
                                                        className="px-3 py-2 text-danger-600 hover:bg-danger-50 rounded-lg"
                                                    >
                                                        <X className="w-4 h-4" />
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                        <button
                                            type="button"
                                            onClick={addImageField}
                                            className="text-primary-600 hover:text-primary-800 text-sm font-medium"
                                        >
                                            + Add Another Image
                                        </button>
                                    </div>
                                </div>

                                <div className="flex items-center">
                                    <input
                                        type="checkbox"
                                        id="isActive"
                                        checked={formData.isActive}
                                        onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.checked }))}
                                        className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                                    />
                                    <label htmlFor="isActive" className="ml-2 text-sm text-gray-700">
                                        Product is active
                                    </label>
                                </div>

                                <div className="flex justify-end gap-4 pt-6">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowModal(false)
                                            resetForm()
                                        }}
                                        className="btn-secondary"
                                    >
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn-primary">
                                        {editingProduct ? 'Update Product' : 'Create Product'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}