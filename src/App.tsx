import React, { useState, useEffect } from 'react';
import { 
  Globe, 
  ShoppingBag, 
  Heart, 
  User as UserIcon, 
  LogOut, 
  ChevronRight, 
  ShieldCheck, 
  Sparkles, 
  Clock, 
  TrendingUp, 
  ArrowRight,
  Info,
  CheckCircle,
  Truck,
  CreditCard,
  Plus,
  Home,
  ShoppingCart,
  Facebook,
  Youtube,
  Instagram,
  MessageCircle,
  ChevronUp
} from 'lucide-react';
import { Product, CartItem, User, Order, ActiveTab } from './types';
import { INITIAL_PRODUCTS, INITIAL_ORDERS } from './data';
import AuthModal from './components/AuthModal';
import CartWishlist from './components/CartWishlist';
import CheckoutModal from './components/CheckoutModal';
import AdminDashboard from './components/AdminDashboard';
import ProductCatalog from './components/ProductCatalog';
import { NCSLogo } from './components/NCSLogo';
import { motion } from 'motion/react';

export default function App() {
  // 1. Core States
  const [lang, setLang] = useState<'EN' | 'BN'>('EN'); // default to English
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [currentUser, setCurrentUser] = useState<User>({
    name: '',
    email: '',
    role: 'user',
    loggedIn: false,
  });

  // Modal control triggers
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartOpenMode, setCartOpenMode] = useState<'cart' | 'wishlist'>('cart');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  
  // Custom Toast notification states
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Banner slide rotation state (4 alternating banners represent season collections)
  const [activeBanner, setActiveBanner] = useState(0);

  // Auto-slide effect for banner rotation every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveBanner((prev) => (prev + 1) % 4);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // 2. Load LocalStorage on mount
  useEffect(() => {
    try {
      // Force reload new Shirtology catalog to bypass any stale user cache
      const brandVersion = localStorage.getItem('ecom_brand_version_shirtology');
      if (brandVersion !== 'v4_shirtology') {
        localStorage.setItem('ecom_products', JSON.stringify(INITIAL_PRODUCTS));
        localStorage.setItem('ecom_orders', JSON.stringify(INITIAL_ORDERS));
        localStorage.setItem('ecom_brand_version_shirtology', 'v4_shirtology');
        setProducts(INITIAL_PRODUCTS);
        setOrders(INITIAL_ORDERS);
      } else {
        const storedProds = localStorage.getItem('ecom_products');
        if (storedProds) {
          setProducts(JSON.parse(storedProds));
        } else {
          setProducts(INITIAL_PRODUCTS);
          localStorage.setItem('ecom_products', JSON.stringify(INITIAL_PRODUCTS));
        }

        const storedOrders = localStorage.getItem('ecom_orders');
        if (storedOrders) {
          setOrders(JSON.parse(storedOrders));
        } else {
          setOrders(INITIAL_ORDERS);
          localStorage.setItem('ecom_orders', JSON.stringify(INITIAL_ORDERS));
        }
      }

      const storedUser = localStorage.getItem('ecom_user');
      if (storedUser) {
        setCurrentUser(JSON.parse(storedUser));
      }

      const storedCart = localStorage.getItem('ecom_cart');
      if (storedCart) {
        setCart(JSON.parse(storedCart));
      }

      const storedWish = localStorage.getItem('ecom_wishlist');
      if (storedWish) {
        setWishlist(JSON.parse(storedWish));
      }
    } catch (e) {
      console.error("Local storage decoding error: ", e);
      setProducts(INITIAL_PRODUCTS);
      setOrders(INITIAL_ORDERS);
    }
  }, []);

  // Helper helper to show temporary toast banner
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // 3. Actions / State Mutators
  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('ecom_user', JSON.stringify(user));
    triggerToast(`Welcome back, ${user.name}!`);
  };

  const handleLogout = () => {
    const freshUser: User = { name: '', email: '', role: 'user', loggedIn: false };
    setCurrentUser(freshUser);
    localStorage.removeItem('ecom_user');
    triggerToast('Logged out successfully.');
    setActiveTab('home');
  };

  const handleAddToCart = (product: Product) => {
    if (product.stock === 0) {
      triggerToast('Item currently out of stock!');
      return;
    }

    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      let updated: CartItem[];
      
      if (existing) {
        if (existing.quantity >= product.stock) {
          triggerToast('Purchasing limit exceeds stock!');
          return prevCart;
        }
        updated = prevCart.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        updated = [...prevCart, { product, quantity: 1 }];
      }

      localStorage.setItem('ecom_cart', JSON.stringify(updated));
      triggerToast(`${product.name} added to cart!`);
      return updated;
    });
  };

  const handleUpdateCartQty = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart((prev) => {
      const updated = prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      );
      localStorage.setItem('ecom_cart', JSON.stringify(updated));
      return updated;
    });
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => {
      const updated = prev.filter((item) => item.product.id !== productId);
      localStorage.setItem('ecom_cart', JSON.stringify(updated));
      triggerToast('Item removed from cart');
      return updated;
    });
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const index = prev.findIndex((p) => p.id === product.id);
      let updated: Product[];
      
      if (index > -1) {
        updated = prev.filter((p) => p.id !== product.id);
        triggerToast('Removed from Wishlist');
      } else {
        updated = [...prev, product];
        triggerToast('Added to Wishlist!');
      }

      localStorage.setItem('ecom_wishlist', JSON.stringify(updated));
      return updated;
    });
  };

  // Add Product from Admin Panel
  const handleAddProduct = (newProduct: Product) => {
    const updated = [newProduct, ...products];
    setProducts(updated);
    localStorage.setItem('ecom_products', JSON.stringify(updated));
    triggerToast('New Stock product published successfully!');
  };

  // Delete Product from Admin
  const handleDeleteProduct = (id: string) => {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    localStorage.setItem('ecom_products', JSON.stringify(updated));
    triggerToast('Product terminated from inventory.');
  };

  // Update order delivery state
  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prevOrders) => {
      const updated = prevOrders.map((o) =>
        o.id === orderId ? { ...o, status } : o
      );
      localStorage.setItem('ecom_orders', JSON.stringify(updated));
      triggerToast(`Order status upgraded to ${status}!`);
      return updated;
    });
  };

  // Checkout Success handler
  const handleCheckoutSuccess = (paymentMethod: 'Stripe' | 'SSLCommerz' | 'Cash on Delivery', address: string) => {
    // 1. Prepare items snapshot
    const orderedItems = cart.map((c) => ({
      productName: c.product.name,
      productNameBN: c.product.nameBN,
      price: c.product.price,
      quantity: c.quantity,
    }));

    const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    // 2. Adjust database stock ratios
    const updatedProducts = products.map((p) => {
      const cartMatched = cart.find((c) => c.product.id === p.id);
      if (cartMatched) {
        const remaining = Math.max(0, p.stock - cartMatched.quantity);
        return { ...p, stock: remaining };
      }
      return p;
    });
    setProducts(updatedProducts);
    localStorage.setItem('ecom_products', JSON.stringify(updatedProducts));

    // 3. Assemble complete order record
    const newOrder: Order = {
      id: `ord-custom-${Date.now().toString().slice(-4)}`,
      date: new Date().toISOString().substring(0, 10),
      items: orderedItems,
      total: cartTotal,
      status: 'Pending',
      paymentMethod,
      customerName: currentUser.name || 'Anonymous Shopper',
      customerEmail: currentUser.email || 'guest-bill@example.com',
    };

    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('ecom_orders', JSON.stringify(updatedOrders));

    // 4. Clear current cart
    setCart([]);
    localStorage.removeItem('ecom_cart');

    triggerToast(`Order #${newOrder.id} successfully locked!`);
    
    // Auto redirect to either Home or Catalog
    setActiveTab('home');
  };

  // Switch helper to trigger cart vs wishlist drawer view
  const openCartDrawer = (mode: 'cart' | 'wishlist') => {
    setCartOpenMode(mode);
    setIsCartOpen(true);
  };

  return (
    <div id="application-root" className="min-h-screen text-neutral-800 bg-neutral-50/10 flex flex-col font-sans selection:bg-neutral-950 selection:text-white pb-24 md:pb-28">
      
      {/* 1. Sleek Navigation Header: strictly ONLY displays the brand name/logo NCS CLOTHING HUB */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-100 py-6 shadow-3xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center relative">
          
          {/* Logo Brand Title (Centered as requested: "uper side a sidhu ncs clothing hub thakbe") */}
          <div className="flex flex-col items-center gap-1.5 cursor-pointer" onClick={() => setActiveTab('home')}>
            <span className="text-xl md:text-2xl font-black tracking-[0.25em] text-neutral-955 uppercase font-sans">
              NCS CLOTHING HUB
            </span>
            <span className="text-[10px] tracking-[0.21em] text-neutral-400 font-bold uppercase">
              PREMIUM STREETWEAR CULTURE
            </span>
          </div>

        </div>
      </header>

      {/* 2. Global floating toast notifications banner */}
      {toastMessage && (
        <div className="fixed bottom-4 left-4 z-50 bg-neutral-950 text-white rounded-none shadow-2xl p-4 border border-neutral-800 flex items-center gap-2.5 max-w-sm animate-scale-in">
          <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
          <p className="text-xs font-medium leading-normal">{toastMessage}</p>
        </div>
      )}

      {/* 3. Main Dynamic Content Switch */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {activeTab === 'home' && (
          <div className="space-y-12 animate-fade-in">
            {/* Elegant Hero Showcase with 80% Autoplay Dynamic Carousel & 20% Animated Brand Code */}
            {(() => {
              const slides = [
                {
                  badge: "🔥 SEASON DROP: SHOP THE CULTURE",
                  badgeColor: "text-yellow-400",
                  title: "NCS STREETWEAR",
                  subtitle: "OFFICIAL SHOPPING HUB",
                  col1Title: "EXCLUSIVES",
                  col1Text: "Premium heavyweight drop shoulders, knit polos & active streetwear",
                  col2Title: "HOT OFFER",
                  col2Text: <>Use Coupon <span className="bg-neutral-800 text-white font-bold px-1.5 py-0.5 border border-neutral-700">NCS10</span> for <span className="font-extrabold text-white">10% OFF</span> all products</>,
                  tagLine: "Our drops represent meticulous craftsmanship, dense heavyweight cotton fabrics, double-stitched collars, and industrial garment-dyed finishes built to last."
                },
                {
                  badge: "😎 OVERSIZED CULTURE: COMFORT MEETS STYLE",
                  badgeColor: "text-emerald-400",
                  title: "SUMMER DROP COMFORT",
                  subtitle: "PREMIUM DROP SHOULDERS",
                  col1Title: "HEAVYWEIGHT",
                  col1Text: "240 GSM heavy cotton blend combed to custom premium garment softness",
                  col2Title: "FLASH DEAL",
                  col2Text: <>Buy any 2 drop shoulders, get a custom premium vinyl sticker pack <span className="font-extrabold text-white">FREE</span></>,
                  tagLine: "Engineered with high-density premium puff print designs, loose modern streetwear silhouette shoulders, and pristine double-stitched minimal crewnecks."
                },
                {
                  badge: "🌿 REFINED COMFORT: SPORTSWEAR EVOLUTION",
                  badgeColor: "text-sky-400",
                  title: "KNIT PIQUE POLOS",
                  subtitle: "LUXE DAILY CORES",
                  col1Title: "PRE-SHRUNK",
                  col1Text: "100% premium combed knit piques featuring vintage structured collar ribbing",
                  col2Title: "BUNDLE VALUE",
                  col2Text: <>Save <span className="font-extrabold text-white">15% OFF</span> automatically at checkout on bundle packs</>,
                  tagLine: "Perfect blend of class, sportiness and modern streetwear luxury. Tailored for all-season humid comfort with breathable structure and durable colorfastness."
                },
                {
                  badge: "⚡ TECHNICAL UTILITY: ADVENTURE READY",
                  badgeColor: "text-rose-450",
                  title: "ACTIVE TECH GEAR",
                  subtitle: "INDUSTRIAL STREETWEAR LINE",
                  col1Title: "UTILITY PANTS",
                  col1Text: "Tactical pocket layouts, secure belt webbings and adjustable ankle cuffs",
                  col2Title: "WARM CORES",
                  col2Text: <>Double-brushed heavyweight fleece hoodies and premium core soft joggers</>,
                  tagLine: "Designed for unrestricted daily mobility. Features reinforced structural stitching, weather-treated fabrics, and deep integrated secure storage layouts."
                }
              ];

              const currentSlide = slides[activeBanner];

              return (
                <div className="bg-neutral-950 text-white relative overflow-hidden border border-neutral-800 rounded-none grid grid-cols-1 lg:grid-cols-10 min-h-[440px]">
                  
                  {/* Left 80% - Core Rotating Shopping Showcase */}
                  <div className="p-8 md:p-14 pb-14 md:pb-16 relative flex flex-col justify-center space-y-6 lg:col-span-8 border-b lg:border-b-0 lg:border-r border-neutral-800">
                    
                    {/* Visual grid backdrops */}
                    <div className="absolute right-4 bottom-4 opacity-10 pointer-events-none transform translate-x-12 translate-y-12 shrink-0 select-none">
                      <ShoppingBag className="w-80 h-80 stroke-1 text-white" />
                    </div>

                    {/* Animated slide container */}
                    <motion.div 
                      key={activeBanner}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="max-w-2xl relative space-y-5 z-10"
                    >
                      
                      {/* Premium Shopping Event badge */}
                      <div className="inline-flex items-center gap-2 py-1 px-3 bg-neutral-900 border border-neutral-800 text-neutral-300 text-[10px] font-black uppercase tracking-widest font-sans">
                        <Sparkles className={`w-3.5 h-3.5 ${currentSlide.badgeColor} animate-pulse`} />
                        <span>{currentSlide.badge}</span>
                      </div>

                      <h1 className="text-3.5xl md:text-5.5xl font-black leading-none tracking-tight uppercase font-sans">
                        {currentSlide.title} <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-200 to-neutral-500 font-medium text-xl md:text-2xl mt-1 tracking-[0.25em] block">
                          {currentSlide.subtitle}
                        </span>
                      </h1>

                      {/* Shopping Promotion details */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        <div className="bg-neutral-900/60 p-3.5 border border-neutral-850">
                          <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">{currentSlide.col1Title}</span>
                          <p className="text-xs text-neutral-200 mt-1 font-mono">{currentSlide.col1Text}</p>
                        </div>
                        <div className="bg-neutral-900/65 p-3.5 border border-neutral-850">
                          <span className="text-[10px] font-bold text-yellow-500 uppercase tracking-widest block">{currentSlide.col2Title}</span>
                          <div className="text-xs text-neutral-250 mt-1 font-mono">
                            {currentSlide.col2Text}
                          </div>
                        </div>
                      </div>

                      <p className="text-[11px] md:text-xs text-neutral-400 leading-relaxed max-w-xl font-mono uppercase tracking-wider">
                        {currentSlide.tagLine}
                      </p>

                      {/* Core Action buttons */}
                      <div className="flex gap-3.5 flex-wrap pt-2 z-20 relative">
                        <button
                          id="hero-store-btn"
                          onClick={() => setActiveTab('catalog')}
                          className="py-3.5 px-7 bg-white hover:bg-neutral-100 text-neutral-950 font-black text-xs uppercase tracking-widest rounded-none shadow-xl transition-all flex items-center gap-2 cursor-pointer border border-transparent"
                        >
                          <span>Explore Catalog</span>
                          <ArrowRight className="w-4 h-4 text-neutral-950" />
                        </button>

                        <button
                          id="hero-cart-btn"
                          onClick={() => openCartDrawer('cart')}
                          className="py-3.5 px-7 bg-neutral-900 hover:bg-neutral-850 text-neutral-200 hover:text-white font-black text-xs uppercase tracking-widest rounded-none border border-neutral-800 transition-all flex items-center gap-2 cursor-pointer"
                        >
                          <span>Open My Cart</span>
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-ping"></span>
                        </button>
                      </div>
                    </motion.div>

                    {/* Secure Badge */}
                    <div className="absolute top-4 right-4 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-none hidden lg:flex items-center gap-1.5 text-neutral-400 text-[10px] font-mono tracking-widest uppercase">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                      <span>💯 100% SECURE CHECKOUT</span>
                    </div>

                    {/* Compact Interactive Slide Dots with Active Highlighting bar */}
                    <div className="absolute bottom-4 left-8 md:left-14 flex items-center gap-2 z-20">
                      {slides.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveBanner(idx)}
                          className={`h-1.5 transition-all duration-300 rounded-none cursor-pointer ${activeBanner === idx ? 'w-8 bg-white' : 'w-2 bg-neutral-750 hover:bg-neutral-600'}`}
                          title={`Switch to slide ${idx + 1}`}
                          aria-label={`Switch to slide ${idx + 1}`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Right 20% - Animated active Brand Name letters */}
                  <div className="lg:col-span-2 bg-neutral-950/40 p-6 flex flex-col items-center justify-center min-h-[180px] lg:min-h-full relative overflow-hidden select-none">
                    <span className="absolute top-3 left-3 text-[9px] font-mono text-neutral-800 font-bold select-none">+</span>
                    <span className="absolute top-3 right-3 text-[9px] font-mono text-neutral-800 font-bold select-none">+</span>
                    <span className="absolute bottom-3 left-3 text-[9px] font-mono text-neutral-800 font-bold select-none">+</span>
                    <span className="absolute bottom-3 right-3 text-[9px] font-mono text-neutral-800 font-bold select-none">+</span>
                    
                    {/* Dynamic animated vertical letters stream */}
                    <div className="text-center">
                      <div className="flex lg:flex-col items-center justify-center gap-1 lg:gap-1.5">
                        {"NCS•CLOTHING".split("").map((letter, index) => (
                          <motion.span
                            key={index}
                            className={`text-lg lg:text-xl font-black font-sans tracking-wide leading-none select-none inline-block ${letter === '•' ? 'text-rose-500' : 'text-white'}`}
                            animate={{
                              opacity: [0.35, 1, 0.35],
                              scale: [0.93, 1.15, 0.93],
                              y: [0, -4, 0],
                            }}
                            transition={{
                              duration: 2.2,
                              repeat: Infinity,
                              delay: index * 0.12,
                              ease: "easeInOut"
                            }}
                          >
                            {letter}
                          </motion.span>
                        ))}

                        {/* Animated HUB Stamp badge */}
                        <motion.div
                          className="ml-2.5 lg:ml-0 lg:mt-4 px-2 py-0.5 text-[9px] font-black bg-rose-600 text-white tracking-widest rounded-none select-none"
                          animate={{
                            scale: [1, 1.08, 1],
                            filter: ["drop-shadow(0 0 0px rgba(0,0,0,0))", "drop-shadow(0 0 6px rgba(239,68,68,0.4))", "drop-shadow(0 0 0px rgba(0,0,0,0))"]
                          }}
                          transition={{
                            duration: 1.8,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        >
                          HUB
                        </motion.div>
                      </div>

                      <p className="mt-4 text-[8px] font-bold tracking-[0.25em] text-neutral-500 font-mono uppercase block select-none whitespace-nowrap">
                        EST. 2026
                      </p>
                    </div>
                  </div>

                </div>
              );
            })()}

            {/* Core Promos Banner badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-4 bg-white border border-slate-150 rounded-2xl flex items-start gap-3 hover:shadow-2xs transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center font-bold">
                  <Truck className="w-5 h-5 shrink-0" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-850">{lang === 'EN' ? 'Free Courier Delivery' : 'ডোর-স্টেপ ক্যাশ অন ডেলিভারি'}</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">{lang === 'EN' ? 'Free shipping across Dhaka city counters.' : 'সারাদেশে দ্রুততম সময়ে যেকোনো ঠিকানায় হোম ডেলিভারি সুবিধা।'}</p>
                </div>
              </div>

              <div className="p-4 bg-white border border-slate-150 rounded-2xl flex items-start gap-3 hover:shadow-2xs transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5 shrink-0" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-850">{lang === 'EN' ? 'SSL secure Encryptions' : 'এসএসএল সিকিউর গেটওয়ে ও স্ট্রাইপ'}</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">{lang === 'EN' ? 'Protected transactional banking parameters.' : 'Stripe এবং SSLCommerz মেকানিজম বা পেমেন্ট ভেরিফিকেশন সুবিধা।'}</p>
                </div>
              </div>

              <div className="p-4 bg-white border border-slate-150 rounded-2xl flex items-start gap-3 hover:shadow-2xs transition-shadow sm:col-span-2 lg:col-span-1">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  <Sparkles className="w-5 h-5 shrink-0" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-850">{lang === 'EN' ? 'Dynamic Admin BackOffice' : 'অ্যাডমিন ইনভেন্টরি ড্যাশবোর্ড'}</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">{lang === 'EN' ? 'Add products, delete SKU stock, and track orders.' : 'অ্যাডমিন মোডে লগইন করে ড্যাশবোর্ড স্ক্রিন থেকে নতুন প্রোডাক্ট যোগ ও অর্ডার শিপ করুন।'}</p>
                </div>
              </div>
            </div>

            {/* Featured Products Showcase catalog strip */}
            <div className="space-y-5">
              <div className="flex justify-between items-end border-b border-slate-100 pb-3">
                <div>
                  <span className="text-10px text-blue-600 font-extrabold uppercase tracking-wide font-sans flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>{lang === 'EN' ? 'Fresh Stock Releases' : 'স্টোরে নতুন স্টক'}</span>
                  </span>
                  <h2 className="text-lg font-bold text-slate-850 mt-1">
                    {lang === 'EN' ? 'Explore Featured Catalog Items' : 'স্টোরের জনপ্রিয় পণ্য সমূহ'}
                  </h2>
                </div>
                
                <button
                  id="featured-all-btn"
                  onClick={() => setActiveTab('catalog')}
                  className="text-xs text-blue-600 font-bold hover:underline flex items-center gap-1 transition-all cursor-pointer"
                >
                  <span>{lang === 'EN' ? 'View Full Store' : 'সবগুলো দেখতে যান'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Grid block mapping our featured active items list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {products.slice(0, 4).map((product) => (
                  <div
                    key={product.id}
                    id={`featured-card-${product.id}`}
                    className="bg-white rounded-2xl overflow-hidden border border-slate-105 hover:shadow-md transition-shadow flex flex-col justify-between group relative"
                  >
                    
                    {/* Heart wishlist toggle overlay */}
                    <div className="absolute top-2 right-2 z-10">
                      <button
                        onClick={() => handleToggleWishlist(product)}
                        className={`p-1.5 rounded-full border shadow-2xs ${wishlist.some(w => w.id === product.id) ? 'bg-rose-50 border-rose-105 text-rose-500' : 'bg-white/90 text-slate-400 hover:text-rose-500'}`}
                      >
                        <Heart className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="aspect-4/3 overflow-hidden bg-slate-50 relative">
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform"
                      />
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                      <div>
                        <span className="text-[9px] text-blue-600 font-bold uppercase block">{lang === 'EN' ? product.category : product.categoryBN}</span>
                        <h4 className="font-semibold text-xs text-slate-800 line-clamp-1 mt-0.5">
                          {lang === 'EN' ? product.name : product.nameBN}
                        </h4>
                      </div>

                      <div className="flex justify-between items-center pt-2.5 border-t border-slate-50">
                        <span className="text-xs font-black text-slate-800 font-mono">
                          ৳{product.price.toLocaleString(lang === 'EN' ? undefined : 'bn-BD')}
                        </span>
                        
                        <button
                          onClick={() => handleAddToCart(product)}
                          disabled={product.stock <= 0}
                          className={`py-1.5 px-3.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                            product.stock <= 0
                              ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
                              : 'bg-neutral-950 hover:bg-neutral-900 text-white'
                          }`}
                        >
                          {product.stock <= 0
                            ? (lang === 'EN' ? 'Out of Stock' : 'স্টক শেষ')
                            : (lang === 'EN' ? 'Add To Cart' : 'কার্টে যোগ করুন')}
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {activeTab === 'catalog' && (
          <div className="animate-fade-in">
            <ProductCatalog
              products={products}
              wishlist={wishlist}
              onToggleWishlist={handleToggleWishlist}
              onAddToCart={handleAddToCart}
              lang={lang}
            />
          </div>
        )}

        {activeTab === 'admin' && currentUser.loggedIn && currentUser.role === 'admin' && (
          <div className="animate-fade-in space-y-4">
            <AdminDashboard
              products={products}
              orders={orders}
              onAddProduct={handleAddProduct}
              onDeleteProduct={handleDeleteProduct}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              lang={lang}
            />
          </div>
        )}

      </main>

      {/* 4. Footnote details block: High-End Architectural layout matching screenshot */}
      <footer className="bg-white border-t border-neutral-200 py-12 md:py-16 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center place-items-center">
            
            {/* Column 1: Logo & Black Squares with Social Icons */}
            <div className="flex flex-col items-center gap-3.5">
              <div className="cursor-pointer" onClick={() => setActiveTab('home')}>
                <NCSLogo className="w-40 md:w-44 text-neutral-950" showTagline={false} />
              </div>
              
              {/* Three styled pitch-black squares for Facebook, YouTube, Instagram */}
              <div className="flex items-center gap-3">
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-11 h-11 bg-black text-white flex items-center justify-center hover:bg-neutral-800 transition-colors duration-200"
                  title="Facebook"
                >
                  <Facebook className="w-5 h-5 fill-white" />
                </a>
                <a 
                  href="https://youtube.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-11 h-11 bg-black text-white flex items-center justify-center hover:bg-neutral-800 transition-colors duration-200"
                  title="YouTube"
                >
                  <Youtube className="w-5 h-5 fill-white" />
                </a>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-11 h-11 bg-black text-white flex items-center justify-center hover:bg-neutral-800 transition-colors duration-200"
                  title="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Column 2: Office Address matching the image exactly */}
            <div className="flex flex-col items-center text-center px-4 md:border-x md:border-neutral-200 w-full">
              <span className="text-sm font-black tracking-[0.16em] text-neutral-950 uppercase mb-2.5 font-sans block">
                OFFICE ADDRESS:
              </span>
              <span className="text-xs md:text-sm text-neutral-800 font-semibold tracking-wide block font-sans">
                Block N, 7th Floor, House 1, Road 5 ,
              </span>
              <span className="text-xs md:text-sm text-neutral-800 font-semibold tracking-wide block font-sans mt-0.5">
                Avenue08, Road, Rampura 1219
              </span>
            </div>

            {/* Column 3: Contact details matching the image exactly */}
            <div className="flex flex-col items-center text-center w-full">
              <span className="text-sm font-black tracking-[0.16em] text-neutral-950 uppercase mb-2.5 font-sans block">
                CONTACT US
              </span>
              <a 
                href="mailto:nikson.chy@gmail.com" 
                className="text-xs md:text-sm font-semibold text-neutral-800 hover:text-rose-600 transition-all duration-200 block font-mono"
              >
                nikson.chy@gmail.com
              </a>
              <a 
                href="tel:+8801869777076" 
                className="text-xs md:text-sm font-semibold text-neutral-800 hover:text-rose-600 transition-all duration-200 block mt-2 font-mono"
              >
                +8801869777076
              </a>

              {/* Minimal current user session status indicator */}
              {currentUser.loggedIn && (
                <span className="mt-3.5 text-[9px] bg-neutral-900 text-neutral-300 px-2 py-0.5 border border-neutral-800 font-mono">
                  ACTIVE USER: {currentUser.name}
                </span>
              )}
            </div>

          </div>

          <div className="border-t border-neutral-100 mt-10 pt-6 text-center">
            <p className="text-[9px] text-neutral-400 font-medium tracking-widest font-mono uppercase">
              © 2026 NCS GALLERY • ARCHITECTURAL STREETWEAR • DESIGN HUB
            </p>
          </div>
        </div>
      </footer>

      {/* 5. Modals Controls Blocks */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        lang={lang}
      />

      <CartWishlist
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        wishlist={wishlist}
        onUpdateCartQty={handleUpdateCartQty}
        onRemoveFromCart={handleRemoveFromCart}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onCheckout={() => {
          setIsCartOpen(false);
          if (!currentUser.loggedIn) {
            triggerToast(lang === 'EN' ? 'Please log in to finalize your purchase order.' : 'অর্ডার সম্পন্ন করতে দয়া করে প্রথমে লগইন করুন।');
            setIsAuthOpen(true);
          } else {
            setIsCheckoutOpen(true);
          }
        }}
        defaultMode={cartOpenMode}
        lang={lang}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        customerEmail={currentUser.email}
        customerName={currentUser.name}
        onPaymentSuccess={handleCheckoutSuccess}
        lang={lang}
      />

      {/* 6. Persistent Premium Bottom App Navigation Bar (as requested: Home, Login, etc. in down bar) */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-neutral-200 py-3 px-6 shadow-[0_-5px_22px_rgba(0,0,0,0.06)] md:py-4">
        <div className="max-w-md mx-auto flex items-center justify-between">
          
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center gap-1 transition-colors duration-200 cursor-pointer ${activeTab === 'home' ? 'text-neutral-950 font-black' : 'text-neutral-400 hover:text-neutral-600'}`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[9px] uppercase tracking-widest font-black font-sans">Home</span>
          </button>

          <button
            onClick={() => setActiveTab('catalog')}
            className={`flex flex-col items-center gap-1 transition-colors duration-200 cursor-pointer ${activeTab === 'catalog' ? 'text-neutral-950 font-black' : 'text-neutral-400 hover:text-neutral-600'}`}
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="text-[9px] uppercase tracking-widest font-black font-sans">Catalog</span>
          </button>

          <button
            onClick={() => openCartDrawer('cart')}
            className="flex flex-col items-center gap-1 transition-colors duration-200 relative cursor-pointer text-neutral-950"
          >
            <div className="relative">
              <ShoppingCart className="w-5 h-5" />
              {cart.reduce((sum, i) => sum + i.quantity, 0) > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-rose-600 text-white text-[8px] font-black px-1.5 py-0.5 rounded-full flex items-center justify-center border border-white">
                  {cart.reduce((sum, i) => sum + i.quantity, 0)}
                </span>
              )}
            </div>
            <span className="text-[9px] uppercase tracking-widest font-black font-sans">My Cart</span>
          </button>

          <button
            onClick={() => openCartDrawer('wishlist')}
            className="flex flex-col items-center gap-1 transition-colors duration-200 relative cursor-pointer text-neutral-400 hover:text-neutral-650"
          >
            <div className="relative">
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-neutral-950 text-white text-[8px] font-black px-1.5 py-0.5 rounded-full flex items-center justify-center border border-white">
                  {wishlist.length}
                </span>
              )}
            </div>
            <span className="text-[9px] uppercase tracking-widest font-black font-sans">Wishlist</span>
          </button>

          {currentUser.loggedIn ? (
            <div className="flex items-center gap-1">
              {currentUser.role === 'admin' ? (
                <button
                  onClick={() => setActiveTab('admin')}
                  className={`flex flex-col items-center gap-1 transition-colors duration-200 cursor-pointer ${activeTab === 'admin' ? 'text-amber-600 font-black' : 'text-amber-800 hover:text-amber-950'}`}
                >
                  <Plus className="w-5 h-5" />
                  <span className="text-[9px] uppercase tracking-widest font-black font-sans">Admin</span>
                </button>
              ) : (
                <button
                  onClick={handleLogout}
                  className="flex flex-col items-center gap-1 transition-colors duration-200 cursor-pointer text-neutral-400 hover:text-rose-600"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="text-[9px] uppercase tracking-widest font-black font-sans">Logout</span>
                </button>
              )}
            </div>
          ) : (
            <button
              onClick={() => setIsAuthOpen(true)}
              className="flex flex-col items-center gap-1 transition-colors duration-200 cursor-pointer text-neutral-400 hover:text-neutral-650"
            >
              <UserIcon className="w-5 h-5" />
              <span className="text-[9px] uppercase tracking-widest font-black font-sans">Login</span>
            </button>
          )}

        </div>
      </div>

      {/* Floating Interactive Widgets (matching the bottom-left and bottom-right of the user's screenshot) */}
      <div className="fixed bottom-24 left-4 z-40 flex items-center gap-2 filter drop-shadow-md cursor-pointer group" onClick={() => window.location.href = 'mailto:nikson.chy@gmail.com'}>
        <div className="w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center transition-all duration-300 transform group-hover:scale-110">
          <MessageCircle className="w-6 h-6 fill-white text-emerald-500" />
        </div>
        <div className="bg-white border border-neutral-100 text-[10px] font-black text-neutral-900 px-3.5 py-1.5 rounded-full tracking-widest uppercase shadow-3xs transition-all duration-300 transform group-hover:translate-x-1">
          Contact us
        </div>
      </div>

      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-24 right-4 z-40 w-10 h-10 bg-neutral-400 hover:bg-neutral-500 text-white flex items-center justify-center rounded-none shadow-3xs transition-all duration-300 hover:-translate-y-1 cursor-pointer"
        title="Scroll to Top"
        aria-label="Scroll to Top"
      >
        <ChevronUp className="w-5 h-5" />
      </button>

    </div>
  );
}
