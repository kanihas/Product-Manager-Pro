import React, { useContext } from 'react'
import { ProductContext } from '../context/ProductContext'
import { Edit2, Trash2 } from 'lucide-react'

const ProductRow = ({ product }) => {
    const { deleteProduct, setEditingProduct, setIsModalOpen } = useContext(ProductContext)

    const handleEdit = () => {
        setEditingProduct(product)
        setIsModalOpen(true)
    }

    return (
        <tr className="border-b border-gray-700/50 hover:bg-gray-800/30 transition-colors animate-fade-in group">
            <td className="p-4">
                <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-700">
                        <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
                    </div>
                    <div>
                        <div className="font-medium text-white">{product.name}</div>
                        <div className="text-xs text-gray-500 sm:hidden">{product.category}</div>
                    </div>
                </div>
            </td>
            <td className="p-4 hidden sm:table-cell">
                <span className="bg-gray-700/50 px-3 py-1 rounded-full text-xs text-gray-300 border border-gray-600">
                    {product.category}
                </span>
            </td>
            <td className="p-4 font-semibold text-gray-200">
                ${product.price}
            </td>
            <td className="p-4">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${product.stock < 10
                        ? 'bg-red-500/10 text-red-400'
                        : 'bg-green-500/10 text-green-400'
                    }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${product.stock < 10 ? 'bg-red-400' : 'bg-green-400'}`}></span>
                    {product.stock}
                </span>
            </td>
            <td className="p-4 text-right">
                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                        onClick={handleEdit}
                        className="p-2 text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all"
                        title="Edit"
                    >
                        <Edit2 size={18} />
                    </button>
                    <button
                        onClick={() => deleteProduct(product.id)}
                        className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                        title="Delete"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </td>
        </tr>
    )
}

export default ProductRow
