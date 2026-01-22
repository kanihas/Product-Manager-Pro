import React, { useContext } from 'react'
import { ProductContext } from './context/ProductContext'
import Header from './components/Header'
import ProductList from './components/ProductList'
import Pagination from './components/Pagination'
import ProductFormModal from './components/ProductFormModal'
import { Plus } from 'lucide-react'

function App() {
    const { isModalOpen, setIsModalOpen, setEditingProduct } = useContext(ProductContext)

    const handleAddNew = () => {
        setEditingProduct(null)
        setIsModalOpen(true)
    }

    return (
        <div className="min-h-screen pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">

                {/* Top Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
                            Product Manager
                        </h1>
                        <p className="text-gray-400 mt-1">Manage your inventory with style</p>
                    </div>

                    <button
                        onClick={handleAddNew}
                        className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-6 py-3 rounded-xl shadow-lg transition-all transform hover:scale-105"
                    >
                        <Plus size={20} />
                        <span className="font-medium">Add Product</span>
                    </button>
                </div>

                {/* Controls & Content */}
                <div className="space-y-6">
                    <Header />
                    <ProductList />
                    <Pagination />
                </div>

            </div>

            {/* Modals */}
            {isModalOpen && <ProductFormModal />}
        </div>
    )
}

export default App
