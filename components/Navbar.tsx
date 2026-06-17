'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { 
  Server, Globe, Database, Cpu, Cloud, ShieldCheck, 
  HelpCircle, ChevronDown, Menu, X, ShoppingCart, User, 
  Activity, BookOpen, MessageSquare, Award, Info, LogOut, Zap, Link2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const pathname = usePathname();
  const { cart, user, removeFromCart, checkoutCart, logoutUser, loginUser } = useApp();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<'hosting' | 'company' | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authEmail, setAuthEmail] = useState('');
  const [authName, setAuthName] = useState('');
  const [authIsRegister, setAuthIsRegister] = useState(false);

  // Quick total cost calculation
  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = () => {
    if (!user) {
      setAuthIsRegister(false);
      setShowAuthModal(true);
      setCartOpen(false);
      return;
    }
    const result = checkoutCart();
    if (result.success) {
      setCartOpen(false);
      alert('Order Placed Successfully! Your enterprise services are now provisioned. View them in the client dashboard (Support Area).');
    } else {
      alert(result.error);
    }
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail) return;
    if (authIsRegister) {
      loginUser(authEmail, authName || authEmail.split('@')[0]);
    } else {
      loginUser(authEmail, authEmail.split('@')[0]);
    }
    setShowAuthModal(false);
    setAuthEmail('');
    setAuthName('');
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-slate-950/70 backdrop-blur-md shadow-sm">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" id="main-navbar-container">
          
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2" id="nav-brand-logo">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 text-white shadow-lg shadow-indigo-500/20">
              <Server className="h-5.5 w-5.5" />
              <div className="absolute -top-1 -right-1 h-3.5 w-3.5 animate-pulse rounded-full border-2 border-slate-950 bg-emerald-400" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-xl font-bold tracking-tight text-white sm:text-2xl">
                HOST<span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">BABYNA</span>
              </span>
              <span className="font-mono text-[9px] tracking-widest text-indigo-300 uppercase -mt-1 hidden" style={{ backgroundColor: '#403434' }}></span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1" id="nav-desktop-links">
            <Link 
              href="/" 
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${pathname === '/' ? 'text-indigo-400 bg-white/5' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}
            >
              Home
            </Link>

            {/* Hosting services Mega Menu */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveMegaMenu('hosting')}
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <button 
                className={`flex items-center space-x-1 rounded-lg px-4 py-2 text-sm font-medium transition ${
                  ['/shared-hosting', '/wordpress-hosting', '/reseller-hosting', '/master-reseller', '/alpha-reseller', '/vps-hosting', '/domains'].some(p => pathname.startsWith(p))
                    ? 'text-indigo-400' : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>Hosting & Resellers</span>
                <ChevronDown className={`h-4 w-4 transition duration-200 ${activeMegaMenu === 'hosting' ? 'rotate-180 text-indigo-400' : ''}`} />
              </button>

              <AnimatePresence>
                {activeMegaMenu === 'hosting' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full mt-2.5 w-[540px] rounded-2xl border border-white/5 bg-slate-950/95 p-6 shadow-2xl backdrop-blur-2xl"
                  >
                    <div className="grid grid-cols-2 gap-6">
                      
                      {/* Hosting Column */}
                      <div className="space-y-4">
                        <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">Cloud Hosting</span>
                        <div className="space-y-2">
                          <Link href="/shared-hosting" onClick={() => setActiveMegaMenu(null)} className="group flex items-start space-x-3 rounded-xl p-2 transition hover:bg-white/5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition">
                              <Cloud className="h-5 w-5" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-white group-hover:text-indigo-300 transition">Shared Cloud</p>
                              <p className="text-xs text-slate-400 mt-0.5">LiteSpeed Enterprise from $3.99/mo</p>
                            </div>
                          </Link>

                          <Link href="/wordpress-hosting" onClick={() => setActiveMegaMenu(null)} className="group flex items-start space-x-3 rounded-xl p-2 transition hover:bg-white/5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 group-hover:bg-amber-500 group-hover:text-white transition">
                              <Zap className="h-5 w-5 animate-pulse" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-white group-hover:text-amber-300 transition">WordPress Ultra</p>
                              <p className="text-xs text-slate-400 mt-0.5">Pre-optimized LSCache from $4.99/mo</p>
                            </div>
                          </Link>
                          
                          <Link href="/vps-hosting" onClick={() => setActiveMegaMenu(null)} className="group flex items-start space-x-3 rounded-xl p-2 transition hover:bg-white/5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition">
                              <Cpu className="h-5 w-5" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-white group-hover:text-purple-300 transition">VPS Cloud Nodes</p>
                              <p className="text-xs text-slate-400 mt-0.5">Root access, NVMe from $19.99/mo</p>
                            </div>
                          </Link>

                          <Link href="/domains" onClick={() => setActiveMegaMenu(null)} className="group flex items-start space-x-3 rounded-xl p-2 transition hover:bg-white/5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition">
                              <Globe className="h-5 w-5" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-white group-hover:text-emerald-300 transition">Domain Registration</p>
                              <p className="text-xs text-slate-400 mt-0.5">Instant registration, AI ideas generator</p>
                            </div>
                          </Link>
                        </div>
                      </div>

                      {/* Resellers Column */}
                      <div className="space-y-4">
                        <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">Reseller Solutions</span>
                        <div className="space-y-1">
                          <Link href="/reseller-hosting" onClick={() => setActiveMegaMenu(null)} className="group flex items-start space-x-3 rounded-xl p-2 transition hover:bg-white/5">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500/20 group-hover:text-indigo-300">
                              <Database className="h-4.5 w-4.5" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-white">WHM Resellers</p>
                              <p className="text-xs text-slate-400">cPanel accounts, white label</p>
                            </div>
                          </Link>

                          <Link href="/master-reseller" onClick={() => setActiveMegaMenu(null)} className="group flex items-start space-x-3 rounded-xl p-2 transition hover:bg-white/5">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-pink-500/10 text-pink-400 group-hover:bg-pink-500/20 group-hover:text-pink-300">
                              <Server className="h-4.5 w-4.5" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-white">Master Resellers</p>
                              <p className="text-xs text-slate-400">Create WHM reseller nodes</p>
                            </div>
                          </Link>

                          <Link href="/alpha-reseller" onClick={() => setActiveMegaMenu(null)} className="group flex items-start space-x-3 rounded-xl p-2 transition hover:bg-white/5">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 group-hover:bg-amber-500/20 group-hover:text-amber-300">
                              <Cpu className="h-4.5 w-4.5" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-white">Alpha Resellers</p>
                              <p className="text-xs text-slate-400">Create Master tiers</p>
                            </div>
                          </Link>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Other Direct Pages */}
            <Link 
              href="/affiliate" 
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${pathname === '/affiliate' ? 'text-indigo-400 bg-white/5' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}
            >
              Affiliate Program
            </Link>

            <Link 
              href="/status" 
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${pathname === '/status' ? 'text-indigo-400 bg-white/5' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}
            >
              Network Status
            </Link>

            <Link 
              href="/blog" 
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${pathname === '/blog' ? 'text-indigo-400 bg-white/5' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}
            >
              Blog
            </Link>

            {/* Company / Support Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveMegaMenu('company')}
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <button 
                className={`flex items-center space-x-1 rounded-lg px-4 py-2 text-sm font-medium transition ${
                  ['/about', '/contact', '/support'].some(p => pathname.startsWith(p))
                    ? 'text-indigo-400' : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>Help & Company</span>
                <ChevronDown className={`h-4 w-4 transition duration-200 ${activeMegaMenu === 'company' ? 'rotate-180 text-indigo-400' : ''}`} />
              </button>

              <AnimatePresence>
                {activeMegaMenu === 'company' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2.5 w-64 rounded-2xl border border-white/5 bg-slate-950/95 p-4 shadow-2xl backdrop-blur-2xl"
                  >
                    <div className="space-y-1">
                      <Link href="/about" onClick={() => setActiveMegaMenu(null)} className="flex items-center space-x-3 rounded-lg p-2.5 transition hover:bg-white/5">
                        <Info className="h-4 w-4 text-indigo-400" />
                        <div>
                          <p className="text-sm font-medium text-white">About HOSTBABYNA</p>
                          <p className="text-xs text-slate-400">Our infrastructure SLA</p>
                        </div>
                      </Link>

                      <Link href="/support" onClick={() => setActiveMegaMenu(null)} className="flex items-center space-x-3 rounded-lg p-2.5 transition hover:bg-white/5">
                        <HelpCircle className="h-4 w-4 text-purple-400" />
                        <div>
                          <p className="text-sm font-medium text-white">Support Center</p>
                          <p className="text-xs text-slate-400">Knowledge base & tickets</p>
                        </div>
                      </Link>

                      <Link href="/contact" onClick={() => setActiveMegaMenu(null)} className="flex items-center space-x-3 rounded-lg p-2.5 transition hover:bg-white/5">
                        <MessageSquare className="h-4 w-4 text-emerald-400" />
                        <div>
                          <p className="text-sm font-medium text-white">Contact Us</p>
                          <p className="text-xs text-slate-400">Ask us anything 24/7</p>
                        </div>
                      </Link>

                      <Link href="/whmcs" onClick={() => setActiveMegaMenu(null)} className="flex items-center space-x-3 rounded-lg p-2.5 transition hover:bg-white/5">
                        <Link2 className="h-4 w-4 text-indigo-400 animate-pulse" />
                        <div>
                          <p className="text-sm font-medium text-white">WHMCS CRM Bridge</p>
                          <p className="text-xs text-slate-400">Sync billing & support</p>
                        </div>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right Controls (Cart, Client Area button, Mobile toggle) */}
          <div className="flex items-center space-x-3" id="nav-right-controls">
            {/* Cart Trigger */}
            <button 
              onClick={() => setCartOpen(true)}
              className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-indigo-500/30 hover:bg-indigo-500/10 hover:text-white"
              aria-label="Toggle Shopping Cart"
              id="cart-trigger-button"
            >
              <ShoppingCart className="h-5 w-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-purple-500 p-1 text-[10px] font-bold text-white shadow-md">
                  {cart.length}
                </span>
              )}
            </button>

            {/* Client Area trigger */}
            {user ? (
              <div className="flex items-center space-x-2">
                <Link 
                  href="/support"
                  className="hidden sm:flex items-center space-x-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 px-4 py-2.5 text-sm font-medium text-indigo-300 transition hover:bg-indigo-500 hover:text-white"
                  id="client-area-dashboard-link"
                >
                  <User className="h-4 w-4" />
                  <span>Dashboard ({user.name.split(' ')[0]})</span>
                </Link>
                <button 
                  onClick={logoutUser}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-rose-500/10 bg-rose-500/5 text-rose-400 transition hover:bg-rose-500 hover:text-white"
                  title="Logout Session"
                  id="navbar-logout-btn"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => {
                  setAuthIsRegister(false);
                  setShowAuthModal(true);
                }}
                className="hidden sm:flex items-center space-x-2 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110 active:scale-95"
                id="client-area-signin-btn"
              >
                <User className="h-4 w-4" />
                <span>Client Area</span>
              </button>
            )}

            {/* Mobile menu toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white lg:hidden"
              aria-label="Toggle Mobile Menu"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Shopping Cart Drawer Sidepanel */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm"
              id="cart-drawer-overlay"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed right-0 top-0 bottom-0 z-50 flex w-full max-w-md flex-col border-l border-white/10 bg-slate-900 p-6 shadow-2xl"
              id="cart-drawer-panel"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center space-x-2">
                  <ShoppingCart className="h-5 w-5 text-indigo-400" />
                  <h3 className="font-sans text-lg font-bold text-white">Your Hosting Cart</h3>
                </div>
                <button 
                  onClick={() => setCartOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white transition"
                  id="close-cart-btn"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Cart Content */}
              <div className="flex-1 overflow-y-auto py-4 space-y-4">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-64 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-800 text-slate-500 mb-4">
                      <ShoppingCart className="h-8 w-8" />
                    </div>
                    <p className="text-slate-400 font-medium">Your cart is empty</p>
                    <p className="text-xs text-slate-500 mt-1 max-w-[200px]">Add a web hosting plan or domain registrars to checkout instantly.</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="relative flex items-center justify-between rounded-xl border border-white/5 bg-slate-950 p-4">
                      <div>
                        <span className="text-[10px] font-bold tracking-wider text-purple-400 uppercase">{item.type}</span>
                        <p className="text-sm font-semibold text-white mt-0.5">{item.name}</p>
                        {item.domainName && (
                          <p className="text-xs font-mono text-emerald-400 mt-0.5">{item.domainName}</p>
                        )}
                        <p className="text-xs text-slate-400 mt-1">Billing: {item.cycle === 'yearly' ? 'Annually (Save 20%)' : 'Monthly'}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-white">${item.price.toFixed(2)}</p>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-xs text-rose-400 hover:text-rose-300 hover:underline mt-2 transition"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Cart Footer */}
              {cart.length > 0 && (
                <div className="border-t border-white/10 pt-4 space-y-4 bg-slate-900">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 text-sm">Subtotal Est.</span>
                    <span className="font-sans text-xl font-extrabold text-white">${cartTotal.toFixed(2)}</span>
                  </div>
                  
                  <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-3 text-center">
                    <p className="text-xs text-indigo-300">🎉 Enjoy free custom DNS cluster propagation & Imunify360 instant firewall.</p>
                  </div>

                  <button 
                    onClick={handleCheckout}
                    className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-indigo-500 py-3.5 text-center text-sm font-bold text-white shadow-xl shadow-indigo-500/20 hover:brightness-110 active:scale-[0.98] transition cursor-pointer"
                    id="checkout-cart-action-btn"
                  >
                    Confirm & Provision Services
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Authentication Popup / Signup Modal */}
      <AnimatePresence>
        {showAuthModal && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAuthModal(false)}
              className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md"
              id="auth-modal-overlay"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="fixed inset-x-4 top-[15%] mx-auto z-50 w-full max-w-md rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-2xl"
              id="auth-modal-panel"
            >
              <div className="text-center space-y-2 mb-6">
                <h3 className="font-sans text-2xl font-bold text-white">
                  {authIsRegister ? 'Register Account' : 'Verify Client Access'}
                </h3>
                <p className="text-xs text-slate-400">
                  {authIsRegister ? 'Get customized VPS, reseller credentials, and SLAs.' : 'Use your credential to manage cloud nodes.'}
                </p>
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {authIsRegister && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Full Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Jane Doe" 
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Email Address</label>
                  <input 
                    type="email" 
                    required
                    placeholder="example@yourbusiness.com" 
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Password</label>
                  <input 
                    type="password" 
                    required
                    defaultValue="demo1234"
                    className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-indigo-500 py-3 text-sm font-bold text-white hover:brightness-110 shadow-lg active:scale-95 transition mt-2 cursor-pointer"
                >
                  {authIsRegister ? 'Create Free Hosting Profile' : 'Authenticate Into Client Area'}
                </button>
              </form>

              <div className="text-center mt-6">
                <button 
                  onClick={() => setAuthIsRegister(!authIsRegister)}
                  className="text-xs text-indigo-400 hover:underline transition"
                  id="auth-toggle-btn"
                >
                  {authIsRegister ? 'Already have an hosting account? Login' : 'New enterprise client? Register here'}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-x-0 top-20 z-40 block w-full border-b border-white/10 bg-slate-950 p-6 shadow-2xl lg:hidden"
            id="mobile-navbar-sidebar"
          >
            <div className="flex flex-col space-y-4">
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-slate-300 hover:text-white transition">Home</Link>
              <div className="h-[1px] bg-white/5" />
              <div className="space-y-1">
                <p className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-2">Hosting Solutions</p>
                <div className="grid grid-cols-2 gap-2">
                  <Link href="/shared-hosting" onClick={() => setMobileMenuOpen(false)} className="rounded-lg bg-white/5 p-2 text-xs text-white">Shared Cloud</Link>
                  <Link href="/wordpress-hosting" onClick={() => setMobileMenuOpen(false)} className="rounded-lg bg-white/5 p-2 text-xs text-white">WordPress</Link>
                  <Link href="/vps-hosting" onClick={() => setMobileMenuOpen(false)} className="rounded-lg bg-white/5 p-2 text-xs text-white">VPS Servers</Link>
                  <Link href="/domains" onClick={() => setMobileMenuOpen(false)} className="rounded-lg bg-white/5 p-2 text-xs text-white">Domains</Link>
                  <Link href="/reseller-hosting" onClick={() => setMobileMenuOpen(false)} className="rounded-lg bg-white/5 p-2 text-xs text-white">Resellers</Link>
                  <Link href="/master-reseller" onClick={() => setMobileMenuOpen(false)} className="rounded-lg bg-white/5 p-2 text-xs text-white">Master Resellers</Link>
                  <Link href="/alpha-reseller" onClick={() => setMobileMenuOpen(false)} className="rounded-lg bg-white/5 p-2 text-xs text-white">Alpha Resellers</Link>
                </div>
              </div>
              <div className="h-[1px] bg-white/5" />
              
              <Link href="/affiliate" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-slate-300 hover:text-white transition">Affiliate Program</Link>
              <Link href="/status" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-slate-300 hover:text-white transition">Network Status</Link>
              <Link href="/blog" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-slate-300 hover:text-white transition">Blog</Link>
              <Link href="/support" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-slate-300 hover:text-white transition">Support Area</Link>
              <Link href="/whmcs" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-indigo-400 font-semibold hover:text-white transition">WHMCS CRM Bridge</Link>
              <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-slate-300 hover:text-white transition">About Us</Link>

              {/* Client Area option mobile */}
              {!user ? (
                <button 
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAuthIsRegister(false);
                    setShowAuthModal(true);
                  }}
                  className="w-full rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 py-3 text-center text-sm font-semibold text-white shadow-md cursor-pointer"
                >
                  Client Area Sign-In
                </button>
              ) : (
                <button 
                  onClick={() => {
                    setMobileMenuOpen(false);
                    logoutUser();
                  }}
                  className="w-full rounded-xl bg-rose-500/10 border border-rose-500/20 py-3 text-center text-sm font-semibold text-rose-400 cursor-pointer"
                >
                  Session Logout
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
