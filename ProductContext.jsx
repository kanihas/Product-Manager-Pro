import React, { createContext, useState, useEffect, useMemo } from 'react'

export const ProductContext = createContext()

// Mock Data Generator
const generateMockProducts = () => {
    const categories = ['Electronics', 'Clothing', 'Home', 'Accessories', 'Sports']
    return Array.from({ length: 25 }, (_, i) => ({
        id: i + 1,
        name: `Premium Product ${i + 1}`,
        price: Math.floor(Math.random() * 500) + 20,
        category: categories[Math.floor(Math.random() * categories.length)],
        stock: Math.floor(Math.random() * 100),
        description: `This is a high-quality description for product ${i + 1}. It features premium materials and excellent craftsmanship.`,
        imageUrl: `https://source.unsplash.com/random/300x300?product,${i}` // Fallback image placeholder logic can be added later if needed
    }))
}

export const ProductProvider = ({ children }) => {
    // State
    const [products, setProducts] = useState([])
    const [viewMode, setViewMode] = useState('grid') // 'grid' | 'list'
    const [searchQuery, setSearchQuery] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingProduct, setEditingProduct] = useState(null)

    const itemsPerPage = 8

    // Initialize Data
    useEffect(() => {
        setProducts(generateMockProducts())
    }, [])

    // Derived State: Filtering
    const filteredProducts = useMemo(() => {
        if (!searchQuery.trim()) return products

        const lowerQuery = searchQuery.toLowerCase()
        return products.filter(product =>
            product.name.toLowerCase().includes(lowerQuery)
        )
    }, [products, searchQuery])

    // Derived State: Pagination
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)

    const currentProducts = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return filteredProducts.slice(start, start + itemsPerPage)
    }, [filteredProducts, currentPage, itemsPerPage])

    // Handlers
    const addProduct = (newProduct) => {
        setProducts(prev => [{ ...newProduct, id: Date.now() }, ...prev])
        setIsModalOpen(false)
    }

    const updateProduct = (updatedProduct) => {
        setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p))
        setEditingProduct(null)
        setIsModalOpen(false)
    }

    const deleteProduct = (id) => {
        if (confirm('Are you sure you want to delete this product?')) {
            setProducts(prev => prev.filter(p => p.id !== id))
        }
    }

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page)
        }
    }

    // Value Object
    const value = {
        products,
        filteredProductsCount: filteredProducts.length,
        currentProducts,
        viewMode,
        setViewMode,
        searchQuery,
        setSearchQuery,
        currentPage,
        totalPages,
        handlePageChange,
        addProduct,
        updateProduct,
        deleteProduct,
        isModalOpen,
        setIsModalOpen,
        editingProduct,
        setEditingProduct
    }

    return (
        <ProductContext.Provider value={value}>
            {children}
        </ProductContext.Provider>
    )
}
