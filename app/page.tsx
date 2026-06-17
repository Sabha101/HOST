'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { 
  Server, Globe, Database, ShieldCheck, Zap, ArrowRight, Check, Star, 
  HelpCircle, ChevronDown, Award, Users, HardDrive, Cpu, Percent, 
  Clock, ShieldAlert, Sparkles, MessageCircle, Laptop, Settings, Cloud
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Home() {
  const { addToCart } = useApp();
  
  // States
  const [activeTab, setActiveTab] = useState<'shared' | 'wordpress' | 'whm' | 'master' | 'alpha'>('shared');
  const [annualBilling, setAnnualBilling] = useState(false);
  const [domainKeyword, setDomainKeyword] = useState('');
  const [searchingDomain, setSearchingDomain] = useState(false);
  const [domainResult, setDomainResult] = useState<{ domain: string; available: boolean; price: number } | null>(null);

  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  // Simulated Pricing calculation with 20% discount on annual plans
  const getDisplayPrice = (monthlyPrice: number) => {
    const calculated = annualBilling ? monthlyPrice * 0.8 : monthlyPrice;
    return calculated.toFixed(2);
  };

  // Shared Hosting Plans
  const sharedPlans = [
    { name: 'Starter Cloud', price: 3.99, specs: ['1 Website', '10 GB NVMe Storage', '100 GB Bandwidth', 'Free SSL & DNS', 'cPanel Control Panel', 'Weekly Backups'] },
    { name: 'Business Pro', price: 7.99, specs: ['Unlimited Websites', '50 GB NVMe SSD', 'Unlimited Bandwidth', 'Free SSL & JetBackup', 'LiteSpeed Enterprise', 'Imunify360 Security'], popular: true },
    { name: 'Enterprise Elite', price: 12.99, specs: ['Unlimited Websites', '100 GB NVMe SSD', 'Unmetered Bandwidth', 'Free Dedicated IP', 'LiteSpeed + LSCache', '24/7 Priority Support'] }
  ];

  // WordPress Hosting Plans
  const wordpressPlans = [
    { name: 'WP Starter', price: 4.99, specs: ['1 WordPress Website', '15 GB NVMe Storage', 'Free WordPress Migrations', 'Pre-installed LSCache Plugin', 'Auto WP Updates & Backups', 'Free SSL & Cloud CDN'] },
    { name: 'WP Business Pro', price: 9.99, specs: ['5 WordPress Websites', '60 GB NVMe SSD', 'Free Premium Builder addons', 'Staging Environment Tool', 'LiteSpeed Cache Enterprise', 'Imunify360 Active Shielding'], popular: true },
    { name: 'WP Cloud Agency', price: 19.99, specs: ['Unlimited WP Websites', '120 GB NVMe SSD', 'Free Dedicated IP node', 'Daily JetBackups + Storage', 'WP-CLI & SSH Shell Access', 'Elite WordPress Dev Support SLA'] }
  ];

  // Reseller hosting plans
  const whmPlans = [
    { name: 'WHM Starter', price: 14.99, specs: ['25 cPanel Accounts', '50 GB NVMe SSD', '1 TB Bandwidth', 'White Label Nameservers', 'Free Billing Panel', 'JetBackup Daily'] },
    { name: 'WHM Professional', price: 24.99, specs: ['50 cPanel Accounts', '100 GB NVMe SSD', 'Unlimited Bandwidth', 'White Label Branding', 'Free WHMCS / Blesta', 'Imunify360 Security'], popular: true },
    { name: 'WHM Enterprise', price: 39.99, specs: ['100 cPanel Accounts', '200 GB NVMe SSD', 'Unmetered Bandwidth', 'Private DNS Tiers', 'Free Billing Automation', '24/7 Engineer Escalation'] }
  ];

  // Master Resellers
  const masterPlans = [
    { name: 'Master Silver', price: 24.99, specs: ['Create 15 Resellers', '50 cPanel Accounts', '80 GB NVMe SSD', '2 TB Bandwidth', 'WHM Access', 'JetBackup Daily'] },
    { name: 'Master Gold', price: 34.99, specs: ['Create 30 Resellers', '100 cPanel Accounts', '150 GB NVMe SSD', 'Unlimited Bandwidth', 'WHM Access + WHMCS', 'Imunify360 Protection'], popular: true },
    { name: 'Master Platinum', price: 54.99, specs: ['Unlimited Resellers', '200 cPanel Accounts', '300 GB NVMe SSD', 'Unmetered Bandwidth', 'Private Branding', 'Vip Support SLA'] }
  ];

  // Alpha Resellers
  const alphaPlans = [
    { name: 'Alpha Titan', price: 44.99, specs: ['Create Masters & Resellers', '100 cPanel Accounts', '150 GB NVMe SSD', '3 TB Bandwidth', 'WHM Access', 'Daily Backups'] },
    { name: 'Alpha Apex', price: 69.99, specs: ['Create Masters & Resellers', '200 cPanel Accounts', '300 GB NVMe SSD', 'Unlimited Bandwidth', 'Free WHMCS / Automated Billing', 'Imunify360 Integrated'], popular: true },
    { name: 'Alpha Ultimate', price: 99.99, specs: ['Unlimited Masters & Resellers', 'Unlimited cPanels', '500 GB NVMe SSD', 'Unmetered Bandwidth', 'Private Cluster Hardware', 'Direct Admin escalation'] }
  ];

  const handleDomainSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domainKeyword.trim()) return;
    setSearchingDomain(true);
    setDomainResult(null);

    setTimeout(() => {
      // Clean up domain characters
      const cleanKeyword = domainKeyword.trim().replace(/\s+/g, '').toLowerCase().split('.')[0];
      const available = Math.random() > 0.3; // 70% available
      setDomainResult({
        domain: `${cleanKeyword}.com`,
        available: available,
        price: available ? 9.99 : 24.99
      });
      setSearchingDomain(false);
    }, 1200);
  };

  const handleBuyPlan = (name: string, monthlyPrice: number, type: 'hosting' | 'reseller' | 'vps') => {
    const chosenPrice = annualBilling ? monthlyPrice * 0.8 : monthlyPrice;
    addToCart({
      name: `${name} Plan`,
      price: chosenPrice,
      type: type,
      cycle: annualBilling ? 'yearly' : 'monthly'
    });
    alert(`Added ${name} Plan to your cart! You can checkout by clicking the cart icon in the navbar.`);
  };

  const handleBuyDomain = () => {
    if (!domainResult) return;
    addToCart({
      name: `Domain Registration: ${domainResult.domain}`,
      price: domainResult.price,
      type: 'domain',
      cycle: 'yearly',
      domainName: domainResult.domain
    });
    alert(`Added domain ${domainResult.domain} to your cart!`);
    setDomainResult(null);
    setDomainKeyword('');
  };

  const faqs = [
    { q: 'What is WHM, Master, and Alpha Reseller hosting?', a: 'WHM Reseller allows you to create individual cPanel accounts to sell to your clients. Master Reseller elevates this by allowing you to create WHM Reseller accounts as well as direct cPanel accounts. Alpha Reseller is the ultimate reseller tier, permitting you to create Master Reseller accounts, standard WHM Reseller accounts, and custom cPanel users.' },
    { q: 'What web server technology does HOSTBABYNA use?', a: 'We utilize LiteSpeed Enterprise Web Servers combined with LSCache and CloudLinux OS. This ensures 75x faster file delivery speeds compared to Apache, account isolation to eliminate bad-neighbor script exploits, and maximum PHP processing power.' },
    { q: 'Are secure virus shielding and regular backups included?', a: 'Absolutely! Every hosting plan includes Imunify360 security (which features active malware scanners, brute-force shielding, and real-time firewall) and JetBackup automation for automated daily incremental backups.' },
    { q: 'Do you assist with website migrations?', a: 'Yes! Our migration team operates 24/7. We will migrate your original cPanel accounts, file directories, email setups, and MySQL databases from any external host to our nodes with complete Zero-Downtime, absolutely free of charge.' }
  ];

  return (
    <div className="relative" id="homepage-container">
      
      {/* SECTION 1: HERO HOME BANNER */}
      <section className="relative overflow-hidden pt-12 pb-24 md:py-32" id="hero-banner-section">
        {/* Background Glowing Mesh Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -z-10 h-[500px] w-full max-w-7xl rounded-full bg-gradient-to-tr from-purple-600/10 to-indigo-500/10 blur-[120px] pointer-events-none" />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-8">
          
          {/* Trust Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center space-x-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs text-purple-300"
          >
            <Zap className="h-3.5 w-3.5 text-purple-400" />
            <span>Enterprise LiteSpeed Enterprise & Imunify360 Core</span>
          </motion.div>

          {/* Headline and Subheadline */}
          <div className="max-w-4xl mx-auto space-y-4">
            <h1 className="font-sans text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6.5xl leading-[1.1] text-balance">
              Fast, Secure & Reliable Hosting For Every Business
            </h1>
            <p className="text-base text-slate-300 sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
              Launch your website and grow your hosting business with enterprise-grade infrastructure powered by <span className="text-white font-bold tracking-tight">HOSTBABYNA.COM</span>.
            </p>
          </div>

          {/* Core SLA Badges */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs sm:text-sm text-slate-400">
            <div className="flex items-center space-x-2">
              <Check className="h-4 w-4 text-emerald-400" />
              <span>Free SSL Certificate</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="h-4 w-4 text-emerald-400" />
              <span>NVMe SSD Storage</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="h-4 w-4 text-emerald-400" />
              <span>LiteSpeed Servers</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="h-4 w-4 text-emerald-400" />
              <span>99.9% Uptime Guarantee</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="h-4 w-4 text-emerald-400" />
              <span>24/7 Expert Support</span>
            </div>
          </div>

          {/* Call to action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#hosting-plans"
              className="w-full sm:w-auto rounded-xl bg-gradient-to-r from-purple-600 to-indigo-500 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-indigo-500/20 hover:brightness-115 active:scale-95 transition"
            >
              Get Started Now
            </a>
            <Link 
              href="/vps-hosting"
              className="w-full sm:w-auto rounded-xl border border-white/10 bg-white/5 px-8 py-4 text-sm font-semibold text-slate-300 hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-white transition"
            >
              View VPS Server Nodes
            </Link>
          </div>
          
        </div>
      </section>

      {/* SECTION 2: DOMAIN LOOKUP SEARCH */}
      <section className="relative z-10 -mt-8" id="domain-lookup-search">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-2xl backdrop-blur-2xl">
            <form onSubmit={handleDomainSearch} className="flex flex-col md:flex-row items-stretch gap-3">
              <div className="relative flex-1">
                <Globe className="absolute left-4.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
                <input 
                  type="text" 
                  placeholder="Find your perfect business domain register (e.g. startupidea)"
                  value={domainKeyword}
                  onChange={(e) => setDomainKeyword(e.target.value)}
                  className="w-full rounded-2xl border border-white/5 bg-slate-950 pl-12 pr-4 py-4 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                  id="domain-lookup-input"
                />
              </div>
              <button 
                type="submit"
                disabled={searchingDomain}
                className="rounded-2xl bg-indigo-600 hover:bg-indigo-500 px-6 py-4 text-sm font-bold text-white shadow-md transition disabled:opacity-50 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>{searchingDomain ? 'Checking...' : 'Check Availability'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Quick Extension Pricing list */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
              <span>Popular:</span>
              <span><strong className="text-white">.com</strong> $9.99/yr</span>
              <span><strong className="text-white">.net</strong> $11.50/yr</span>
              <span><strong className="text-white">.org</strong> $12.99/yr</span>
              <span><strong className="text-white">.xyz</strong> $2.99/yr</span>
              <span className="text-indigo-400 font-medium">|</span>
              <Link href="/domains" className="text-indigo-300 hover:underline flex items-center space-x-1 font-semibold">
                <Sparkles className="h-3 w-3 text-purple-400" />
                <span>Try our AI Domain Suggester</span>
              </Link>
            </div>

            {/* Search result indicator */}
            <AnimatePresence>
              {domainResult && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`mt-6 rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
                    domainResult.available 
                      ? 'border-emerald-500/20 bg-emerald-500/5' 
                      : 'border-rose-500/20 bg-rose-500/5'
                  }`}
                  id="domain-check-result"
                >
                  <div>
                    <p className="text-sm font-mono font-bold text-white">{domainResult.domain}</p>
                    <p className="text-xs text-slate-400 mt-1">
                      {domainResult.available 
                        ? '🎉 Awesome! This domain name is immediately available to license.'
                        : '❌ This domain name is taken. Check our AI Suggester for incredible alternatives!'}
                    </p>
                  </div>
                  {domainResult.available ? (
                    <div className="flex items-center space-x-3 shrink-0">
                      <span className="font-sans text-sm font-black text-white">${domainResult.price.toFixed(2)}/yr</span>
                      <button 
                        onClick={handleBuyDomain}
                        className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition"
                      >
                        Register Domain
                      </button>
                    </div>
                  ) : (
                    <Link 
                      href="/domains"
                      className="rounded-xl bg-rose-500/20 px-4 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/30 transition text-center"
                    >
                      Use AI Domain Finder
                    </Link>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </section>

      {/* SECTION 3: CORE PRICING CONTEXT / PLANS TAB */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="hosting-plans">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase font-mono">Elastic Cloud Infrastructure</span>
          <h2 className="font-sans text-3xl font-extrabold text-white sm:text-4xl text-balance">
            Affordable Packages Powered By Pure NVMe RAID 10
          </h2>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            Choose standard Cloud plans or premium reseller tiers. Turn on annual billing to grab a whopping 20% discount instantly.
          </p>

          {/* Billing Switcher Button */}
          <div className="flex items-center justify-center space-x-3 pt-6">
            <span className={`text-xs ${!annualBilling ? 'text-white font-semibold' : 'text-slate-400'}`}>Monthly Billing</span>
            <button 
              onClick={() => setAnnualBilling(!annualBilling)}
              className="relative h-6.5 w-12 rounded-full bg-indigo-600 p-0.5 transition duration-200 focus:outline-none"
              aria-label="Toggle Annual Billing"
            >
              <div className={`h-5.5 w-5.5 rounded-full bg-white shadow-md transform transition duration-200 ${annualBilling ? 'translate-x-5.5' : ''}`} />
            </button>
            <span className={`text-xs flex items-center space-x-1.5 ${annualBilling ? 'text-indigo-400 font-semibold' : 'text-slate-400'}`}>
              <span>Annually</span>
              <span className="rounded-full bg-purple-500/20 px-2 py-0.5 text-[9px] text-purple-300 font-bold uppercase tracking-wider">Save 20%</span>
            </span>
          </div>
        </div>

        {/* Plan Segment Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12" id="plans-tab-toggles">
          <button 
            onClick={() => setActiveTab('shared')}
            className={`rounded-xl px-5 py-3 text-xs sm:text-sm font-semibold transition flex items-center space-x-2 border shrink-0 cursor-pointer ${
              activeTab === 'shared' 
                ? 'bg-indigo-600/10 border-indigo-500 text-indigo-300' 
                : 'border-white/5 bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            <Cloud className="h-4 w-4" />
            <span>Shared Hosting</span>
          </button>

          <button 
            onClick={() => setActiveTab('wordpress')}
            className={`rounded-xl px-5 py-3 text-xs sm:text-sm font-semibold transition flex items-center space-x-2 border shrink-0 cursor-pointer ${
              activeTab === 'wordpress' 
                ? 'bg-indigo-600/10 border-indigo-500 text-indigo-300' 
                : 'border-white/5 bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            <Zap className="h-4 w-4" />
            <span>WordPress Hosting</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('whm')}
            className={`rounded-xl px-5 py-3 text-xs sm:text-sm font-semibold transition flex items-center space-x-2 border shrink-0 cursor-pointer ${
              activeTab === 'whm' 
                ? 'bg-indigo-600/10 border-indigo-500 text-indigo-300' 
                : 'border-white/5 bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            <Database className="h-4 w-4" />
            <span>WHM Resellers</span>
          </button>

          <button 
            onClick={() => setActiveTab('master')}
            className={`rounded-xl px-5 py-3 text-xs sm:text-sm font-semibold transition flex items-center space-x-2 border shrink-0 cursor-pointer ${
              activeTab === 'master' 
                ? 'bg-indigo-600/10 border-indigo-500 text-indigo-300' 
                : 'border-white/5 bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            <Server className="h-4 w-4" />
            <span>Master Resellers</span>
          </button>

          <button 
            onClick={() => setActiveTab('alpha')}
            className={`rounded-xl px-5 py-3 text-xs sm:text-sm font-semibold transition flex items-center space-x-2 border shrink-0 cursor-pointer ${
              activeTab === 'alpha' 
                ? 'bg-indigo-600/10 border-indigo-500 text-indigo-300' 
                : 'border-white/5 bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            <Cpu className="h-4 w-4" />
            <span>Alpha Resellers</span>
          </button>
        </div>

        {/* Dynamic Pricing Grid Render */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {activeTab === 'shared' && sharedPlans.map((plan, i) => (
            <div 
              key={i} 
              className={`relative rounded-2xl border p-6 flex flex-col justify-between sleek-card-hover ${
                plan.popular 
                  ? 'border-indigo-500 bg-slate-900/90 shadow-xl shadow-indigo-950/20' 
                  : 'border-white/5 bg-slate-900/30 sleek-glass'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 right-6 rounded-full bg-gradient-to-r from-purple-600 to-indigo-500 px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
                  Client Favorite
                </span>
              )}
              <div className="space-y-6">
                <div>
                  <h3 className="font-sans text-xl font-bold text-white">{plan.name}</h3>
                  <p className="text-xs text-slate-400 mt-1">High speed enterprise caching</p>
                </div>
                
                <div className="flex items-baseline">
                  <span className="font-sans text-4xl font-extrabold text-white">${getDisplayPrice(plan.price)}</span>
                  <span className="text-xs text-slate-400 ml-1">/ {annualBilling ? 'yr' : 'mo'}</span>
                </div>

                <div className="h-[1px] bg-white/5" />

                <ul className="space-y-3 text-xs text-slate-300">
                  {plan.specs.map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-2.5">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                onClick={() => handleBuyPlan(plan.name, plan.price, 'hosting')}
                className={`w-full rounded-xl py-3 text-center text-xs font-bold transition mt-8 cursor-pointer ${
                  plan.popular 
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-500 text-white shadow-lg' 
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                Order {plan.name} Node
              </button>
            </div>
          ))}

          {activeTab === 'wordpress' && wordpressPlans.map((plan, i) => (
            <div 
              key={i} 
              className={`relative rounded-2xl border p-6 flex flex-col justify-between sleek-card-hover ${
                plan.popular 
                  ? 'border-indigo-500 bg-slate-900/90 shadow-xl shadow-indigo-950/20' 
                  : 'border-white/5 bg-slate-900/30 sleek-glass'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 right-6 rounded-full bg-gradient-to-r from-purple-600 to-indigo-500 px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
                  Turbo Wordpress
                </span>
              )}
              <div className="space-y-6">
                <div>
                  <h3 className="font-sans text-xl font-bold text-white">{plan.name}</h3>
                  <p className="text-xs text-slate-400 mt-1">Pre-optimized LSCache WordPress</p>
                </div>
                
                <div className="flex items-baseline">
                  <span className="font-sans text-4xl font-extrabold text-white">${getDisplayPrice(plan.price)}</span>
                  <span className="text-xs text-slate-400 ml-1">/ {annualBilling ? 'yr' : 'mo'}</span>
                </div>

                <div className="h-[1px] bg-white/5" />

                <ul className="space-y-3 text-xs text-slate-300">
                  {plan.specs.map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-2.5">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                onClick={() => handleBuyPlan(plan.name, plan.price, 'hosting')}
                className={`w-full rounded-xl py-3 text-center text-xs font-bold transition mt-8 cursor-pointer ${
                  plan.popular 
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-500 text-white shadow-lg' 
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                Order {plan.name} Node
              </button>
            </div>
          ))}

          {activeTab === 'whm' && whmPlans.map((plan, i) => (
            <div 
              key={i} 
              className={`relative rounded-2xl border p-6 flex flex-col justify-between sleek-card-hover ${
                plan.popular 
                  ? 'border-indigo-500 bg-slate-900/90 shadow-xl shadow-indigo-950/20' 
                  : 'border-white/5 bg-slate-900/30 sleek-glass'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 right-6 rounded-full bg-gradient-to-r from-purple-600 to-indigo-500 px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
                  Popular WHM Reseller
                </span>
              )}
              <div className="space-y-6">
                <div>
                  <h3 className="font-sans text-xl font-bold text-white">{plan.name}</h3>
                  <p className="text-xs text-slate-400 mt-1">Perfect white-label reseller engine</p>
                </div>

                <div className="flex items-baseline">
                  <span className="font-sans text-4xl font-extrabold text-white">${getDisplayPrice(plan.price)}</span>
                  <span className="text-xs text-slate-400 ml-1">/ {annualBilling ? 'yr' : 'mo'}</span>
                </div>

                <div className="h-[1px] bg-white/5" />

                <ul className="space-y-3 text-xs text-slate-300">
                  {plan.specs.map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-2.5">
                      <Check className="h-4 w-4 text-purple-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                onClick={() => handleBuyPlan(plan.name, plan.price, 'reseller')}
                className={`w-full rounded-xl py-3 text-center text-xs font-bold transition mt-8 cursor-pointer ${
                  plan.popular 
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-500 text-white shadow-lg' 
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                Order Reseller Node
              </button>
            </div>
          ))}

          {activeTab === 'master' && masterPlans.map((plan, i) => (
            <div 
              key={i} 
              className={`relative rounded-2xl border p-6 flex flex-col justify-between sleek-card-hover ${
                plan.popular 
                  ? 'border-indigo-500 bg-slate-900/90 shadow-xl shadow-indigo-950/20' 
                  : 'border-white/5 bg-slate-900/30 sleek-glass'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 right-6 rounded-full bg-gradient-to-r from-purple-600 to-indigo-500 px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
                  Agencies Core
                </span>
              )}
              <div className="space-y-6">
                <div>
                  <h3 className="font-sans text-xl font-bold text-white">{plan.name}</h3>
                  <p className="text-xs text-slate-400 mt-1">Create separate resellers node</p>
                </div>

                <div className="flex items-baseline">
                  <span className="font-sans text-4xl font-extrabold text-white">${getDisplayPrice(plan.price)}</span>
                  <span className="text-xs text-slate-400 ml-1">/ {annualBilling ? 'yr' : 'mo'}</span>
                </div>

                <div className="h-[1px] bg-white/5" />

                <ul className="space-y-3 text-xs text-slate-300">
                  {plan.specs.map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-2.5">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                onClick={() => handleBuyPlan(plan.name, plan.price, 'reseller')}
                className={`w-full rounded-xl py-3 text-center text-xs font-bold transition mt-8 cursor-pointer ${
                  plan.popular 
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-500 text-white shadow-lg' 
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                Activate Master Reseller
              </button>
            </div>
          ))}

          {activeTab === 'alpha' && alphaPlans.map((plan, i) => (
            <div 
              key={i} 
              className={`relative rounded-2xl border p-6 flex flex-col justify-between sleek-card-hover ${
                plan.popular 
                  ? 'border-indigo-500 bg-slate-900/90 shadow-xl shadow-indigo-950/20' 
                  : 'border-white/5 bg-slate-900/30 sleek-glass'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 right-6 rounded-full bg-gradient-to-r from-purple-600 to-indigo-500 px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
                  Unbounded reseller
                </span>
              )}
              <div className="space-y-6">
                <div>
                  <h3 className="font-sans text-xl font-bold text-white">{plan.name}</h3>
                  <p className="text-xs text-slate-400 mt-1">Ultimate tier create masters & WHM</p>
                </div>

                <div className="flex items-baseline">
                  <span className="font-sans text-4xl font-extrabold text-white">${getDisplayPrice(plan.price)}</span>
                  <span className="text-xs text-slate-400 ml-1">/ {annualBilling ? 'yr' : 'mo'}</span>
                </div>

                <div className="h-[1px] bg-white/5" />

                <ul className="space-y-3 text-xs text-slate-300">
                  {plan.specs.map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-2.5">
                      <Check className="h-4 w-4 text-indigo-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                onClick={() => handleBuyPlan(plan.name, plan.price, 'reseller')}
                className={`w-full rounded-xl py-3 text-center text-xs font-bold transition mt-8 cursor-pointer ${
                  plan.popular 
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-500 text-white shadow-lg' 
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                Provision Alpha Tier
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE US / STATS CONTAINER */}
      <section className="bg-slate-950/60 py-24 border-t border-b border-white/5" id="why-choose-hostbabyna">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Texts */}
            <div className="space-y-6 text-left">
              <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase font-mono">Unmatched Server Speeds</span>
              <h2 className="font-sans text-3xl font-extrabold text-white sm:text-4xl">
                Supercharge Your Visitors Load Experience
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Hosting performance relies directly on underlying storage pipelines and routing protocols. HOSTBABYNA.COM operates exclusively on redundant enterprise PCIe Gen4 NVMe arrays integrated into LiteSpeed hardware nodes.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="rounded-2xl border border-white/5 bg-slate-900 p-4">
                  <Zap className="h-6 w-6 text-indigo-400 mb-2" />
                  <p className="text-base font-bold text-white">4x Faster File Delivery</p>
                  <p className="text-xs text-slate-400 mt-0.5">LiteSpeed Enterprise servers</p>
                </div>
                <div className="rounded-2xl border border-white/5 bg-slate-900 p-4">
                  <ShieldCheck className="h-6 w-6 text-purple-400 mb-2" />
                  <p className="text-base font-bold text-white">Zero Virus Spills</p>
                  <p className="text-xs text-slate-400 mt-0.5">Imunify360 real-time security</p>
                </div>
                <div className="rounded-2xl border border-white/5 bg-slate-900 p-4">
                  <Database className="h-6 w-6 text-pink-400 mb-2" />
                  <p className="text-base font-bold text-white">Daily JetBackup</p>
                  <p className="text-xs text-slate-400 mt-0.5">Incremental backup arrays</p>
                </div>
                <div className="rounded-2xl border border-white/5 bg-slate-900 p-4">
                  <Clock className="h-6 w-6 text-emerald-400 mb-2" />
                  <p className="text-base font-bold text-white">99.9% Uptime Commitment</p>
                  <p className="text-xs text-slate-400 mt-0.5">Secured by SLA protocol</p>
                </div>
              </div>
            </div>

            {/* Right: Awesome performance statistics graphic */}
            <div className="relative rounded-3xl border border-white/10 bg-slate-900 p-8 shadow-2xl overflow-hidden min-h-[300px] flex flex-col justify-center">
              <div className="absolute top-0 right-0 -tr-10 h-64 w-64 rounded-full bg-purple-500/10 blur-[80px]" />
              
              <div className="space-y-6 relative">
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <span className="text-xs font-bold text-slate-400 uppercase font-mono">Live Node Metrics</span>
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[9px] font-bold text-emerald-400 uppercase">ns1.hostbabyna.com</span>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-300 mb-1.5">
                      <span>PHP Delivery (LiteSpeed + LSCache)</span>
                      <span className="font-bold text-emerald-400">99.2 / 100 Speed Score</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full w-[99.2%] rounded-full bg-gradient-to-r from-purple-500 to-emerald-400" />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-300 mb-1.5">
                      <span>Server Security Isolation (CloudLinux)</span>
                      <span className="font-bold text-purple-400">100% Secure Sandbox</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full w-full rounded-full bg-gradient-to-r from-purple-500 to-indigo-500" />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-300 mb-1.5">
                      <span>DDoS & Brute-force block (Imunify360)</span>
                      <span className="font-bold text-indigo-400">0 Threat Incursions</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full w-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
                    </div>
                  </div>
                </div>

                {/* Counter statistics */}
                <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-6 text-center">
                  <div>
                    <p className="font-sans text-2xl font-black text-white">0.14s</p>
                    <p className="text-[10px] text-slate-400 uppercase mt-0.5">Avg response time</p>
                  </div>
                  <div>
                    <p className="font-sans text-2xl font-black text-white">45,000+</p>
                    <p className="text-[10px] text-slate-400 uppercase mt-0.5">Websites hosted</p>
                  </div>
                  <div>
                    <p className="font-sans text-2xl font-black text-white">99.98%</p>
                    <p className="text-[10px] text-slate-400 uppercase mt-0.5">Real-time uptime</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 5: CUSTOMER REVIEWS & TRUSTPILOT */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="customer-feedback">
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase font-mono">Trust Pilot Certification</span>
          <h2 className="font-sans text-3xl font-extrabold text-white sm:text-4xl">
            Trusted By Growing Hosting Resellers
          </h2>
          <div className="flex items-center justify-center space-x-1 pt-1.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="h-5 w-5 fill-emerald-400 text-emerald-400" />
            ))}
            <span className="text-sm font-semibold text-white ml-2">4.9 / 5.0 (1,348 total reviews)</span>
          </div>
        </div>

        {/* Reviews Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="rounded-3xl border border-white/5 bg-slate-900 p-6 space-y-4">
            <div className="flex items-center space-x-1 text-emerald-400">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="h-4 w-4 fill-emerald-400 text-emerald-400" />
              ))}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed italic">
              Switching my 30 agency accounts out of LiquidWeb to HOSTBABYNA’s Alpha Reseller tier was absolute heaven. Daily Jetbackups, white label branding, and the price is incredibly fair.
            </p>
            <div className="border-t border-white/5 pt-4">
              <p className="text-xs font-bold text-white font-sans">Sarah Jenkins</p>
              <p className="text-[10px] text-slate-400">CTO, Finova Tech</p>
            </div>
          </div>

          <div className="rounded-3xl border border-white/5 bg-slate-900 p-6 space-y-4">
            <div className="flex items-center space-x-1 text-emerald-400">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="h-4 w-4 fill-emerald-400 text-emerald-400" />
              ))}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed italic">
              The speed increase is incredible. LSCache does all the PHP caching so my e-commerce sites load within 1.2 seconds. Highly recommend their Business Pro shared plan.
            </p>
            <div className="border-t border-white/5 pt-4">
              <p className="text-xs font-bold text-white font-sans">Ahmad Al-Saeed</p>
              <p className="text-[10px] text-slate-400">Lead Cloud Architect</p>
            </div>
          </div>

          <div className="rounded-3xl border border-white/5 bg-slate-900 p-6 space-y-4">
            <div className="flex items-center space-x-1 text-emerald-400">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="h-4 w-4 fill-emerald-400 text-emerald-400" />
              ))}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed italic">
              Excellent migration experts! They moved 12 of my WP sites at midnight, configured LiteSpeed caching, and set up SSL keys with absolutely zero downtime.
            </p>
            <div className="border-t border-white/5 pt-4">
              <p className="text-xs font-bold text-white font-sans">Marcus Vance</p>
              <p className="text-[10px] text-slate-400">Digital Agency Founder</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: FAQS */}
      <section className="bg-slate-900/40 py-24 border-t border-white/5" id="hosting-faqs">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase font-mono">Frequently Asked Questions</span>
            <h2 className="font-sans text-3xl font-extrabold text-white">Got Questions? We Have Answers</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="rounded-2xl border border-white/5 bg-slate-900 p-1 overflow-hidden"
              >
                <button 
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-4 text-left font-sans text-sm font-bold text-white focus:outline-none cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`h-4 w-4 transition duration-300 ${activeFaq === idx ? 'rotate-180 text-indigo-400' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {activeFaq === idx && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-4 pb-4 text-xs text-slate-300 leading-relaxed"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: CALL TO ACTION */}
      <section className="relative overflow-hidden py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="closing-cta">
        <div className="rounded-3xl bg-gradient-to-tr from-purple-900/30 via-indigo-950/20 to-slate-900/70 border border-white/10 p-8 sm:p-16 text-center space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 -tr-10 h-64 w-64 rounded-full bg-purple-500/10 blur-[90px]" />
          
          <span className="text-xs font-bold tracking-widest text-indigo-300 uppercase font-mono">Zero Risk Hosting</span>
          <h2 className="font-sans text-3xl font-extrabold text-white sm:text-4xl max-w-xl mx-auto leading-tight text-balance">
            Try HOSTBABYNA Risk-Free With Our 30-Day Money-Back Guarantee
          </h2>
          <p className="text-sm text-slate-300 max-w-lg mx-auto">
            Not completely satisfied with the LiteSpeed speeds? Our Support Team will instantly issue a full refund, no questions asked.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link 
              href="/domains"
              className="w-full sm:w-auto rounded-xl bg-white text-slate-950 px-8 py-3.5 text-xs font-bold hover:bg-slate-100 shadow-md transition"
            >
              Search Business Domain
            </Link>
            <a 
              href="#hosting-plans"
              className="w-full sm:w-auto rounded-xl bg-indigo-600 px-8 py-3.5 text-xs font-bold text-white hover:bg-indigo-500 transition"
            >
              Purchase Hosting Plan
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
