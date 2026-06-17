'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { 
  Database, Check, Zap, ShieldCheck, Cpu, HardDrive, 
  HelpCircle, Settings, Award, Users, ArrowRight
} from 'lucide-react';

export default function ResellerHosting() {
  const { addToCart } = useApp();
  const [annualBilling, setAnnualBilling] = useState(false);

  // Prices
  const plans = [
    { name: 'WHM Starter', price: 14.99, accounts: '25 cPanel', storage: '50 GB NVMe', bandwidth: '1 TB', desc: 'Perfect solution for designers managing multiple client sites.', specs: ['25 cPanel Accounts limits', '50 GB PCIe Gen 4 NVMe Storage', '1 TB High-speed Bandwidth', 'Free Hosti/WHMCS Automation', 'White Label branding controls', 'JetBackup Incremental Daily', 'Private/Custom Nameservers'] },
    { name: 'WHM Professional', price: 24.99, accounts: '50 cPanel', storage: '100 GB NVMe', bandwidth: 'Unlimited', desc: 'Engineered for dedicated agencies looking to fully white-label their host services.', specs: ['50 cPanel Accounts limits', '100 GB PCIe Gen 4 NVMe Storage', 'Unlimited Bandwidth allocations', 'Free WHMCS / Blesta Licenses', 'White Label branding controls', 'JetBackup Automated Daily', 'Private/Custom Nameservers', 'Imunify360 Live Firewall Protection'], popular: true },
    { name: 'WHM Enterprise', price: 39.99, accounts: '100 cPanel', storage: '200 GB NVMe', bandwidth: 'Unmetered', desc: 'Ultimate scale limits for established web design studios or hosting startups.', specs: ['100 cPanel Accounts limits', '200 GB PCIe Gen 4 NVMe Storage', 'Unmetered Bandwidth allocation', 'Free WHMCS Key included', 'Custom Branding & DNS templates', 'JetBackup Daily Backup array', 'Imunify360 Shield active', '24/7 priority senior developer desk'] }
  ];

  const getDisplayPrice = (monthlyPrice: number) => {
    return (annualBilling ? monthlyPrice * 0.8 : monthlyPrice).toFixed(2);
  };

  const handleBuy = (name: string, price: number) => {
    addToCart({
      name: `${name} Reseller Hosting`,
      price: annualBilling ? price * 0.8 : price,
      type: 'reseller',
      cycle: annualBilling ? 'yearly' : 'monthly'
    });
    alert(`Successfully added ${name} Reseller Hosting Package to your Cart! Checkout using the shopping icon in the Navigation bar.`);
  };

  return (
    <div className="relative py-12 md:py-24" id="whm-reseller-container">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Title Block */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase font-mono">White Label Hosting Startup</span>
          <h1 className="font-sans text-3xl font-extrabold text-white sm:text-5xl">
            WHM Reseller Cloud Hosting
          </h1>
          <p className="text-sm sm:text-base text-slate-300">
            Launch your own secure web hosting brand today. Create cPanel accounts, configure personalized custom branding/DNS, and automate invoices seamlessly with WHM access.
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
              <span className="rounded-full bg-purple-500/10 px-2 py-0.5 text-[9px] text-purple-300 font-bold uppercase">Save 20%</span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((p, idx) => (
            <div 
              key={idx} 
              className={`relative rounded-3xl border p-6 sm:p-8 flex flex-col justify-between ${
                p.popular 
                  ? 'border-indigo-500 bg-slate-900 shadow-xl shadow-indigo-950/20' 
                  : 'border-white/5 bg-slate-900/40'
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3.5 right-6 rounded-full bg-gradient-to-r from-purple-600 to-indigo-500 px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
                  Highly Popular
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

                <div className="grid grid-cols-2 gap-3 text-center text-xs">
                  <div className="rounded-xl bg-slate-950 p-2.5">
                    <p className="text-[10px] font-medium text-slate-500 uppercase">Accounts Limit</p>
                    <p className="font-sans text-sm font-bold text-white mt-0.5">{p.accounts}</p>
                  </div>
                  <div className="rounded-xl bg-slate-950 p-2.5">
                    <p className="text-[10px] font-medium text-slate-500 uppercase">Storage SSD</p>
                    <p className="font-sans text-sm font-bold text-white mt-0.5">{p.storage}</p>
                  </div>
                </div>

                <ul className="space-y-3 text-xs text-slate-300">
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
                Provision Reseller Node
              </button>
            </div>
          ))}
        </div>

        {/* Reseller Feature Grid */}
        <div className="border-t border-white/5 pt-16">
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase font-mono">Standard WHM Framework</span>
            <h2 className="font-sans text-2xl font-bold text-white sm:text-3xl">Comprehensive White-Label Architecture</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl border border-white/5 bg-slate-900/60 p-6 space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                <Settings className="h-5 w-5" />
              </div>
              <p className="text-sm font-bold text-white">WHM Dashboard Access</p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Full WebHost Manager account rights permitting instant disk quotas, user package setups, and suspension tools.
              </p>
            </div>

            <div className="rounded-2xl border border-white/5 bg-slate-900/60 p-6 space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                <Users className="h-5 w-5" />
              </div>
              <p className="text-sm font-bold text-white">Create cPanel Accounts</p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Provide individual cPanel dashboards to your customers complete with databases, domains, and email controls.
              </p>
            </div>

            <div className="rounded-2xl border border-white/5 bg-slate-900/60 p-6 space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                <Award className="h-5 w-5" />
              </div>
              <p className="text-sm font-bold text-white">WHMCS Billing Panels</p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Get free licensing access to Blesta or premium WHMCS billing plugins to automate client accounts setups immediately.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
