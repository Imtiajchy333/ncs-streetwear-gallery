import React, { useState } from 'react';
import { Search, Heart, ShoppingBag, Eye, SlidersHorizontal, ArrowUpDown, Star, Grid3X3, RefreshCcw, X } from 'lucide-react';
import { Product } from '../types';

interface ProductCatalogProps {
  products: Product[];
  wishlist: Product[];
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  lang: 'EN' | 'BN';
}

export default function ProductCatalog({
  products,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  lang,
}: ProductCatalogProps) {
  // Filters States
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'default' | 'price-low' | 'price-high' | 'rating'>('default');
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);

  // Quick info modal target
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Categories extraction
  const categories = ['All', 'Oversized Tees', 'Graphic Tees', 'Polo Shirts', 'Essential Basics'];
  const categoriesBN: Record<string, string> = {
    'All': 'সবগুলো',
    'Oversized Tees': 'ওভারসাইজড টি-শার্ট',
    'Graphic Tees': 'গ্রাফিক টি-শার্ট',
    'Polo Shirts': 'পোলো শার্ট',
    'Essential Basics': 'বেসিক টি-শার্ট',
  };

  const isLiked = (id: string) => wishlist.some((p) => p.id === id);

  const formatPrice = (price: number) => {
    return lang === 'EN' ? `৳${price.toLocaleString()}` : `৳${price.toLocaleString('bn-BD')}`;
  };

  // Filters logic
  const filteredProducts = products
    .filter((product) => {
      const matchSearch = (lang === 'EN' ? product.name : product.nameBN)
        .toLowerCase()
        .includes(search.toLowerCase());
      
      const matchCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchPrice = product.price <= maxPrice;
      const matchRating = selectedRating === null || product.rating >= selectedRating;

      return matchSearch && matchCategory && matchPrice && matchRating;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // Default index sorted
    });

  const clearFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSortBy('default');
    setMaxPrice(5000);
    setSelectedRating(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Dynamic Filter Layout Section */}
      <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-2xs space-y-4">
        
        {/* Search and sorting bar */}
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              id="search-input"
              type="text"
              placeholder={lang === 'EN' ? 'Search premium brand items...' : 'প্রোডাক্টের নাম দিয়ে খুঁজুন...'}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2.5 w-full text-xs border border-slate-200 bg-slate-50/50 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-blue-500 focus:bg-white transition-all shadow-3xs text-slate-800"
            />
          </div>

          <div className="flex gap-2 flex-wrap md:flex-nowrap">
            {/* Category dropdown */}
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
              <select
                id="category-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="text-xs bg-transparent focus:outline-hidden text-slate-700 font-semibold cursor-pointer"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {lang === 'EN' ? c : categoriesBN[c] || c}
                  </option>
                ))}
              </select>
            </div>

            {/* Price sort option */}
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl shrink-0">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="text-xs bg-transparent focus:outline-hidden text-slate-700 font-semibold cursor-pointer"
              >
                <option value="default">{lang === 'EN' ? 'Default Sort' : 'ডিফল্ট অর্ডারিং'}</option>
                <option value="price-low">{lang === 'EN' ? 'Price: Low to High' : 'দামঃ কম থেকে বেশি'}</option>
                <option value="price-high">{lang === 'EN' ? 'Price: High to Low' : 'দামঃ বেশি থেকে কম'}</option>
                <option value="rating">{lang === 'EN' ? 'Best Customer Rating' : 'সেরা কাস্টমার রেটিং'}</option>
              </select>
            </div>

            {/* Clear filters Button */}
            <button
              id="clear-filters-btn"
              onClick={clearFilters}
              className="py-1.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-650 text-xs font-semibold rounded-xl transition-all flex items-center gap-1 cursor-pointer hover:shadow-3xs"
            >
              <RefreshCcw className="w-3 h-3" />
              <span>{lang === 'EN' ? 'Reset' : 'রিসেট'}</span>
            </button>
          </div>
        </div>

        {/* Detailed Horizontal filters (Category Selection buttons and slider) */}
        <div className="pt-2 border-t border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          {/* Quick Categories filter buttons */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 md:pb-0 w-full md:w-auto">
            {categories.map((c) => (
              <button
                key={c}
                id={`cat-${c.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => setSelectedCategory(c)}
                className={`py-1.5 px-3.5 rounded-xl text-xs font-semibold shrink-0 transition-all cursor-pointer ${
                  selectedCategory === c
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-150/80 text-slate-600'
                }`}
              >
                {lang === 'EN' ? c : categoriesBN[c]}
              </button>
            ))}
          </div>

          {/* Pricing slider */}
          <div className="flex items-center gap-3 w-full md:w-auto shrink-0 bg-slate-50 hover:bg-slate-100/50 p-2 border border-slate-105 rounded-xl transition-colors">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
              {lang === 'EN' ? 'Max Budget:' : 'সর্বোচ্চ বাজেট:'}
            </span>
            <input
              id="price-range"
              type="range"
              min="500"
              max="5000"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              className="w-24 md:w-32 accent-blue-600 h-1 cursor-pointer"
            />
            <span className="text-xs font-bold text-blue-600 font-mono">
              {formatPrice(maxPrice)}
            </span>
          </div>
        </div>
      </div>

      {/* Grid Results count check */}
      <div className="flex justify-between items-center px-1">
        <span className="text-xs text-slate-500 font-medium">
          {lang === 'EN' 
            ? `Showing 1–${filteredProducts.length} of ${products.length} products` 
            : `${products.length} টি প্রোডাক্টের মধ্যে ${filteredProducts.length} টি পাওয়া গেছে`}
        </span>
        <div className="flex gap-1">
          <button className="p-1 px-1.5 rounded-md bg-white border border-slate-200 text-slate-500 hover:bg-slate-50" title="Grid layout">
            <Grid3X3 className="w-3.5 h-3.5 text-blue-600" />
          </button>
        </div>
      </div>

      {/* Products Catalog Responsive Grid */}
      {filteredProducts.length === 0 ? (
        <div className="p-12 text-center bg-white border rounded-2xl">
          <SlidersHorizontal className="w-10 h-10 text-slate-300 mx-auto mb-2 animate-pulse" />
          <h4 className="font-bold text-slate-700 text-sm">
            {lang === 'EN' ? 'No items found matching criteria' : 'ফিল্টার অনুযায়ী কোনো প্রোডাক্ট পাওয়া যায়নি'}
          </h4>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            {lang === 'EN' ? 'Try easing your budget boundaries, changing keywords or switching categories.' : 'ক্যাটাগরি পরিবর্তন অথবা সর্বোচ্চ বাজেট বাড়িয়ে সার্চ করে দেখুন।'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredProducts.map((product) => {
            const liked = isLiked(product.id);
            return (
              <div
                key={product.id}
                id={`product-card-${product.id}`}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200/50 hover:border-blue-500/35 hover:shadow-lg transition-all flex flex-col group relative"
              >
                {/* Wishlist and Action Badges */}
                <div className="absolute top-2.5 right-2.5 z-10">
                  <button
                    id={`wishlist-toggle-${product.id}`}
                    onClick={() => onToggleWishlist(product)}
                    className={`p-2 rounded-full border shadow-2xs backdrop-blur-3xl transition-all cursor-pointer ${
                      liked
                        ? 'bg-rose-50 border-rose-200 text-rose-500'
                        : 'bg-white/80 hover:bg-white text-slate-400 hover:text-rose-500 hover:scale-105 border-slate-100'
                    }`}
                    title={lang === 'EN' ? 'Toggle wishlist' : 'উইশলিস্টে যুক্ত করুন'}
                  >
                    <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-rose-500' : ''}`} />
                  </button>
                </div>

                {/* Stock limit status badge */}
                {product.stock <= 8 && (
                  <div className="absolute top-2.5 left-2.5 z-10">
                    <span className="py-0.5 px-2 bg-amber-500 text-white text-[9px] font-bold rounded-lg uppercase tracking-wider animate-pulse">
                      {lang === 'EN' ? `${product.stock} left` : `মাত্র ${product.stock} টি বাঁকি`}
                    </span>
                  </div>
                )}

                {/* Cover photo */}
                <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Quick view popover shadow overlay */}
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      onClick={() => setQuickViewProduct(product)}
                      className="py-1.5 px-3 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold rounded-lg shadow-sm flex items-center gap-1 transition-transform transform translate-y-3 group-hover:translate-y-0 duration-300"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{lang === 'EN' ? 'Quick View' : 'একনজরে'}</span>
                    </button>
                  </div>
                </div>

                {/* Details text block */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-blue-600 font-bold uppercase tracking-wider">
                      {lang === 'EN' ? product.category : product.categoryBN}
                    </span>
                    <h3 className="font-bold text-xs text-slate-800 line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors">
                      {lang === 'EN' ? product.name : product.nameBN}
                    </h3>
                    
                    {/* Stars ratings */}
                    <div className="flex items-center gap-1 pt-0.5">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <span className="text-10px font-extrabold text-slate-700 font-mono">
                        {product.rating}
                      </span>
                      <span className="text-10px text-slate-400">
                        ({product.reviewsCount} {lang === 'EN' ? 'reviews' : 'রিভিউ'})
                      </span>
                    </div>
                  </div>

                  <div className="pt-3.5 mt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-sm font-extrabold text-slate-800 font-mono">
                      {formatPrice(product.price)}
                    </span>
                    <button
                      id={`add-to-cart-btn-${product.id}`}
                      onClick={() => onAddToCart(product)}
                      disabled={product.stock === 0}
                      className="py-1.5 px-3 bg-blue-600 hover:bg-blue-700 text-white text-11px font-bold rounded-lg shadow-3xs transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>{lang === 'EN' ? 'Add' : 'কিনুন'}</span>
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Quick Specs popup details modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden border">
            <div className="relative aspect-video bg-slate-50 flex items-center justify-center border-b">
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-3 right-3 p-1.5 bg-slate-900/60 text-white rounded-full hover:bg-slate-900 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="p-5 space-y-3 font-bengali">
              <span className="text-10px text-blue-600 font-extrabold uppercase tracking-widest block font-sans">
                {lang === 'EN' ? quickViewProduct.category : quickViewProduct.categoryBN}
              </span>
              <h3 className="font-bold text-sm text-slate-800 leading-snug">
                {lang === 'EN' ? quickViewProduct.name : quickViewProduct.nameBN}
              </h3>
              
              <div className="flex gap-4 text-xs font-semibold py-1">
                <span className="text-blue-600 font-extrabold text-sm font-sans">{formatPrice(quickViewProduct.price)}</span>
                <span className="text-slate-350 block">|</span>
                <span className="text-emerald-700">🛒 {lang === 'EN' ? `${quickViewProduct.stock} units available` : `${quickViewProduct.stock} টি স্টকে আছে`}</span>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed pt-1.5 border-t border-slate-100">
                {lang === 'EN' ? quickViewProduct.description : quickViewProduct.descriptionBN}
              </p>

              <div className="flex gap-2 pt-4">
                <button
                  onClick={() => {
                    onAddToCart(quickViewProduct);
                    setQuickViewProduct(null);
                  }}
                  className="flex-1 py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{lang === 'EN' ? 'Add To Shopping Cart' : 'পারচেজ কার্টে যুক্ত করুন'}</span>
                </button>
                <button
                  onClick={() => {
                    onToggleWishlist(quickViewProduct);
                  }}
                  className={`px-4 py-2 border rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                    isLiked(quickViewProduct.id)
                      ? 'border-rose-200 bg-rose-50 text-rose-500'
                      : 'border-slate-205 text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  <Heart className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
