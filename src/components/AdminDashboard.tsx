import React, { useState } from 'react';
import { Plus, Trash2, Edit3, ShoppingBag, DollarSign, Package, AlertTriangle, ChevronRight, Check } from 'lucide-react';
import { Product, Order } from '../types';

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  onAddProduct: (newProduct: Product) => void;
  onDeleteProduct: (id: string) => void;
  onUpdateOrderStatus: (id: string, status: Order['status']) => void;
  lang: 'EN' | 'BN';
}

export default function AdminDashboard({
  products,
  orders,
  onAddProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  lang,
}: AdminDashboardProps) {
  const [activeSubTab, setActiveSubTab] = useState<'products' | 'orders'>('products');
  
  // New Product Form States
  const [newName, setNewName] = useState('');
  const [newNameBN, setNewNameBN] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newDescBN, setNewDescBN] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newCategory, setNewCategory] = useState("Oversized Tees");
  const [newCategoryBN, setNewCategoryBN] = useState("ওভারসাইজড টি-শার্ট");
  const [newImage, setNewImage] = useState('https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600');
  const [newStock, setNewStock] = useState('25');
  const [isAdding, setIsAdding] = useState(false);

  // Stats Calculations
  const totalRevenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.total, 0);
  
  const lowStockProducts = products.filter((p) => p.stock <= 8);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newNameBN || !newPrice || !newStock) {
      alert(lang === 'EN' ? 'Please fill core slots.' : 'দয়া করে সাধারণ ঘরের তথ্য পূরণ করুন।');
      return;
    }

    const newProd: Product = {
      id: `prod-custom-${Date.now()}`,
      name: newName,
      nameBN: newNameBN,
      description: newDesc || 'No English review description provided.',
      descriptionBN: newDescBN || 'কোনো বাংলা রিভিউ বিবরণ দেওয়া হয়নি।',
      price: parseFloat(newPrice),
      category: newCategory,
      categoryBN: newCategory === "Oversized Tees"
        ? "ওভারসাইজড টি-শার্ট"
        : newCategory === "Graphic Tees"
          ? "গ্রাফিক টি-শার্ট"
          : newCategory === "Polo Shirts"
            ? "পোলো শার্ট"
            : "বেসিক টি-শার্ট",
      image: newImage || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600',
      stock: parseInt(newStock) || 10,
      rating: 4.5,
      reviewsCount: 1,
    };

    onAddProduct(newProd);
    setIsAdding(false);
    
    // Reset Form
    setNewName('');
    setNewNameBN('');
    setNewDesc('');
    setNewDescBN('');
    setNewPrice('');
    setNewStock('25');
  };

  const formatPrice = (price: number) => {
    return lang === 'EN' ? `৳${price.toLocaleString()}` : `৳${price.toLocaleString('bn-BD')}`;
  };

  return (
    <div className="bg-white rounded-2xl shadow-xs border border-slate-100 p-6">
      
      {/* Intro Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            📊 {lang === 'EN' ? 'Merchant Control Backoffice' : 'অ্যাডমিন কন্ট্রোল ড্যাশবোর্ড'}
          </h2>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            {lang === 'EN' 
              ? 'Add inventory, delete stock, trace client transactions, and update order lifecycles.'
              : 'নতুন সামগ্রী যুক্ত করুন, স্টক ট্রাক করুন, অর্ডার ডেলিভারি নিয়ন্ত্রণ করুন এবং ব্যবসার পরিসংখ্যান পর্যবেক্ষণ করুন।'}
          </p>
        </div>

        {/* Dashboard quick switches */}
        <div className="bg-slate-100 p-1 rounded-xl flex gap-1">
          <button
            onClick={() => setActiveSubTab('products')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeSubTab === 'products'
                ? 'bg-white text-slate-800 shadow-xs'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {lang === 'EN' ? 'Manage Inventory' : 'ইনভেন্টরি ম্যানেজমেন্ট'}
          </button>
          <button
            onClick={() => setActiveSubTab('orders')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeSubTab === 'orders'
                ? 'bg-white text-slate-800 shadow-xs'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {lang === 'EN' ? 'Track Orders' : 'অর্ডার ও ট্র্যাকিং'}
            <span className="ml-1 px-1.5 py-0.2 bg-rose-600 text-white rounded-full text-10px">
              {orders.filter((o) => o.status === 'Pending').length}
            </span>
          </button>
        </div>
      </div>

      {/* Stats Summary Panel */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <span className="text-10px text-slate-500 block uppercase tracking-wide">
              {lang === 'EN' ? 'Total Sales Volume' : 'সর্বমোট বিক্রয়'}
            </span>
            <span className="text-base font-bold text-slate-800">{formatPrice(totalRevenue)}</span>
          </div>
        </div>

        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <span className="text-10px text-slate-500 block uppercase tracking-wide">
              {lang === 'EN' ? 'Orders Placed' : 'মোট অর্ডার'}
            </span>
            <span className="text-base font-bold text-slate-800">{orders.length}</span>
          </div>
        </div>

        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
            <Package className="w-5 h-5" />
          </div>
          <div>
            <span className="text-10px text-slate-500 block uppercase tracking-wide">
              {lang === 'EN' ? 'Active SKU Catalog' : 'মোট ইউনিক ক্যাটাগরি'}
            </span>
            <span className="text-base font-bold text-slate-800">{products.length} Items</span>
          </div>
        </div>

        <div className="p-4 bg-yellow-50/70 rounded-xl border border-yellow-100 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-yellow-100 text-yellow-700 flex items-center justify-center font-bold">
            <AlertTriangle className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="text-10px text-yellow-800 block uppercase tracking-wide">
              {lang === 'EN' ? 'Low Stock Alerts' : 'স্টক শেষ প্রায়'}
            </span>
            <span className="text-base font-bold text-yellow-900">{lowStockProducts.length} SKU limits</span>
          </div>
        </div>
      </div>

      {activeSubTab === 'products' ? (
        <div id="admin-inventory" className="space-y-6">
          {/* Section Header */}
          <div className="flex justify-between items-center bg-slate-50 p-3.5 border border-slate-100 rounded-xl">
            <div>
              <h4 className="font-semibold text-sm text-slate-800">
                {lang === 'EN' ? 'Inventory List' : 'মজুদ সামগ্রী তালিকা'}
              </h4>
              <p className="text-11px text-slate-500">
                {lang === 'EN' ? 'Click trash button to destroy items permanently.' : 'আইটেম স্থায়ীভাবে ডিলিট করতে ট্র্যাশ বিন সিলেক্ট করুন।'}
              </p>
            </div>
            <button
              id="add-stock-btn"
              onClick={() => setIsAdding(!isAdding)}
              className="py-1.5 px-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-2xs flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isAdding ? (lang === 'EN' ? 'Hide Drawer' : 'ফর্ম লুকান') : (lang === 'EN' ? 'Add Store Stock' : 'নতুন প্রোডাক্ট যুক্ত করুন')}</span>
            </button>
          </div>

          {/* Expandable Add Product Form */}
          {isAdding && (
            <form onSubmit={handleSubmit} className="p-5 border border-dashed border-blue-200 bg-blue-50/15 rounded-xl space-y-4 animate-scale-in">
              <h4 className="font-bold text-xs text-blue-700 uppercase tracking-wider">
                📥 {lang === 'EN' ? 'Deploy New Product to Client Market' : 'পণ্য বিবরণী ফরম'}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-10px text-slate-600 font-bold uppercase mb-1">
                    {lang === 'EN' ? 'Product Name (English) *' : 'পণ্যের নাম (ইংরেজি) *'}
                  </label>
                  <input
                    id="new-name-en"
                    required
                    type="text"
                    placeholder="e.g. Asus ProArt Studiobook 16"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full text-xs p-2 border border-slate-200 bg-white rounded-lg focus:ring-1 focus:ring-blue-500/30"
                  />
                </div>
                <div>
                  <label className="block text-10px text-slate-600 font-bold uppercase mb-1">
                    {lang === 'EN' ? 'Product Name (Bengali) *' : 'পণ্যের নাম (বাংলা) *'}
                  </label>
                  <input
                    id="new-name-bn"
                    required
                    type="text"
                    placeholder="যেমনঃ আসুস প্রোআর্ট স্টুডিওবুক ১৬ ল্যাপটপ"
                    value={newNameBN}
                    onChange={(e) => setNewNameBN(e.target.value)}
                    className="w-full text-xs p-2 border border-slate-200 bg-white rounded-lg focus:ring-1 focus:ring-blue-500/30"
                  />
                </div>
                
                <div>
                  <label className="block text-10px text-slate-600 font-bold uppercase mb-1">
                    {lang === 'EN' ? 'Review Description (English)' : 'বর্ণনা কন্টেন্ট (ইংরেজি)'}
                  </label>
                  <textarea
                    rows={2}
                    placeholder="A professional content creator laptop for designers."
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    className="w-full text-xs p-2 border border-slate-200 bg-white rounded-lg focus:ring-1 focus:ring-blue-500/30"
                  />
                </div>
                <div>
                  <label className="block text-10px text-slate-600 font-bold uppercase mb-1">
                    {lang === 'EN' ? 'Review Description (Bengali)' : 'বর্ণনা কন্টেন্ট (বাংলা)'}
                  </label>
                  <textarea
                    rows={2}
                    placeholder="ডিজাইনারদের জন্য তৈরি একটি প্রফেশনাল কন্টেন্ট ক্রিয়েটর ল্যাপটপ।"
                    value={newDescBN}
                    onChange={(e) => setNewDescBN(e.target.value)}
                    className="w-full text-xs p-2 border border-slate-200 bg-white rounded-lg focus:ring-1 focus:ring-blue-500/30"
                  />
                </div>

                <div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-10px text-slate-600 font-bold uppercase mb-1">
                        {lang === 'EN' ? 'Price (BDT) *' : 'মূল্য (টাকা) *'}
                      </label>
                      <input
                        id="new-price"
                        required
                        type="number"
                        placeholder="185000"
                        value={newPrice}
                        onChange={(e) => setNewPrice(e.target.value)}
                        className="w-full text-xs p-2 border border-slate-200 bg-white rounded-lg focus:ring-1 focus:ring-blue-500/30"
                      />
                    </div>
                    <div>
                      <label className="block text-10px text-slate-600 font-bold uppercase mb-1">
                        {lang === 'EN' ? 'Initial Stock' : 'মূল মজুদ সংখ্যা'}
                      </label>
                      <input
                        id="new-stock"
                        required
                        type="number"
                        placeholder="25"
                        value={newStock}
                        onChange={(e) => setNewStock(e.target.value)}
                        className="w-full text-xs p-2 border border-slate-200 bg-white rounded-lg focus:ring-1 focus:ring-blue-500/30"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-10px text-slate-600 font-bold uppercase mb-1">
                        {lang === 'EN' ? 'Interactive Category' : 'পণ্য বিভাগ'}
                      </label>
                      <select
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        className="w-full text-xs p-2 border border-slate-200 bg-white rounded-lg focus:ring-1 focus:ring-blue-500/30"
                      >
                        <option value="Oversized Tees">Oversized Tees</option>
                        <option value="Graphic Tees">Graphic Tees</option>
                        <option value="Polo Shirts">Polo Shirts</option>
                        <option value="Essential Basics">Essential Basics</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-10px text-slate-600 font-bold uppercase mb-1">
                        {lang === 'EN' ? 'Cover Image (URL)' : 'কভার ছবির লিংক'}
                      </label>
                      <input
                        type="text"
                        value={newImage}
                        onChange={(e) => setNewImage(e.target.value)}
                        className="w-full text-xs p-2 border border-slate-200 bg-white rounded-lg focus:ring-1 focus:ring-blue-500/30 font-mono text-[10px]"
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end pt-2">
                <button
                  id="submit-product-btn"
                  type="submit"
                  className="py-2 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  {lang === 'EN' ? 'Save and Publish Product' : 'পণ্যটি স্টোরে যোগ করুন'}
                </button>
              </div>
            </form>
          )}

          {/* Inventory Table List */}
          <div className="overflow-x-auto border border-slate-100 rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider border-b border-slate-100">
                <tr>
                  <th className="p-3 font-semibold">{lang === 'EN' ? 'Product Info' : 'পণ্যের বিবরণ'}</th>
                  <th className="p-3 font-semibold text-center">{lang === 'EN' ? 'Category' : 'বিভাগ'}</th>
                  <th className="p-3 font-semibold text-right">{lang === 'EN' ? 'Price' : 'মূল্য'}</th>
                  <th className="p-3 font-semibold text-center">{lang === 'EN' ? 'Stock Left' : 'মজুদ'}</th>
                  <th className="p-3 font-semibold text-center">{lang === 'EN' ? 'Actions' : 'অ্যাকশন'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 flex gap-3 items-center">
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 object-cover rounded-md bg-white border border-slate-100 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-slate-800 truncate max-w-[200px]">
                          {lang === 'EN' ? product.name : product.nameBN}
                        </p>
                        <span className="text-[10px] text-slate-400 block font-mono">
                          ID: {product.id}
                        </span>
                      </div>
                    </td>
                    <td className="p-3 text-center">
                      <span className="py-0.5 px-2 bg-slate-100 text-slate-600 text-[10px] rounded-full font-medium">
                        {lang === 'EN' ? product.category : product.categoryBN}
                      </span>
                    </td>
                    <td className="p-3 text-right font-semibold text-blue-600">
                      {formatPrice(product.price)}
                    </td>
                    <td className="p-3 text-center">
                      <span className={`py-0.5 px-2 rounded-full font-bold text-[10px] ${
                        product.stock <= 5 
                          ? 'bg-red-50 text-red-600 font-bold border border-red-100 animate-pulse'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}>
                        {product.stock} pcs
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => onDeleteProduct(product.id)}
                        className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors"
                        title={lang === 'EN' ? 'Trash item' : 'পণ্য মুছে ফেলুন'}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div id="admin-orders" className="space-y-4">
          <h4 className="font-semibold text-sm text-slate-850 pb-2 border-b border-slate-100 shadow-3xs">
            {lang === 'EN' ? 'Track Inflow Purchase Receipts' : 'কাস্টমার রিসিট ও অর্ডার ম্যানেজমেন্ট'}
          </h4>

          {orders.length === 0 ? (
            <div className="text-center p-8 bg-slate-50 rounded-xl border">
              <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="text-xs text-slate-500">{lang === 'EN' ? 'No orders have been received yet.' : 'এখনো কোনো অর্ডার পাওয়া যায়নি।'}</p>
            </div>
          ) : (
            <div className="overflow-x-auto border border-slate-100 rounded-xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider border-b border-slate-100">
                  <tr>
                    <th className="p-3 font-semibold">{lang === 'EN' ? 'Order ID & Date' : 'অর্ডার আইডি'}</th>
                    <th className="p-3 font-semibold">{lang === 'EN' ? 'Customer Profile' : 'ক্রেতার নাম'}</th>
                    <th className="p-3 font-semibold">{lang === 'EN' ? 'Ordered Items' : 'পণ্য সমূহ'}</th>
                    <th className="p-3 font-semibold text-right">{lang === 'EN' ? 'Total Payable' : 'টোটাল মূল্য'}</th>
                    <th className="p-3 font-semibold text-center">{lang === 'EN' ? 'Status' : 'স্ট্যাটাস'}</th>
                    <th className="p-3 font-semibold text-center">{lang === 'EN' ? 'Update Lifecycle' : 'অফিস পরিবর্তন'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-3">
                        <span className="font-mono text-xs font-bold text-slate-800 block">#{order.id}</span>
                        <span className="text-[10px] text-slate-400 font-mono block">{order.date}</span>
                      </td>
                      <td className="p-3">
                        <p className="font-semibold text-slate-800">{order.customerName}</p>
                        <p className="text-[10px] text-slate-500 font-mono">{order.customerEmail}</p>
                      </td>
                      <td className="p-3">
                        <div className="max-w-[200px] text-[11px] text-slate-600 line-clamp-2 leading-tight">
                          {order.items.map((i) => (
                            <div key={i.productName}>
                              • {lang === 'EN' ? i.productName : i.productNameBN} <span className="font-semibold">({i.quantity} Qty)</span>
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="p-3 text-right font-bold text-slate-800">
                        {formatPrice(order.total)}
                        <span className="block text-[10px] font-semibold text-orange-600">
                          {order.paymentMethod}
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        <span className={`py-0.5 px-2 rounded-full font-bold text-[10px] inline-block ${
                          order.status === 'Pending' ? 'bg-orange-50 text-orange-600 border border-orange-100' :
                          order.status === 'Shipped' ? 'bg-blue-50 text-blue-600 border border-blue-100' :
                          order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                          'bg-slate-100 text-slate-400'
                        }`}>
                          {lang === 'EN' ? order.status : (
                            order.status === 'Pending' ? 'পেন্ডিং' :
                            order.status === 'Shipped' ? 'শিপড্' :
                            order.status === 'Delivered' ? 'ডেলিভারড্' : 'বাতিল'
                          )}
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        <div className="flex gap-1 justify-center">
                          {order.status === 'Pending' && (
                            <button
                              onClick={() => onUpdateOrderStatus(order.id, 'Shipped')}
                              className="py-1 px-2.5 bg-blue-600 hover:bg-blue-700 text-white text-[10px] rounded-md shadow-2xs font-bold transition-all flex items-center gap-0.5 cursor-pointer"
                            >
                              <span>Ship It</span>
                              <ChevronRight className="w-3 h-3" />
                            </button>
                          )}
                          {order.status === 'Shipped' && (
                            <button
                              onClick={() => onUpdateOrderStatus(order.id, 'Delivered')}
                              className="py-1 px-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] rounded-md shadow-2xs font-bold transition-all flex items-center gap-0.5 cursor-pointer"
                            >
                              <Check className="w-3 h-3" />
                              <span>Deliver</span>
                            </button>
                          )}
                          {order.status !== 'Delivered' && order.status !== 'Cancelled' && (
                            <button
                              onClick={() => onUpdateOrderStatus(order.id, 'Cancelled')}
                              className="py-1 px-1.5 hover:bg-rose-50 text-rose-500 text-[10px] rounded-md border border-rose-100 font-medium transition-all cursor-pointer"
                            >
                              Cancel
                            </button>
                          )}
                          {(order.status === 'Delivered' || order.status === 'Cancelled') && (
                            <span className="text-[10px] text-slate-400 font-semibold uppercase">{lang === 'EN' ? 'No Action' : 'নিষ্ক্রিয়'}</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
