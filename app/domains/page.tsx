'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Globe, Search, Sparkles, Check, ShoppingCart, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SelectedDomainSuggestion {
  domain: string;
  reason: string;
  price: number;
  tag: string;
}

export default function Domains() {
  const { addToCart } = useApp();
  const [activeTab, setActiveTab] = useState<'register' | 'transfer'>('register');

  // Register lookup states
  const [keyword, setKeyword] = useState('');
  const [selectedTld, setSelectedTld] = useState('com');
  const [searching, setSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<{ domain: string; available: boolean; price: number } | null>(null);

  // AI Domain generation states
  const [aiInput, setAiInput] = useState('');
  const [aiTld, setAiTld] = useState('com');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<SelectedDomainSuggestion[]>([]);

  // Transfer states
  const [transferDomain, setTransferDomain] = useState('');
  const [transferAuthCode, setTransferAuthCode] = useState('');
  const [transferring, setTransferring] = useState(false);

  const handleDomainSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyword.trim()) return;

    setSearching(true);
    setSearchResult(null);

    setTimeout(() => {
      const cleanKeyword = keyword.trim().replace(/\s+/g, '').toLowerCase().split('.')[0];
      const av = Math.random() > 0.4; // 60% available
      setSearchResult({
        domain: `${cleanKeyword}.${selectedTld}`,
        available: av,
        price: av ? 9.99 : 28.50
      });
      setSearching(false);
    }, 1000);
  };

  const handleAiGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;

    setAiLoading(true);
    setAiSuggestions([]);

    try {
      const resp = await fetch('/api/gemini/suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keyword: aiInput, tld: aiTld })
      });
      const data = await resp.json();
      if (data.domains) {
        setAiSuggestions(data.domains);
      } else {
        alert('Could not retrieve suggestions. Please check keyword content.');
      }
    } catch (e) {
      alert('Network error. Failed to connect to secure suggestions engine.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transferDomain.trim()) return;
    setTransferring(true);

    setTimeout(() => {
      addToCart({
        name: `Domain Transfer: ${transferDomain}`,
        price: 9.99, // Standard transfer fee including 1 free year extension
        type: 'domain',
        cycle: 'yearly',
        domainName: transferDomain,
        specs: `AuthKey: ${transferAuthCode || 'system-validated'}`
      });
      alert(`Transfer request logged! ${transferDomain} (with 1-year extension) has been added to your Cart. Complete checkout to initiate.`);
      setTransferring(false);
      setTransferDomain('');
      setTransferAuthCode('');
    }, 1500);
  };

  const handleAddToCart = (domainName: string, price: number) => {
    addToCart({
      name: `Domain Reg: ${domainName}`,
      price: price,
      type: 'domain',
      cycle: 'yearly',
      domainName: domainName
    });
    alert(`Successfully added ${domainName} to your Cart!`);
  };

  return (
    <div className="relative py-12 md:py-24" id="domains-landing-container">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Header Title */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase font-mono">Instant DNS Clusters Delegation</span>
          <h1 className="font-sans text-3xl font-extrabold text-white sm:text-5xl">
            Locate Your Perfect Domain Name
          </h1>
          <p className="text-sm sm:text-base text-slate-300">
            Secure high-authority TLD registration instant setups. Features free advanced DNS control suites, 100% private domain privacy shields, and email routing parameters.
          </p>

          {/* Registration vs Transfer Segment switcher */}
          <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-white/5 mx-auto">
            <button 
              onClick={() => { setActiveTab('register'); setSearchResult(null); }}
              className={`rounded-lg px-5 py-2 text-xs font-semibold transition ${
                activeTab === 'register' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Domain Registration
            </button>
            <button 
              onClick={() => { setActiveTab('transfer'); setSearchResult(null); }}
              className={`rounded-lg px-5 py-2 text-xs font-semibold transition ${
                activeTab === 'transfer' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Domain Transfer
            </button>
          </div>
        </div>

        {/* Dynamic Panels */}
        {activeTab === 'register' ? (
          <div className="space-y-16">
            
            {/* Standard Lookup Form */}
            <div className="max-w-4xl mx-auto rounded-2xl border border-white/5 bg-slate-900/40 p-6 shadow-2xl sleek-glass">
              <form onSubmit={handleDomainSearch} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-4.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Enter keyword or branding concepts name"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    required
                    className="w-full rounded-2xl border border-white/5 bg-slate-950 pl-12 pr-4 py-4 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none font-sans"
                  />
                </div>
                
                <div className="flex gap-2">
                  <select 
                    value={selectedTld}
                    onChange={(e) => setSelectedTld(e.target.value)}
                    className="rounded-2xl border border-white/5 bg-slate-950 px-4 py-4 text-sm text-white font-bold tracking-tight focus:outline-none"
                  >
                    <option value="com">.com ($9.99)</option>
                    <option value="net">.net ($11.50)</option>
                    <option value="org">.org ($12.99)</option>
                    <option value="xyz">.xyz ($2.99)</option>
                    <option value="info">.info ($6.99)</option>
                    <option value="co">.co ($14.90)</option>
                  </select>
                  <button 
                    type="submit"
                    disabled={searching}
                    className="rounded-2xl bg-indigo-600 hover:bg-indigo-500 px-6 py-4 text-sm font-bold text-white shadow-md transition disabled:opacity-50 cursor-pointer"
                  >
                    {searching ? 'Querying...' : 'Search'}
                  </button>
                </div>
              </form>

              {/* standard result */}
              <AnimatePresence>
                {searchResult && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`mt-6 rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
                      searchResult.available ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-rose-500/20 bg-rose-500/5'
                    }`}
                  >
                    <div className="space-y-1 text-left">
                      <p className="text-sm font-bold text-white font-mono">{searchResult.domain}</p>
                      <p className="text-xs text-slate-400">
                        {searchResult.available 
                          ? '🎉 Exclusive! This domain name is immediately available for configuration.' 
                          : '❌ This domain name registration is taken. Feel free to search similar keywords.'}
                      </p>
                    </div>
                    {searchResult.available && (
                      <div className="flex items-center space-x-3 shrink-0">
                        <span className="font-sans text-sm font-black text-white">${searchResult.price.toFixed(2)}/yr</span>
                        <button 
                          onClick={() => handleAddToCart(searchResult.domain, searchResult.price)}
                          className="rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-2.5 text-xs font-bold text-white transition cursor-pointer"
                        >
                          Select Domain
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* AI Generator Integration */}
            <div className="max-w-4xl mx-auto rounded-2xl border border-white/5 bg-slate-900/35 p-6 sm:p-10 relative overflow-hidden sleek-glass shadow-2xl" id="ai-domain-suggester">
              <div className="absolute top-0 right-0 -tr-10 h-64 w-64 rounded-full bg-purple-500/10 blur-[90px] pointer-events-none" />

              <div className="space-y-6 relative">
                <div className="flex items-center space-x-2">
                  <Sparkles className="h-5 w-5 text-purple-400 animate-pulse" />
                  <h2 className="font-sans text-xl font-bold text-white">Live AI Hosting Domain Generator</h2>
                </div>
                <p className="text-xs text-slate-400 max-w-xl">
                  Stuck on names? Pitch your business profile statement, agency keyword or sector tags (e.g. &quot;vegan cookie delivery startup&quot;), select extension, and let AI discover premium, available domain brands!
                </p>

                <form onSubmit={handleAiGenerate} className="flex flex-col sm:flex-row gap-3">
                  <input 
                    type="text" 
                    placeholder="Describe your project (e.g. artificial intelligence stock trader agency)"
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    required
                    className="flex-1 rounded-2xl border border-white/5 bg-slate-950 px-4 py-4 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                  />
                  <div className="flex gap-2">
                    <select 
                      value={aiTld}
                      onChange={(e) => setAiTld(e.target.value)}
                      className="rounded-2xl border border-white/5 bg-slate-950 px-4 text-sm text-white font-bold"
                    >
                      <option value="com">.com</option>
                      <option value="net">.net</option>
                      <option value="org">.org</option>
                      <option value="xyz">.xyz</option>
                      <option value="tech">.tech</option>
                    </select>
                    <button 
                      type="submit"
                      disabled={aiLoading}
                      className="rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-500 px-6 py-4 text-sm font-bold text-white shadow-md hover:brightness-110 active:scale-98 disabled:opacity-50 transition flex items-center space-x-1 cursor-pointer"
                    >
                      <Sparkles className="h-4 w-4" />
                      <span>{aiLoading ? 'Generating...' : 'Analyze & Discover'}</span>
                    </button>
                  </div>
                </form>

                {/* AI Suggestions Results List */}
                {aiSuggestions.length > 0 && (
                  <div className="pt-6 border-t border-white/5 space-y-4">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">Recommended Brands Suggestions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {aiSuggestions.map((s, idx) => (
                        <div key={idx} className="rounded-2xl border border-white/5 bg-slate-950 p-4 space-y-3 flex flex-col justify-between">
                          <div className="space-y-1.5 text-left">
                            <div className="flex items-center justify-between">
                              <span className="font-mono font-bold text-sm text-indigo-400">{s.domain}</span>
                              <span className="rounded-full bg-purple-500/15 px-2 py-0.5 text-[9px] font-bold text-purple-300 uppercase shrink-0">
                                {s.tag}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-400 leading-relaxed">{s.reason}</p>
                          </div>
                          <div className="flex items-center justify-between border-t border-white/5 pt-3">
                            <span className="font-sans text-xs font-bold text-slate-300">${s.price.toFixed(2)}/yr</span>
                            <button 
                              onClick={() => handleAddToCart(s.domain, s.price)}
                              className="rounded-lg bg-emerald-500 text-slate-950 px-3 py-1.5 text-[11px] font-bold hover:bg-emerald-400 transition cursor-pointer"
                            >
                              Add to Order
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        ) : (
          /* Transfer Panel */
          <div className="max-w-xl mx-auto rounded-3xl border border-white/10 bg-slate-900 p-6 sm:p-8 shadow-xl">
            <h2 className="font-sans text-xl font-bold text-white mb-2">Initiate Domain Transfer</h2>
            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              Consolidate your website domains registry. Transferring is simple: authorize the transfer, and we will include are complete free 1-year registration extension on standard TLDs.
            </p>

            <form onSubmit={handleTransferSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Domain Name</label>
                <input 
                  type="text" 
                  placeholder="mybusinessdomain.com"
                  required
                  value={transferDomain}
                  onChange={(e) => setTransferDomain(e.target.value)}
                  className="w-full rounded-xl border border-white/5 bg-slate-950 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1 flex items-center space-x-1">
                  <span>EPP / Auth Code</span>
                  <span className="text-[9px] text-slate-500">(obtain from current registrar)</span>
                </label>
                <input 
                  type="text" 
                  placeholder="e.g. xYz7%4uP_demo"
                  required
                  value={transferAuthCode}
                  onChange={(e) => setTransferAuthCode(e.target.value)}
                  className="w-full rounded-xl border border-white/5 bg-slate-950 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-xs text-amber-300">
                ⚠️ Ensure domain is unlocked and domain privacy is temporarily disabled before authorizing EPP.
              </div>

              <button 
                type="submit"
                disabled={transferring}
                className="w-full rounded-xl bg-indigo-600 py-3 text-center text-sm font-bold text-white hover:bg-indigo-500 transition cursor-pointer"
              >
                {transferring ? 'Logging Authorization...' : 'Submit Transfer Code ($9.99)'}
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
