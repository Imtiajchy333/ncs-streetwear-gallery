import React, { useState } from 'react';
import { X, Mail, Lock, User as UserIcon, HelpCircle, Shield } from 'lucide-react';
import { User } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
  lang: 'EN' | 'BN';
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess, lang }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'user' | 'admin'>('user');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (mode === 'login') {
      if (!email || !password) {
        setErrorMsg(lang === 'EN' ? 'Please fill in all fields' : 'দয়া করে সবগুলো ঘর পূরণ করুন');
        return;
      }
      
      // Admin bypass or general user
      const isAdminEmail = email.toLowerCase() === 'admin@gmail.com' || role === 'admin';
      const authenticatedUser: User = {
        name: isAdminEmail ? (name || 'Admin Merchant') : (name || 'Imtiaj Chowdhury'),
        email: email,
        role: isAdminEmail ? 'admin' : 'user',
        loggedIn: true,
      };
      
      onLoginSuccess(authenticatedUser);
      setSuccessMsg(lang === 'EN' ? 'Logged in successfully!' : 'সফলভাবে লগইন করা হয়েছে!');
      setTimeout(() => {
        onClose();
        setSuccessMsg('');
      }, 1000);

    } else if (mode === 'signup') {
      if (!name || !email || !password) {
        setErrorMsg(lang === 'EN' ? 'Please fill in all fields' : 'দয়া করে সবগুলো ঘর পূরণ করুন');
        return;
      }
      const authenticatedUser: User = {
        name: name,
        email: email,
        role: role,
        loggedIn: true,
      };
      onLoginSuccess(authenticatedUser);
      setSuccessMsg(lang === 'EN' ? 'Account created successfully!' : 'অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে!');
      setTimeout(() => {
        onClose();
        setSuccessMsg('');
      }, 1000);

    } else {
      // Forgot Password demo
      if (!email) {
        setErrorMsg(lang === 'EN' ? 'Please enter your email' : 'আপনার ইমেইল আইডি দিন');
        return;
      }
      setSuccessMsg(
        lang === 'EN'
          ? 'OTP & Reset Link has been sent to your email.'
          : 'পাসওয়ার্ড রিসেট লিংক এবং ওটিপি আপনার ইমেইলে পাঠানো হয়েছে।'
      );
    }
  };

  const handleQuickLogin = (selectedRole: 'user' | 'admin') => {
    const defaultUser: User = selectedRole === 'admin' 
      ? { name: 'Admin Merchant', email: 'admin@gmail.com', role: 'admin', loggedIn: true }
      : { name: 'Imtiaj Chowdhury', email: 'imtiajchowdhury333@gmail.com', role: 'user', loggedIn: true };
    
    onLoginSuccess(defaultUser);
    setSuccessMsg(lang === 'EN' ? `Logged in as ${selectedRole}! ` : `কুইক লগইন হয়েছে: ${selectedRole === 'admin' ? 'অ্যাডমিন' : 'কাস্টমার'}!`);
    setTimeout(() => {
      onClose();
      setSuccessMsg('');
    }, 1000);
  };

  return (
    <div id="auth-modal" className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 transition-all animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-slate-100 flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div>
            <h3 className="font-semibold text-lg text-slate-800">
              {mode === 'login' && (lang === 'EN' ? 'Access Account' : 'অ্যাকাউন্টে প্রবেশ')}
              {mode === 'signup' && (lang === 'EN' ? 'Register Account' : 'নতুন অ্যাকাউন্ট তৈরি')}
              {mode === 'forgot' && (lang === 'EN' ? 'Reset Password' : 'পাসওয়ার্ড পুনরুদ্ধার')}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {lang === 'EN' ? 'Join our marketplace' : 'আমাদের অনলাইন সপ-এ স্বাগতম'}
            </p>
          </div>
          <button 
            id="close-auth-btn"
            onClick={onClose} 
            className="p-1 px-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Quick Sandbox Login Buttons */}
          <div className="mb-6 p-4 bg-neutral-100 border border-neutral-200">
            <span className="text-[10px] font-black text-neutral-800 block mb-2 uppercase tracking-widest font-mono">
              ⚡ {lang === 'EN' ? 'Staff & Customer Quick Access:' : 'স্টাফ ও কাস্টমার কুইক অ্যাক্সেস:'}
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                id="quick-buyer-login"
                type="button"
                onClick={() => handleQuickLogin('user')}
                className="py-1.5 px-3 bg-white hover:bg-blue-50 text-blue-700 text-xs font-medium border border-blue-200 rounded-lg shadow-2xs transition-all flex items-center justify-center gap-1.5"
              >
                <UserIcon className="w-3.5 h-3.5" />
                {lang === 'EN' ? 'Shopper Profile' : 'কাস্টমার প্রোফাইল'}
              </button>
              <button
                id="quick-admin-login"
                type="button"
                onClick={() => handleQuickLogin('admin')}
                className="py-1.5 px-3 bg-slate-800 hover:bg-slate-900 text-white text-xs font-medium rounded-lg shadow-2xs transition-all flex items-center justify-center gap-1.5"
              >
                <Shield className="w-3.5 h-3.5" />
                {lang === 'EN' ? 'Admin Portal' : 'অ্যাডমিন পোর্টাল'}
              </button>
            </div>
          </div>

          <div className="relative flex items-center mb-5">
            <div className="flex-grow border-t border-slate-200"></div>
            <span className="flex-shrink mx-4 text-xs text-slate-400 uppercase">{lang === 'EN' ? 'Or fill form' : 'অথবা ফর্মটি পূরণ করুন'}</span>
            <div className="flex-grow border-t border-slate-200"></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMsg && (
              <div className="p-3 bg-rose-50 text-rose-700 text-xs rounded-lg border border-rose-100">
                ⚠️ {errorMsg}
              </div>
            )}
            {successMsg && (
              <div className="p-3 bg-emerald-50 text-emerald-800 text-xs rounded-lg border border-emerald-100 font-medium">
                ✅ {successMsg}
              </div>
            )}

            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  {lang === 'EN' ? 'Full Name' : 'পূর্ণ নাম'}
                </label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    id="auth-name-input"
                    type="text"
                    required
                    placeholder={lang === 'EN' ? 'John Doe' : 'ইমতিয়াজ চৌধুরী'}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-9 w-full text-sm p-2 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                {lang === 'EN' ? 'Email Address' : 'ইমেইল এড্রেস'}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  id="auth-email-input"
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-9 w-full text-sm p-2 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
            </div>

            {mode !== 'forgot' && (
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-medium text-slate-600">
                    {lang === 'EN' ? 'Choose Password' : 'পাসওয়ার্ড দিন'}
                  </label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => setMode('forgot')}
                      className="text-xs text-blue-600 hover:underline"
                    >
                      {lang === 'EN' ? 'Forgot Password?' : 'পাসওয়ার্ড ভুলে গেছেন?'}
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    id="auth-password-input"
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-9 w-full text-sm p-2 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                </div>
              </div>
            )}

            {mode !== 'forgot' && (
              <div className="flex items-center gap-4 py-1">
                <span className="text-xs font-medium text-slate-500">
                  {lang === 'EN' ? 'Sign in as:' : 'লগইন টাইপ:'}
                </span>
                <label className="inline-flex items-center text-xs">
                  <input
                    type="radio"
                    name="role"
                    checked={role === 'user'}
                    onChange={() => setRole('user')}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-1.5 text-slate-600">{lang === 'EN' ? 'Buyer' : 'ক্রেতা'}</span>
                </label>
                <label className="inline-flex items-center text-xs">
                  <input
                    type="radio"
                    name="role"
                    checked={role === 'admin'}
                    onChange={() => setRole('admin')}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-1.5 text-slate-600">{lang === 'EN' ? 'Admin' : 'বিক্রেতা/অ্যাডমিন'}</span>
                </label>
              </div>
            )}

            <button
              id="auth-submit-btn"
              type="submit"
              className="w-full mt-2 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-xl shadow-xs transition-colors hover:shadow-md cursor-pointer"
            >
              {mode === 'login' && (lang === 'EN' ? 'Sign In Securely' : 'নিরাপদে লগইন করুন')}
              {mode === 'signup' && (lang === 'EN' ? 'Register New Profile' : 'রেজিস্ট্রেশন করুন')}
              {mode === 'forgot' && (lang === 'EN' ? 'Generate Reset Payload' : 'পাসওয়ার্ড রিসেট করুন')}
            </button>
          </form>

          {/* Bottom Switch */}
          <div className="mt-6 pt-5 border-t border-slate-100 text-center text-xs text-slate-500">
            {mode === 'login' && (
              <p>
                {lang === 'EN' ? "Don't have an account yet?" : 'আপনার কি কোনো অ্যাকাউন্ট নেই?'}{' '}
                <button type="button" onClick={() => setMode('signup')} className="font-semibold text-blue-600 hover:underline">
                  {lang === 'EN' ? 'Sign Up' : 'নতুন তৈরি করুন'}
                </button>
              </p>
            )}
            {mode === 'signup' && (
              <p>
                {lang === 'EN' ? 'Already have an account?' : 'পূর্বেই অ্যাকাউন্ট করা আছে?'}{' '}
                <button type="button" onClick={() => setMode('login')} className="font-semibold text-blue-600 hover:underline">
                  {lang === 'EN' ? 'Log In' : 'লগইন করুন'}
                </button>
              </p>
            )}
            {mode === 'forgot' && (
              <button type="button" onClick={() => setMode('login')} className="font-semibold text-blue-600 hover:underline">
                {lang === 'EN' ? 'Back to Sign In' : 'লগইন পেজে ফিরে যান'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
