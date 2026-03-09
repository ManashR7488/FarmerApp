import React from 'react';
import { Search, Filter, Star, ShoppingCart, Plus, Minus, Trash2 } from 'lucide-react';
import useMarketplaceStore from '../../stores/useMarketplaceStore';

const MarketplacePage = () => {
    const { 
        products, 
        cart, 
        searchQuery, 
        selectedCategory, 
        setSearchQuery, 
        setSelectedCategory, 
        addToCart,
        getFilteredProducts 
    } = useMarketplaceStore();

    const filteredProducts = getFilteredProducts();
    const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <div className="bg-farmer-white min-h-screen pb-24">
            {/* Header */}
            <div className="sticky top-0 bg-white/80 backdrop-blur-md z-40 px-4 py-3 border-b border-gray-100">
                <div className="flex items-center justify-between mb-3">
                    <h1 className="text-xl font-bold text-gray-800">Marketplace</h1>
                    <div className="p-2 bg-gray-100 rounded-full relative cursor-pointer hover:bg-gray-200 transition-colors">
                        <ShoppingCart size={20} className="text-gray-700" />
                        {cartItemCount > 0 && (
                            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-farmer-yellow text-[10px] font-bold rounded-full border border-white flex items-center justify-center px-0.5">
                                {cartItemCount}
                            </span>
                        )}
                    </div>
                </div>
                <div className="flex gap-2">
                     <div className="bg-gray-100 px-3 py-2 rounded-xl flex items-center gap-2 flex-1">
                        <Search size={18} className="text-gray-400" />
                        <input 
                            type="text" 
                            placeholder="Seeds, tools, fertilizers..." 
                            className="bg-transparent text-sm w-full outline-none placeholder:text-gray-400 text-gray-700"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <button className="bg-gray-100 p-2 rounded-xl hover:bg-gray-200 transition-colors">
                        <Filter size={20} className="text-gray-600" />
                    </button>
                </div>
            </div>

            {/* Banner */}
            <div className="px-4 py-4">
                <div className="bg-gradient-to-r from-farmer-green to-teal-600 rounded-2xl p-4 text-white flex items-center justify-between shadow-lg shadow-green-200 relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="text-xs font-medium opacity-80 mb-1">Weekly Offer</p>
                        <h2 className="text-lg font-bold">50% Off on Seeds</h2>
                        <button className="mt-2 text-xs bg-white text-farmer-green px-3 py-1.5 rounded-full font-bold shadow-sm hover:shadow-md transition-shadow">Shop Now</button>
                    </div>
                    <div className="w-24 h-24 bg-white/20 rounded-full blur-2xl absolute -right-6 -bottom-6"></div>
                    <div className="w-16 h-16 bg-yellow-400/20 rounded-full blur-xl absolute top-0 right-10"></div>
                </div>
            </div>

            {/* Categories */}
            <div className="px-4 mb-4">
                 <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                    {['All', 'Seeds', 'Tools', 'Fertilizer', 'Machinery', 'Services'].map((cat, i) => (
                        <button 
                            key={i} 
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                                selectedCategory === cat 
                                    ? 'bg-farmer-green text-white shadow-md shadow-green-100' 
                                    : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                 </div>
            </div>

            {/* Product Grid */}
            <div className="px-4 grid grid-cols-2 gap-4">
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                        <div key={product.id} className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow">
                            <div className="relative mb-3 rounded-xl overflow-hidden aspect-square bg-gray-50 group">
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                                <div className="absolute top-2 right-2 bg-white/90 px-1.5 py-0.5 rounded flex items-center gap-0.5 text-[10px] font-bold shadow-sm backdrop-blur-sm">
                                    <Star size={10} className="fill-yellow-400 text-yellow-400" />
                                    {product.rating}
                                </div>
                            </div>
                            <h3 className="font-semibold text-sm text-gray-800 line-clamp-1">{product.name}</h3>
                            <p className="text-[10px] text-gray-500 mb-2 truncate">{product.seller}</p>
                            <div className="mt-auto flex items-center justify-between">
                                <div>
                                    <span className="text-sm font-bold text-farmer-green">{product.displayPrice}</span>
                                    <span className="text-[10px] text-gray-400 ml-1 block leading-none">{product.unit}</span>
                                </div>
                                <button 
                                    onClick={() => addToCart(product)}
                                    className="p-2 bg-gray-100 rounded-xl hover:bg-farmer-green hover:text-white transition-all active:scale-95"
                                >
                                    <Plus size={16} />
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-2 text-center py-10 text-gray-500">
                        <p>No products found.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MarketplacePage;
