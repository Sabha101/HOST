'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { 
  Cloud, Check, Zap, ShieldCheck, Mail, Globe, 
  HelpCircle, Star, ArrowRight, ShieldAlert, Cpu, HardDrive
} from 'lucide-react';

export default function SharedHosting() {
  const { addToCart } = useApp();
  const [annualBilling, setAnnualBilling] = useState(false);

  // Pricing packages
  const plans = [
    { name: 'Starter Cloud', price: 3.99, desc: 'Ideal for starting your first blog or professional portfolio site.', specs: ['1 Hosted Website', '10 GB NVMe Storage', '100 GB Premium Bandwidth', 'Free AutoSSL Certificate', 'cPanel Control Panel', 'Weekly Incremental Backups', 'MySQL Databases: 2', '24/7 Priority Support'] },
    { name: 'Business Pro', price: 7.99, desc: 'Optimized for high-volume corporate sites, forums or e-commerce structures.', specs: ['Unlimited Websites', '50 GB NVMe Storage', 'Unlimited Bandwidth', 'Free SSL & JetBackup', 'LiteSpeed Web Server Enterprise', 'Imunify360 Live Shielding', 'cPanel + Softaculous Tool', 'Private SSL Certificates'], popular: true },
    { name: 'Enterprise Elite', price: 12.99, desc: 'Uncapped node resources for massive digital agencies and high-traffic operations.', specs: ['Unlimited Websites', '100 GB NVMe Storage', 'Unmetered Bandwidth', 'Free Dedicated IP Address', 'LiteSpeed + LSCache Active', 'JetBackup Daily Backups', 'Imunify360 Extreme Shielding', '24/7 Specialized Engineer Priority'] }
  ];

  const getDisplayPrice = (monthlyPrice: number) => {
    return (annualBilling ? monthlyPrice * 0.8 : monthlyPrice).toFixed(2);
  };

  const handleBuy = (name: string, price: number) => {
    addToCart({
      name: `${name} Shared Hosting`,
      price: annualBilling ? price * 0.8 : price,
      type: 'hosting',
      cycle: annualBilling ? 'yearly' : 'monthly'
    });
    alert(`Successfully added ${name} to your Cart! Checkout using the shopping icon in the Navigation bar.`);
  };

  return (
    <div className="relative py-12 md:py-24" id="shared-hosting-container">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Title / Hero */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase font-mono">Enterprise Speed Tier</span>
          <h1 className="font-sans text-3xl font-extrabold text-white sm:text-5xl">
            NVMe SSD Shared Cloud Hosting
          </h1>
          <p className="text-sm sm:text-base text-slate-300">
            Unleash up to 75x faster file transfers and database responses compared to standard formats. Backed by LiteSpeed and CloudLinux accounts isolation.
          </p>

          <div className="flex items-center justify-center space-x-3 pt-4">
            <span className={`text-xs ${!annualBilling ? 'text-white' : 'text-slate-400'}`}>Monthly</span>
            <button 
              onClick={() => setAnnualBilling(!annualBilling)}
              className="relative h-6 w-11 rounded-full bg-indigo-600 p-0.5 transition duration-200 focus:outline-none"
              aria-label="Toggle Annual Billing"
            >
              <div className={`h-5 w-5 rounded-full bg-white shadow-md transform transition duration-200 ${annualBilling ? 'translate-x-5' : ''}`} />
            </button>
            <span className={`text-xs flex items-center space-x-1 ${annualBilling ? 'text-indigo-400 font-semibold' : 'text-slate-400'}`}>
              <span>Annually</span>
              <span className="rounded-full bg-purple-500/10 px-2 py-0.5 text-[9px] text-purple-300 font-black">Save 20%</span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((p, idx) => (
            <div 
              key={idx} 
              className={`relative rounded-2xl border p-6 sm:p-8 flex flex-col justify-between sleek-card-hover ${
                p.popular 
                  ? 'border-indigo-500 bg-slate-900/90 shadow-xl shadow-indigo-950/20' 
                  : 'border-white/5 bg-slate-900/30 sleek-glass'
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3.5 right-6 rounded-full bg-gradient-to-r from-purple-600 to-indigo-500 px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
                  Recommended Choice
                </span>
              )}
              <div className="space-y-6">
                <div>
                  <h3 className="font-sans text-xl font-bold text-white">{p.name}</h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{p.desc}</p>
                </div>

                <div className="flex items-baseline">
                  <span className="font-sans text-4xl font-extrabold text-white">${getDisplayPrice(p.price)}</span>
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
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-500 text-white shadow-lg' 
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                Launch {p.name}
              </button>
            </div>
          ))}
        </div>

        {/* Feature Highlights Grid */}
        <div className="border-t border-white/5 pt-16">
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase font-mono">Core Hosting Stack</span>
            <h2 className="font-sans text-2xl font-bold text-white sm:text-3xl">Professional Cloud Technologies Built-In</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="rounded-2xl border border-white/5 bg-slate-900/60 p-6 space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                <Zap className="h-5 w-5" />
              </div>
              <p className="text-sm font-bold text-white">LiteSpeed Web Server</p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Replaces standard Apache with blazing fast concurrent connection loads and smart HTTP/3 protocols.
              </p>
            </div>

            <div className="rounded-2xl border border-white/5 bg-slate-900/60 p-6 space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <p className="text-sm font-bold text-white">Imunify360 Core</p>
              <p className="text-xs text-slate-400 leading-relaxed">
                6-layer premium security suite offering live threat monitoring, local firewalls, and instant file scanners.
              </p>
            </div>

            <div className="rounded-2xl border border-white/5 bg-slate-900/60 p-6 space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                <HardDrive className="h-5 w-5" />
              </div>
              <p className="text-sm font-bold text-white">NVMe RAID Array</p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Enterprise PCI-e NVMe solid state drives delivering incredible read-write IOPS speed limits.
              </p>
            </div>

            <div className="rounded-2xl border border-white/5 bg-slate-900/60 p-6 space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-500/10 text-pink-400">
                <Cloud className="h-5 w-5" />
              </div>
              <p className="text-sm font-bold text-white">Daily JetBackups</p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Incremental automated backup points saved on dedicated secondary partitions for seamless file recovery.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
