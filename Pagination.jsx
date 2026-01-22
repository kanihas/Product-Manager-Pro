import React, { useContext } from 'react'
import { ProductContext } from '../context/ProductContext'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const Pagination = () => {
    const { currentPage, totalPages, handlePageChange, filteredProductsCount } = useContext(ProductContext)

    if (filteredProductsCount === 0) return null

    return (
        <div className="flex justify-center items-center mt-8 gap-4">
            <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-lg bg-[#1a1d24] border border-gray-700 text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-800 transition-all"
            >
                <ChevronLeft size={20} />
            </button>

            <span className="text-sm font-medium text-gray-400">
                Page <span className="text-white">{currentPage}</span> of <span className="text-white">{totalPages}</span>
            </span>

            <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg bg-[#1a1d24] border border-gray-700 text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-800 transition-all"
            >
                <ChevronRight size={20} />
            </button>
        </div>
    )
}

export default Pagination
