import React, { useContext } from 'react'
import { ProductContext } from '../context/ProductContext'
import ProductCard from './ProductCard'
import ProductRow from './ProductRow'
import { PackageX } from 'lucide-react'

const ProductList = () => {
    const { currentProducts, viewMode, filteredProductsCount } = useContext(ProductContext)

    if (filteredProductsCount === 0) {
        return (
            <div className="min-h-[400px] flex flex-col items-center justify-center text-gray-500 glass-panel rounded-2xl p-8">
                <PackageX size={64} className="mb-4 opacity-50" />
                <h3 className="text-xl font-semibold mb-2">No Products Found</h3>
                <p>Try adjusting your search terms.</p>
            </div>
        )
    }

    if (viewMode === 'grid') {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {currentProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        )
    }

    return (
        <div className="glass-panel rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-gray-900/50 text-gray-400 uppercase text-xs">
                        <tr>
                            <th className="p-4 font-semibold">Product</th>
                            <th className="p-4 font-semibold hidden sm:table-cell">Category</th>
                            <th className="p-4 font-semibold">Price</th>
                            <th className="p-4 font-semibold">Stock</th>
                            <th className="p-4 font-semibold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentProducts.map(product => (
                            <ProductRow key={product.id} product={product} />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default ProductList
