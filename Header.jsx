import React, { useContext, useEffect, useState } from 'react'
import { ProductContext } from '../context/ProductContext'
import { Search, LayoutGrid, List as ListIcon } from 'lucide-react'

const Header = () => {
    const {
        viewMode,
        setViewMode,
        setSearchQuery,
        filteredProductsCount
    } = useContext(ProductContext)

    const [localSearch, setLocalSearch] = useState('')

    // Debounce Logic
    useEffect(() => {
        const handler = setTimeout(() => {
            setSearchQuery(localSearch)
        }, 500)

        return () => clearTimeout(handler)
    }, [localSearch, setSearchQuery])

    return (
        <div className="glass-panel rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between sticky top-4 z-20 shadow-lg">

            {/* Search Bar */}
            <div className="relative w-full md:w-96 group">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Search className="text-gray-500 group-focus-within:text-cyan-400 transition-colors" size={20} />
                </div>
                <input
                    type="text"
                    placeholder="Search products..."
                    value={localSearch}
                    onChange={(e) => setLocalSearch(e.target.value)}
                    className="w-full bg-[#1a1d24] border border-gray-700 text-gray-200 text-sm rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent block pl-10 p-3 transition-all placeholder-gray-600"
                />
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                <span className="text-gray-400 text-sm font-medium hidden sm:block">
                    Showing <span className="text-white">{filteredProductsCount}</span> results
                </span>

                {/* View Toggle */}
                <div className="bg-[#1a1d24] p-1 rounded-lg border border-gray-700 flex items-center">
                    <button
                        onClick={() => setViewMode('grid')}
                        className={`p-2 rounded-md transition-all ${viewMode === 'grid'
                                ? 'bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-md'
                                : 'text-gray-400 hover:text-white'
                            }`}
                        title="Grid View"
                    >
                        <LayoutGrid size={20} />
                    </button>
                    <button
                        onClick={() => setViewMode('list')}
                        className={`p-2 rounded-md transition-all ${viewMode === 'list'
                                ? 'bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-md'
                                : 'text-gray-400 hover:text-white'
                            }`}
                        title="List View"
                    >
                        <ListIcon size={20} />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Header
