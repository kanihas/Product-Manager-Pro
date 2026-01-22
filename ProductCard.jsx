import React, { useContext } from 'react'
import { ProductContext } from '../context/ProductContext'
import { Edit2, Trash2 } from 'lucide-react'

const ProductCard = ({ product }) => {
    const { deleteProduct, setEditingProduct, setIsModalOpen } = useContext(ProductContext)

    const handleEdit = () => {
        setEditingProduct(product)
        setIsModalOpen(true)
    }

    return (
        <div className="glass rounded-xl overflow-hidden hover:scale-[1.02] transition-transform duration-300 group flex flex-col h-full animate-fade-in">
            <div className="relative h-48 overflow-hidden bg-gray-800">
                <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e222d] to-transparent opacity-60"></div>
                <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                        onClick={handleEdit}
                        className="p-2 bg-blue-500/20 text-blue-400 rounded-full hover:bg-blue-500 hover:text-white backdrop-blur-md transition-all"
                    >
                        <Edit2 size={16} />
                    </button>
                    <button
                        onClick={() => deleteProduct(product.id)}
                        className="p-2 bg-red-500/20 text-red-400 rounded-full hover:bg-red-500 hover:text-white backdrop-blur-md transition-all"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
                <span className="absolute bottom-2 left-2 bg-black/50 backdrop-blur-md px-3 py-1 text-xs font-semibold rounded-full text-white border border-white/10">
                    {product.category}
                </span>
            </div>

            <div className="p-5 flex flex-col flex-grow">
                <h3 className="font-bold text-lg text-gray-100 mb-2 truncate">
                    {product.name}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-grow">
                    {product.description}
                </p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-700/50">
                    <div className="flex flex-col">
                        <span className="text-xs text-gray-500 uppercase font-bold">Price</span>
                        <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                            ${product.price}
                        </span>
                    </div>
                    <div className="flex flex-col items-end">
                        <span className="text-xs text-gray-500 uppercase font-bold">Stock</span>
                        <span className={`text-sm font-medium px-2 py-0.5 rounded ${product.stock < 10 ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                            {product.stock} units
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductCard
