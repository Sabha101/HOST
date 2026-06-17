'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { 
  Zap, Check, ShieldCheck, Globe, Star, ArrowRight, Cpu, HardDrive, LayoutGrid, RotateCcw, ShieldAlert, Sparkles
} from 'lucide-react';

export default function WordPressHosting() {
  const { addToCart } = useApp();
  const [annualBilling, setAnnualBilling] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  // WordPress specific premium packages
  const plans = [
    { 
      name: 'WP Starter', 
      price: 4.99, 
      desc: 'Optimized speed and automated core updates for one primary blog or startup site.', 
      specs: [
        '1 WordPress Website', 
        '15 GB PCIe NVMe Storage', 
        'Unlimited Premium Bandwidth', 
        'Pre-configured LiteSpeed Cache', 
        'Auto Core & Plugins Updates', 
        'Free SSL & DDoS Protection', 
        'MySQL Databases: 2', 
        'Daily Automatical Backups'
      ] 
    },
    { 
      name: 'WP Business Pro', 
      price: 9.99, 
      desc: 'Built for corporate blogs, thriving business sites, and professional e-commerce stores.', 
      specs: [
        '5 WordPress Websites', 
        '60 GB PCIe NVMe SSD', 
        'Unmetered Bandwidth Allocation', 
        '1-Click Staging Sandbox Tool', 
        'LiteSpeed Cache Enterprise', 
        'Imunify360 Active Malware Shield', 
        'Free WP Migration Assistance', 
        'WP-CLI & SSH Terminal Access'
      ], 
      popular: true 
    },
    { 
      name: 'WP Cloud Agency', 
      price: 19.99, 
      desc: 'Top-tier cloud container limits for agencies, developers, and heavy WooCommerce stores.', 
      specs: [
        'Unlimited WP Websites', 
        '120 GB NVMe Enterprise Storage', 
        'Uncapped Bandwidth Tiers', 
        'Unlimited Staging Environments', 
        'JetBackup Daily Restores', 
        'Dedicated IP Address Included', 
        'Active Cloud CDN Routing', 
        '24/7 Elite WordPress Engineer SLA'
      ] 
    }
  ];

  // FAQ structured dataset
  const faqs = [
    {
      q: 'What is WordPress hosting, and how does it differ from standard plans?',
      a: 'WordPress Hosting is meticulously pre-tuned specifically for WordPress code structures. It is loaded onto NVMe LiteSpeed Enterprise web servers pre-integrated with LSCache object caching. Databases are isolated on separate solid-state drives, giving your site up to 10x faster response periods compared to generic hosting.'
    },
    {
      q: 'Do you assist with importing my existing WordPress websites?',
      a: 'Yes, 100%! We offer free, seamless, zero-downtime WordPress migrations on all active subscriptions. Our dedicated support team handles file migrations, database transfers, SSL setups, and secondary redirects without dropping online connections.'
    },
    {
      q: 'What are automated WordPress core updates and staging sandboxes?',
      a: 'Core Updates monitor releases and safely apply security critical patches with auto-rollback features on failure. Staging allows you to clone your live site into a secure private directory with 1-click, test layouts or new plugins, and push modifications back to your live domain instantly.'
    },
    {
      q: 'Is high-performance LSCache included with these WordPress nodes?',
      a: 'Absolutely! Our server-level cache is directly configured to run the LiteSpeed Cache (LSCache) engine natively, which significantly speeds up database queries, reduces file sizes, and handles intensive peak traffic patterns with ease.'
    }
  ];

  const getDisplayPrice = (monthlyPrice: number) => {
    return (annualBilling ? monthlyPrice * 0.8 : monthlyPrice).toFixed(2);
  };

  const handleBuy = (name: string, price: number) => {
    const finalPrice = annualBilling ? price * 0.8 : price;
    addToCart({
      name: `${name} WordPress Hosting`,
      price: finalPrice,
      type: 'hosting',
      cycle: annualBilling ? 'yearly' : 'monthly'
    });
    alert(`Successfully added ${name} to your Cart! Checkout using the shopping icon in the Navigation bar.`);
  };

  return (
    <div className="relative py-12 md:py-24" id="wordpress-hosting-view">
      {/* Visual background ambient details */}
      <div className="absolute top-0 left-1/3 -z-10 h-72 w-72 rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-80 w-80 rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* HERO / INTRO */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold tracking-widest text-amber-400 uppercase font-mono flex items-center justify-center space-x-1.5">
            <Zap className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
            <span>Pre-tuned Ultra Performance</span>
          </span>
          <h1 className="font-sans text-3xl font-extrabold text-white sm:text-5xl leading-tight">
            Advanced Managed <br className="hidden sm:inline" /> WordPress Hosting Tiers
          </h1>
          <p className="text-sm sm:text-base text-slate-300">
            Harness client-ready WordPress nodes equipped with native LiteSpeed Enterprise, PCIe NVMe storage arrays, automatic rollback backups, and 1-click staging dashboards.
          </p>

          {/* Billings switch */}
          <div className="flex items-center justify-center space-x-3 pt-6">
            <span className={`text-xs ${!annualBilling ? 'text-white' : 'text-slate-400'}`}>Monthly Billing</span>
            <button 
              onClick={() => setAnnualBilling(!annualBilling)}
              className="relative h-6.5 w-12 rounded-full bg-amber-500 p-0.5 transition duration-200 focus:outline-none"
              aria-label="Toggle Annual Billing"
            >
              <div className={`h-5.5 w-5.5 rounded-full bg-slate-950 shadow-md transform transition duration-200 ${annualBilling ? 'translate-x-5.5' : ''}`} />
            </button>
            <span className={`text-xs flex items-center space-x-1.5 ${annualBilling ? 'text-amber-400 font-semibold' : 'text-slate-400'}`}>
              <span>Annually</span>
              <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[9px] text-amber-300 font-bold uppercase tracking-wider">Save 20%</span>
            </span>
          </div>
        </div>

        {/* PRICING PLANS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="wp-plans-grid-row">
          {plans.map((p, idx) => (
            <div 
              key={idx} 
              className={`relative rounded-2xl border p-6 sm:p-8 flex flex-col justify-between sleek-card-hover ${
                p.popular 
                  ? 'border-amber-500 bg-slate-900/90 shadow-2xl shadow-amber-950/10' 
                  : 'border-white/5 bg-slate-900/30 sleek-glass'
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3.5 right-6 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 px-3 py-1 text-[10px] font-bold text-slate-950 uppercase tracking-widest">
                  Highly Popular
                </span>
              )}
              <div className="space-y-6">
                <div>
                  <h3 className="font-sans text-xl font-extrabold text-white">{p.name}</h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">{p.desc}</p>
                </div>

                <div className="flex items-baseline">
                  <span className="font-sans text-4xl font-black text-white">${getDisplayPrice(p.price)}</span>
                  <span className="text-xs text-slate-400 ml-1">/ {annualBilling ? 'yr' : 'mo'}</span>
                </div>

                <div className="h-[1px] bg-white/5" />

                <ul className="space-y-3.5 text-xs text-slate-300">
                  {p.specs.map((spec, sIdx) => (
                    <li key={sIdx} className="flex items-start space-x-2.5">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                onClick={() => handleBuy(p.name, p.price)}
                className={`w-full rounded-xl py-3.5 text-center text-xs font-bold transition mt-8 cursor-pointer ${
                  p.popular 
                    ? 'bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-lg' 
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                Deploy {p.name} Instance
              </button>
            </div>
          ))}
        </div>

        {/* FEATURE HIGHLIGHTS */}
        <div className="rounded-2xl border border-white/5 bg-slate-900/45 p-6 sm:p-10 sleek-glass shadow-2xl" id="wp-feature-highlights-card">
          <div className="text-center space-y-2 mb-12">
            <h2 className="font-sans text-2xl font-bold text-white sm:text-3xl">Engineered Exclusively for WordPress speed</h2>
            <p className="text-xs sm:text-sm text-slate-400">Maximize organic reach with optimized core infrastructure built for elite agencies.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3 bg-slate-950/40 p-5 rounded-xl border border-white/5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400">
                <Cpu className="h-5.5 w-5.5" />
              </div>
              <h3 className="text-base font-bold text-white">Full-Stack Nvme SSDs</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                We run advanced PCIe SSD arrays that bypass conventional SATA controllers. WordPress database reads occur with zero queuing.
              </p>
            </div>

            <div className="space-y-3 bg-slate-950/40 p-5 rounded-xl border border-white/5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400">
                <RotateCcw className="h-5.5 w-5.5" />
              </div>
              <h3 className="text-base font-bold text-white">1-Click Sandbox Staging</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Test updates, premium themes, or heavy plugins safely. Once you are comfortable, deploy edits to production immediately without disruption.
              </p>
            </div>

            <div className="space-y-3 bg-slate-950/40 p-5 rounded-xl border border-white/5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400">
                <ShieldCheck className="h-5.5 w-5.5" />
              </div>
              <h3 className="text-base font-bold text-white">Imunify360 Anti-Malwall</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Constant file sweeps detect malware injections, PHP code exploits, and brute-force logins instantly before harmful codes execute.
              </p>
            </div>
          </div>
        </div>

        {/* WP SPECIFIC ACCORDION FAQ */}
        <div className="max-w-4xl mx-auto space-y-6" id="wp-faq-section-container">
          <div className="text-center space-y-2">
            <h2 className="font-sans text-2xl font-bold text-white sm:text-3xl">Frequently Answered Queries</h2>
            <p className="text-xs sm:text-sm text-slate-400">Everything you want to know about our high speed WordPress cloud setups.</p>
          </div>

          <div className="space-y-3 pt-6">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="rounded-xl border border-white/5 bg-slate-900/20 sleek-glass p-1 overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between text-left p-4 focus:outline-none"
                >
                  <span className="font-sans text-sm font-semibold text-white">{faq.q}</span>
                  <span className="ml-4 shrink-0 text-slate-400">
                    {activeFaq === idx ? '−' : '+'}
                  </span>
                </button>
                {activeFaq === idx && (
                  <div className="px-4 pb-4 pt-1 border-t border-white/5">
                    <p className="text-xs text-slate-300 leading-relaxed pt-2">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
