import React, { useContext, useEffect, useState } from 'react'
import { ProductContext } from '../context/ProductContext'
import { X, Save, AlertCircle } from 'lucide-react'

const ProductFormModal = () => {
    const { setIsModalOpen, addProduct, updateProduct, editingProduct } = useContext(ProductContext)

    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category: '',
        stock: '',
        description: '',
        imageUrl: ''
    })

    const [errors, setErrors] = useState({})

    useEffect(() => {
        if (editingProduct) {
            setFormData(editingProduct)
        } else {
            setFormData({
                name: '',
                price: '',
                category: '',
                stock: '',
                description: '',
                imageUrl: `https://source.unsplash.com/random/300x300?product,${Date.now()}`
            })
        }
    }, [editingProduct])

    const validate = () => {
        const newErrors = {}
        if (!formData.name.trim()) newErrors.name = 'Product name is required'
        if (!formData.price || Number(formData.price) <= 0) newErrors.price = 'Valid price is required'
        if (!formData.category.trim()) newErrors.category = 'Category is required'
        if (!formData.stock || Number(formData.stock) < 0) newErrors.stock = 'Valid stock amount is required'

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!validate()) return

        const productData = {
            ...formData,
            price: Number(formData.price),
            stock: Number(formData.stock)
        }

        if (editingProduct) {
            updateProduct(productData)
        } else {
            addProduct(productData)
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="glass-panel w-full max-w-lg rounded-2xl shadow-2xl flex flex-col max-h-[90vh]">

                {/* Modal Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-700/50">
                    <h2 className="text-2xl font-bold text-white">
                        {editingProduct ? 'Edit Product' : 'Add New Product'}
                    </h2>
                    <button
                        onClick={() => setIsModalOpen(false)}
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Modal Body */}
                <form onSubmit={handleSubmit} className="p-6 overflow-y-auto custom-scrollbar flex-grow space-y-5">

                    {/* Name Field */}
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Product Name *</label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            className={`w-full bg-[#1a1d24] border ${errors.name ? 'border-red-500' : 'border-gray-700'} rounded-lg p-3 text-white focus:outline-none focus:border-purple-500 transition-colors`}
                            placeholder="Enter product name"
                        />
                        {errors.name && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.name}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Price Field */}
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Price ($) *</label>
                            <input
                                type="number"
                                value={formData.price}
                                onChange={e => setFormData({ ...formData, price: e.target.value })}
                                className={`w-full bg-[#1a1d24] border ${errors.price ? 'border-red-500' : 'border-gray-700'} rounded-lg p-3 text-white focus:outline-none focus:border-purple-500 transition-colors`}
                                placeholder="0.00"
                                step="0.01"
                            />
                            {errors.price && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.price}</p>}
                        </div>

                        {/* Stock Field */}
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Stock *</label>
                            <input
                                type="number"
                                value={formData.stock}
                                onChange={e => setFormData({ ...formData, stock: e.target.value })}
                                className={`w-full bg-[#1a1d24] border ${errors.stock ? 'border-red-500' : 'border-gray-700'} rounded-lg p-3 text-white focus:outline-none focus:border-purple-500 transition-colors`}
                                placeholder="0"
                            />
                            {errors.stock && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.stock}</p>}
                        </div>
                    </div>

                    {/* Category Field */}
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Category *</label>
                        <select
                            value={formData.category}
                            onChange={e => setFormData({ ...formData, category: e.target.value })}
                            className={`w-full bg-[#1a1d24] border ${errors.category ? 'border-red-500' : 'border-gray-700'} rounded-lg p-3 text-white focus:outline-none focus:border-purple-500 transition-colors appearance-none`}
                        >
                            <option value="">Select Category</option>
                            <option value="Electronics">Electronics</option>
                            <option value="Clothing">Clothing</option>
                            <option value="Home">Home</option>
                            <option value="Accessories">Accessories</option>
                            <option value="Sports">Sports</option>
                        </select>
                        {errors.category && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.category}</p>}
                    </div>

                    {/* Description Field */}
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
                        <textarea
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                            className="w-full bg-[#1a1d24] border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-purple-500 transition-colors h-24 resize-none"
                            placeholder="Product details..."
                        />
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-700/50">
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            className="px-4 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-all font-medium"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-lg transition-all flex items-center gap-2 font-medium"
                        >
                            <Save size={18} />
                            Save Product
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ProductFormModal
