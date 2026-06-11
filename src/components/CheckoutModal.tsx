import React, { useState } from 'react';
import { X, ShieldCheck, CreditCard, Smartphone, Check, ShoppingBag, Truck } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  customerEmail: string;
  customerName: string;
  onPaymentSuccess: (paymentMethod: 'Stripe' | 'SSLCommerz' | 'Cash on Delivery', address: string) => void;
  lang: 'EN' | 'BN';
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cart,
  customerEmail,
  customerName,
  onPaymentSuccess,
  lang,
}: CheckoutModalProps) {
  const [method, setMethod] = useState<'Stripe' | 'SSLCommerz' | 'COD'>('Stripe');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  
  // Stripe form fields
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('321');
  
  // SSLCommerz mobile banking selectors
  const [selectedWallet, setSelectedWallet] = useState<'bKash' | 'Nagad' | 'Rocket'>('bKash');
  const [walletPhone, setWalletPhone] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const formatPrice = (price: number) => {
    return lang === 'EN' ? `৳${price.toLocaleString()}` : `৳${price.toLocaleString('bn-BD')}`;
  };

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address || !phone) {
      alert(lang === 'EN' ? 'Please complete your address and phone number.' : 'দয়া করে আপনার ঠিকানা এবং ফোন নম্বর দিন।');
      return;
    }

    setIsLoading(true);

    // Simulate API calls
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      
      setTimeout(() => {
        const methodMap: Record<'Stripe' | 'SSLCommerz' | 'COD', 'Stripe' | 'SSLCommerz' | 'Cash on Delivery'> = {
          Stripe: 'Stripe',
          SSLCommerz: 'SSLCommerz',
          COD: 'Cash on Delivery',
        };
        onPaymentSuccess(methodMap[method], address);
        setIsSuccess(false);
        onClose();
      }, 2000);
    }, 1800);
  };

  return (
    <div id="checkout-modal" className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 transition-all animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden border border-slate-100 flex flex-col md:flex-row h-[90vh] md:h-auto max-h-[850px]">
        
        {/* Left Side: Order Summary & Info */}
        <div className="w-full md:w-5/12 bg-slate-50 p-6 border-b md:border-b-0 md:border-r border-slate-100 overflow-y-auto">
          <h3 className="font-semibold text-slate-800 text-base mb-4 flex items-center gap-1.5 border-b border-slate-200 pb-2">
            <ShoppingBag className="w-4 h-4 text-blue-600" />
            {lang === 'EN' ? 'Order Summary' : 'অর্ডারের বিবরণ'}
          </h3>

          <div className="space-y-3 mb-6 max-h-[160px] md:max-h-[300px] overflow-y-auto pr-1">
            {cart.map((item) => (
              <div key={item.product.id} className="flex gap-2.5 items-center bg-white p-2 border border-slate-100 rounded-lg">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 object-cover rounded-md bg-slate-100"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-11px font-semibold text-slate-800 truncate">
                    {lang === 'EN' ? item.product.name : item.product.nameBN}
                  </h4>
                  <span className="text-10px text-slate-500 block">
                    {formatPrice(item.product.price)} × {item.quantity}
                  </span>
                </div>
                <span className="text-11px font-bold text-slate-800">
                  {formatPrice(item.product.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-200 pt-4 space-y-2 text-xs">
            <div className="flex justify-between text-slate-500">
              <span>{lang === 'EN' ? 'Subtotal' : 'সাবটোটাল'}</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>{lang === 'EN' ? 'Delivery Fee' : 'ডেলিভারি চার্জ'}</span>
              <span className="text-emerald-600 font-bold">{lang === 'EN' ? 'FREE' : 'ফ্রি'}</span>
            </div>
            <div className="flex justify-between font-bold text-sm text-slate-800 pt-1 border-t border-slate-200">
              <span>{lang === 'EN' ? 'Grand Total' : 'সর্বমোট'}</span>
              <span className="text-blue-600 text-base">{formatPrice(cartTotal)}</span>
            </div>
          </div>

          {/* Secure Badge */}
          <div className="mt-6 p-3.5 bg-emerald-50 rounded-xl border border-emerald-100 flex gap-2.5 items-start">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h5 className="text-11px font-bold text-emerald-800">
                {lang === 'EN' ? 'Secure Transaction' : 'নিরাপদ গেটওয়ে পেমেন্ট'}
              </h5>
              <p className="text-10px text-emerald-700/85 leading-relaxed mt-0.5">
                {lang === 'EN' 
                  ? 'Your billing info is secure. This sandbox processes simulated Stripe / SSLCommerz parameters securely.'
                  : 'আপনার পেমেন্ট বিবরণ সম্পূর্ণ এনক্রিপ্টেড। এই স্যান্ডবক্সটি সিমুলেটেড পেমেন্ট সম্পন্ন করবে।'}
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Shipping & Method Details Form */}
        <div className="flex-1 p-6 overflow-y-auto flex flex-col relative bg-white">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-slate-800 text-base">
              {lang === 'EN' ? 'Billing & Payment Details' : 'বিলিং ও পেমেন্ট বিবরণ'}
            </h3>
            <button
              onClick={onClose}
              className="p-1 px-2.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-150 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {isSuccess ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8 transition-all animate-scale-in">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-4 border border-emerald-100">
                <Check className="w-8 h-8 stroke-[3]" />
              </div>
              <h4 className="font-bold text-slate-800 text-lg">
                {lang === 'EN' ? 'Payment Approved!' : 'পেমেন্ট সফল হয়েছে!'}
              </h4>
              <p className="text-xs text-slate-500 mt-1 max-w-sm">
                {lang === 'EN' 
                  ? 'Your transaction has completed successfully. Booking order ID in our systems now...'
                  : 'আপনার ট্রানজেকশন সফলভাবে সম্পন্ন হয়েছে। সিস্টেমে অর্ডার তৈরি করা হচ্ছে...'}
              </p>
            </div>
          ) : (
            <form onSubmit={handlePay} className="space-y-4 flex-1 flex flex-col justify-between">
              
              {/* Shipping fields */}
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-10px font-semibold text-slate-500 mb-1">
                      {lang === 'EN' ? 'Client Name' : 'গ্রাহকের নাম'}
                    </label>
                    <input
                      type="text"
                      disabled
                      value={customerName || 'Shopper Profile'}
                      className="w-full text-xs p-2 bg-slate-50 text-slate-500 border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-10px font-semibold text-slate-500 mb-1">
                      {lang === 'EN' ? 'Client Email' : 'ইমেইল কন্টাক্ট'}
                    </label>
                    <input
                      type="text"
                      disabled
                      value={customerEmail || 'imtiaj@gmail.com'}
                      className="w-full text-xs p-2 bg-slate-50 text-slate-500 border border-slate-200 rounded-lg"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-10px font-semibold text-slate-600 mb-1">
                      {lang === 'EN' ? 'Local Phone Number *' : 'মোবাইল নম্বর *'}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="017XXXXXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full text-xs p-2 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-10px font-semibold text-slate-600 mb-1">
                      {lang === 'EN' ? 'Shipping Address *' : 'ডেলিভারি ঠিকানা *'}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={lang === 'EN' ? 'House 22, Road 4, Banani, Dhaka' : 'মিরপুর-১০, ঢাকা'}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full text-xs p-2 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Methods selector tabs */}
              <div className="mt-4">
                <label className="block text-10px font-semibold text-slate-500 mb-2">
                  {lang === 'EN' ? 'SELECT PAYMENT GATEWAY METHOD' : 'পেমেন্ট গেটওয়ে পদ্ধতি নির্বাচন করুন'}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setMethod('Stripe')}
                    className={`p-3 border rounded-xl flex flex-col items-center justify-center gap-1.5 transition-all text-center ${
                      method === 'Stripe'
                        ? 'border-blue-500 bg-blue-50 text-blue-700 font-bold'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 shrink-0" />
                    <span className="text-10px uppercase tracking-wide">Stripe Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMethod('SSLCommerz')}
                    className={`p-3 border rounded-xl flex flex-col items-center justify-center gap-1.5 transition-all text-center ${
                      method === 'SSLCommerz'
                        ? 'border-fuchsia-500 bg-fuchsia-50 text-fuchsia-700 font-bold'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    <Smartphone className="w-5 h-5 shrink-0" />
                    <span className="text-10px uppercase tracking-wide">SSLCommerz</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMethod('COD')}
                    className={`p-3 border rounded-xl flex flex-col items-center justify-center gap-1.5 transition-all text-center ${
                      method === 'COD'
                        ? 'border-slate-700 bg-slate-50 text-slate-800 font-bold'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    <Truck className="w-5 h-5 shrink-0" />
                    <span className="text-10px uppercase tracking-wide">Cash (COD)</span>
                  </button>
                </div>
              </div>

              {/* Dynamic Sub-form blocks */}
              <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl flex-1 flex flex-col justify-center min-h-[140px]">
                {method === 'Stripe' && (
                  <div className="space-y-2.5 animate-fade-in text-xs">
                    <p className="text-10px font-semibold text-slate-400 uppercase tracking-wider mb-1">
                      {lang === 'EN' ? '💳 STRIPE CARD SIMULATION DETAILS' : '💳 স্ট্রাইপ ক্রেডিট/ডেবিট কার্ড ডেমো'}
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="col-span-3">
                        <label className="text-9px font-bold text-slate-500 block mb-0.5">{lang === 'EN' ? 'CARD NUMBER *' : 'কার্ড নম্বর *'}</label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full p-2 bg-white border border-slate-200 rounded text-xs focus:ring-1 focus:ring-blue-500"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="text-9px font-bold text-slate-500 block mb-0.5">{lang === 'EN' ? 'EXPIRY DATE *' : 'মেয়াদ উত্তীর্ণের তারিখ *'}</label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full p-2 bg-white border border-slate-200 rounded text-xs focus:ring-1 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="text-9px font-bold text-slate-500 block mb-0.5">CVC / CVV *</label>
                        <input
                          type="text"
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value)}
                          className="w-full p-2 bg-white border border-slate-200 rounded text-xs focus:ring-1 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {method === 'SSLCommerz' && (
                  <div className="space-y-3 animate-fade-in text-xs">
                    <p className="text-10px font-semibold text-fuchsia-600 uppercase tracking-wider">
                      {lang === 'EN' ? '📱 SSLCOMMERZ MOBILE WALLET OPTIONS' : '📱 এসএসএলকমার্জ মোবাইল ফাইনান্সিয়াল সার্ভিস'}
                    </p>
                    
                    <div className="flex gap-2">
                      {['bKash', 'Nagad', 'Rocket'].map((wallet) => (
                        <button
                          key={wallet}
                          type="button"
                          onClick={() => setSelectedWallet(wallet as any)}
                          className={`flex-1 py-2 text-xs font-semibold rounded-lg border text-center transition-all ${
                            selectedWallet === wallet
                              ? 'border-fuchsia-500 bg-fuchsia-100 text-fuchsia-700'
                              : 'bg-white border-slate-200 text-slate-600'
                          }`}
                        >
                          {wallet}
                        </button>
                      ))}
                    </div>

                    <div>
                      <label className="text-9px font-bold text-slate-500 block mb-0.5">
                        {lang === 'EN' ? `${selectedWallet} WALLET NUMBER` : `আপনার ${selectedWallet} ওয়ালেট বা ফোন নম্বর`}
                      </label>
                      <input
                        type="text"
                        required={method === 'SSLCommerz'}
                        placeholder="01XXXXXXXXX"
                        value={walletPhone}
                        onChange={(e) => setWalletPhone(e.target.value)}
                        className="w-full p-2 bg-white border border-slate-200 rounded text-xs focus:ring-1 focus:ring-fuchsia-400 focus:outline-hidden"
                      />
                    </div>
                  </div>
                )}

                {method === 'COD' && (
                  <div className="text-center p-3 animate-fade-in text-xs">
                    <p className="text-emerald-700 font-bold text-sm">
                      📦 {lang === 'EN' ? 'Cash on Delivery' : 'ক্যাশ অন ডেলিভারি (COD)'}
                    </p>
                    <p className="text-slate-500 text-xs mt-1 leading-relaxed max-w-sm mx-auto">
                      {lang === 'EN' 
                        ? 'Pay with cash upon receipt of baggage items at your doorstep. No prepayment required.'
                        : 'আপনার দোরগোড়ায় অর্ডারটি হাতে পেয়ে দেখে ক্যাশ পরিশোধ করুন। কোনো অগ্রিম পেমেন্ট ফি প্রয়োজন নেই।'}
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-3 text-white text-sm font-semibold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                    method === 'Stripe' ? 'bg-blue-600 hover:bg-blue-700' :
                    method === 'SSLCommerz' ? 'bg-fuchsia-600 hover:bg-fuchsia-700' :
                    'bg-slate-800 hover:bg-slate-900'
                  }`}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>{lang === 'EN' ? 'Contacting Bank Gateway...' : 'গেটওয়ে পেমেন্ট কানেক্ট করা হচ্ছে...'}</span>
                    </div>
                  ) : (
                    <>
                      <span>
                        {lang === 'EN' 
                          ? `Pay & Finalize ${formatPrice(cartTotal)}` 
                          : `${formatPrice(cartTotal)} পেমেন্ট সম্পন্ন করুন`}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}
