import React from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, Heart, ArrowRight } from 'lucide-react';
import { CartItem, Product } from '../types';

interface CartWishlistProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  wishlist: Product[];
  onUpdateCartQty: (productId: string, quantity: number) => void;
  onRemoveFromCart: (productId: string) => void;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onCheckout: () => void;
  defaultMode?: 'cart' | 'wishlist';
  lang: 'EN' | 'BN';
}

export default function CartWishlist({
  isOpen,
  onClose,
  cart,
  wishlist,
  onUpdateCartQty,
  onRemoveFromCart,
  onToggleWishlist,
  onAddToCart,
  onCheckout,
  defaultMode = 'cart',
  lang,
}: CartWishlistProps) {
  const [activeTab, setActiveTab] = React.useState<'cart' | 'wishlist'>(defaultMode);

  React.useEffect(() => {
    setActiveTab(defaultMode);
  }, [defaultMode]);

  if (!isOpen) return null;

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const formatPrice = (price: number) => {
    return lang === 'EN' ? `৳${price.toLocaleString()}` : `৳${price.toLocaleString('bn-BD')}`;
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex justify-end z-50 animate-fade-in">
      {/* Click outside to close */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose}></div>

      {/* Main Container */}
      <div className="relative bg-white w-full max-w-md h-full shadow-2xl flex flex-col z-10 transition-transform duration-300">
        
        {/* Header Tabs */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('cart')}
              className={`px-4 py-2 text-sm font-semibold rounded-xl flex items-center gap-1.5 transition-all ${
                activeTab === 'cart'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{lang === 'EN' ? 'Cart' : 'কার্ট'}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${activeTab === 'cart' ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'}`}>
                {cart.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('wishlist')}
              className={`px-4 py-2 text-sm font-semibold rounded-xl flex items-center gap-1.5 transition-all ${
                activeTab === 'wishlist'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Heart className="w-4 h-4" />
              <span>{lang === 'EN' ? 'Wishlist' : 'উইশলিস্ট'}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${activeTab === 'wishlist' ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'}`}>
                {wishlist.length}
              </span>
            </button>
          </div>
          <button
            onClick={onClose}
            className="p-1 px-2.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Lists */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {activeTab === 'cart' ? (
            cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-4">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="font-semibold text-slate-700">
                  {lang === 'EN' ? 'Your cart is empty' : 'আপনার কার্ট এখন খালি'}
                </h4>
                <p className="text-xs text-slate-500 max-w-xs mt-1">
                  {lang === 'EN' ? 'Explore our active products list to append items to cart.' : 'প্রোডাক্টস ক্যাটালগে গিয়ে পছন্দের আইটেম যুক্ত করুন।'}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {cart.map((item) => (
                  <div key={item.product.id} className="p-3 bg-slate-50 hover:bg-slate-100/80 rounded-xl border border-slate-100 flex gap-3 items-center">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 object-cover rounded-lg bg-white border border-slate-200"
                    />
                    <div className="flex-1 min-w-0">
                      <h5 className="text-xs font-semibold text-slate-800 truncate">
                        {lang === 'EN' ? item.product.name : item.product.nameBN}
                      </h5>
                      <span className="text-xs text-slate-500 block mb-1">
                        {lang === 'EN' ? item.product.category : item.product.categoryBN}
                      </span>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-bold text-blue-600">
                          {formatPrice(item.product.price)}
                        </span>
                        
                        {/* Stepper Controls */}
                        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg p-0.5">
                          <button
                            onClick={() => onUpdateCartQty(item.product.id, item.quantity - 1)}
                            className="p-1 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-slate-800 w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateCartQty(item.product.id, item.quantity + 1)}
                            className="p-1 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded"
                            disabled={item.quantity >= item.product.stock}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => onRemoveFromCart(item.product.id)}
                      className="text-slate-400 hover:text-rose-500 p-1.5 rounded-lg hover:bg-rose-50 transition-colors"
                      title={lang === 'EN' ? 'Remove item' : 'মুছে ফেলুন'}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )
          ) : (
            wishlist.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mb-4">
                  <Heart className="w-8 h-8 font-light" />
                </div>
                <h4 className="font-semibold text-slate-700">
                  {lang === 'EN' ? 'Your wishlist is empty' : 'আপনার উইশলিস্ট খালি'}
                </h4>
                <p className="text-xs text-slate-500 max-w-xs mt-1">
                  {lang === 'EN' ? 'Tap the heart icon on any product to save it here.' : 'পছন্দের প্রোডাক্টে লাভ রিয়্যাক্ট দিয়ে এখানে সেভ করুন।'}
                </p>
              </div>
            ) : (
              <div className="space-y-3 font-bengali">
                {wishlist.map((product) => (
                  <div key={product.id} className="p-3 bg-slate-50 hover:bg-slate-100/80 rounded-xl border border-slate-100 flex gap-3 items-center">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 object-cover rounded-lg bg-white border border-slate-200"
                    />
                    <div className="flex-1 min-w-0">
                      <h5 className="text-xs font-semibold text-slate-800 truncate">
                        {lang === 'EN' ? product.name : product.nameBN}
                      </h5>
                      <span className="text-sm font-bold text-blue-600 block mb-1">
                        {formatPrice(product.price)}
                      </span>
                      <button
                        onClick={() => {
                          onAddToCart(product);
                          onToggleWishlist(product);
                        }}
                        className="py-1 px-2.5 bg-blue-600 hover:bg-blue-700 text-white text-10px font-medium rounded-md shadow-2xs transition-colors flex items-center gap-1"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        {lang === 'EN' ? 'Add To Cart' : 'কার্টে নিন'}
                      </button>
                    </div>
                    <button
                      onClick={() => onToggleWishlist(product)}
                      className="text-rose-500 bg-rose-50 hover:bg-rose-100 p-1.5 rounded-lg transition-colors"
                      title={lang === 'EN' ? 'Remove from Wishlist' : 'উইশলিস্ট থেকে সরান'}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )
          )}
        </div>

        {/* Footer Checkout action bar */}
        {activeTab === 'cart' && cart.length > 0 && (
          <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-500">
                <span>{lang === 'EN' ? 'Subtotal' : 'সাবটোটাল'}</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>{lang === 'EN' ? 'Tax & Delivery Fee' : 'ডেলিভারি ও ভ্যাট'}</span>
                <span className="text-emerald-600 font-semibold">{lang === 'EN' ? 'FREE' : 'ফ্রি'}</span>
              </div>
              <div className="border-t border-slate-200 pt-2 flex justify-between text-sm font-bold text-slate-800">
                <span>{lang === 'EN' ? 'Grand Total' : 'সর্বমোট মূল্য'}</span>
                <span className="text-lg text-blue-600">{formatPrice(cartTotal)}</span>
              </div>
            </div>

            <button
              onClick={onCheckout}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{lang === 'EN' ? 'Proceed To Checkout' : 'পেমেন্ট গেটওয়েতে যান'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
