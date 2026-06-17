'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { 
  Server, Check, Zap, ShieldCheck, Database, Cpu, 
  HelpCircle, Settings, Users, Star
} from 'lucide-react';

export default function MasterReseller() {
  const { addToCart } = useApp();
  const [annualBilling, setAnnualBilling] = useState(false);

  // Prices
  const plans = [
    { name: 'Master Silver', price: 24.99, resellers: '15 Reseller', accounts: '50 cPanel', storage: '80 GB NVMe', bandwidth: '2 TB', specs: ['Create up to 15 Reseller Accounts', 'Create up to 50 cPanel Accounts', '80 GB PCIe Gen 4 NVMe Storage', '2 TB Blazing-fast Bandwidth', 'Full WHM Manager access', 'White Label branding controls', 'JetBackup Daily Backups', 'Free Billing Integration Panel'] },
    { name: 'Master Gold', price: 34.99, resellers: '30 Reseller', accounts: '100 cPanel', storage: '150 GB NVMe', bandwidth: 'Unlimited', specs: ['Create up to 30 Reseller Accounts', 'Create up to 100 cPanel Accounts', '150 GB PCIe Gen 4 NVMe Storage', 'Unlimited Bandwidth allocations', 'Full WHM Manager access', 'White Label branding controls', 'JetBackup Daily Backups', 'Free WHMCS Key included', 'Imunify360 Active Malware Scanner'], popular: true },
    { name: 'Master Platinum', price: 54.99, resellers: 'Unlimited Reseller', accounts: '200 cPanel', storage: '300 GB NVMe', bandwidth: 'Unmetered', specs: ['Create Unlimited Resellers', 'Create up to 200 cPanel Accounts', '300 GB PCIe Gen 4 NVMe Storage', 'Unmetered Bandwidth allocation', 'Full WHM Manager access', 'White Label branding controls', 'Daily Automated Backups', 'Free WHMCS Billing Panel', 'Dedicated Senior Support Desk'] }
  ];

  const getDisplayPrice = (monthlyPrice: number) => {
    return (annualBilling ? monthlyPrice * 0.8 : monthlyPrice).toFixed(2);
  };

  const handleBuy = (name: string, price: number) => {
    addToCart({
      name: `${name} Master Reseller`,
      price: annualBilling ? price * 0.8 : price,
      type: 'reseller',
      cycle: annualBilling ? 'yearly' : 'monthly'
    });
    alert(`Successfully added ${name} Master Reseller Package to your Cart! Checkout using the shopping icon in the Navigation bar.`);
  };

  return (
    <div className="relative py-12 md:py-24" id="master-reseller-container">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Hero Area */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase font-mono">Resellers Management Tier</span>
          <h1 className="font-sans text-3xl font-extrabold text-white sm:text-5xl">
            Master Reseller Cloud Hosting
          </h1>
          <p className="text-sm sm:text-base text-slate-300">
            Take total control of your digital distribution channels. Master Resellers can create standard WHM Reseller accounts in addition to individual cPanel environments with zero hardware bottlenecks.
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

        {/* Plan Cards */}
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
                  Most Requested Tier
                </span>
              )}
              <div className="space-y-6">
                <div>
                  <h3 className="font-sans text-xl font-bold text-white">{p.name}</h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">Perfect packaging structure to upsell standard WHM Resellers.</p>
                </div>

                <div className="flex items-baseline">
                  <span className="font-sans text-4xl font-extrabold text-white">${getDisplayPrice(p.price)}</span>
                  <span className="text-xs text-slate-400 ml-1">/ {annualBilling ? 'yr' : 'mo'}</span>
                </div>

                <div className="h-[1px] bg-white/5" />

                <div className="grid grid-cols-2 gap-3 text-center text-xs">
                  <div className="rounded-xl bg-slate-950 p-2.5">
                    <p className="text-[10px] font-medium text-slate-500 uppercase">Resellers Cap</p>
                    <p className="font-sans text-sm font-bold text-white mt-0.5">{p.resellers}</p>
                  </div>
                  <div className="rounded-xl bg-slate-950 p-2.5">
                    <p className="text-[10px] font-medium text-slate-500 uppercase">Total cPanels</p>
                    <p className="font-sans text-sm font-bold text-white mt-0.5">{p.accounts}</p>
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
                Order Master Node
              </button>
            </div>
          ))}
        </div>

        {/* Stack comparison info */}
        <div className="border-t border-white/5 pt-16 flex flex-col items-center text-center space-y-6">
          <h2 className="font-sans text-2xl font-bold text-white">Distinguishing Master vs Ordinary Resellers</h2>
          <p className="text-slate-400 max-w-2xl text-xs sm:text-sm leading-relaxed">
            Standard reseller options limit you purely to generating cPanel accounts. Master Reseller hosting equips your WHM client registry with custom sub-allocation libraries, allowing you to bundle WHM reseller licenses to your downstream developers directly.
          </p>
        </div>

      </div>
    </div>
  );
}
