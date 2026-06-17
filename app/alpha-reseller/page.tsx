'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { 
  Cpu, Check, Zap, ShieldCheck, Database, Server, 
  HelpCircle, Settings, Users, Star, Layers
} from 'lucide-react';

export default function AlphaReseller() {
  const { addToCart } = useApp();
  const [annualBilling, setAnnualBilling] = useState(false);

  // Prices
  const plans = [
    { name: 'Alpha Titan', price: 44.99, masters: '10 Master Tiers', resellers: '40 Resellers', accounts: '100 cPanel', storage: '150 GB NVMe', specs: ['Create up to 10 Master Resellers', 'Create up to 40 standard Resellers', 'Create up to 100 cPanel Accounts', '150 GB PCIe Gen 4 NVMe Storage', 'Unmetered Premium Bandwidth', 'Full WHM admin capabilities', 'White Label naming controls', 'Daily Automated Backups-JetBackup'] },
    { name: 'Alpha Apex', price: 69.99, masters: '25 Master Tiers', resellers: '100 Resellers', accounts: '200 cPanel', storage: '300 GB NVMe', specs: ['Create up to 25 Master Resellers', 'Create up to 100 standard Resellers', 'Create up to 200 cPanel Accounts', '300 GB PCIe Gen 4 NVMe Storage', 'Unmetered Premium Bandwidth', 'Full WHM admin capabilities', 'White Label naming controls', 'Daily Automated Backups-JetBackup', 'WHMCS/Hosti Free automation license', 'Imunify360 Integrated Live Protection'], popular: true },
    { name: 'Alpha Ultimate', price: 99.99, masters: 'Unlimited Masters', resellers: 'Unlimited Resellers', accounts: 'Unlimited cPanels', storage: '500 GB NVMe', specs: ['Create Unlimited Master Resellers', 'Create Unlimited standard Resellers', 'Create Unlimited cPanel Accounts', '500 GB PCIe Gen 4 NVMe Storage', 'Unmetered Premium Bandwidth', 'White Label Custom Nameservers', 'Daily JetBackup automated snapshots', 'WHMCS Billing Panel License Key', 'VIP dedicated cloud engineer priority'] }
  ];

  const getDisplayPrice = (monthlyPrice: number) => {
    return (annualBilling ? monthlyPrice * 0.8 : monthlyPrice).toFixed(2);
  };

  const handleBuy = (name: string, price: number) => {
    addToCart({
      name: `${name} Alpha Reseller`,
      price: annualBilling ? price * 0.8 : price,
      type: 'reseller',
      cycle: annualBilling ? 'yearly' : 'monthly'
    });
    alert(`Successfully added ${name} Alpha Reseller Package to your Cart! Checkout using the shopping icon in the Navigation bar.`);
  };

  return (
    <div className="relative py-12 md:py-24" id="alpha-reseller-container">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Header Title */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase font-mono">Top-Tier Reseller Infrastructure</span>
          <h1 className="font-sans text-3xl font-extrabold text-white sm:text-5xl">
            Alpha Reseller Cloud Hosting
          </h1>
          <p className="text-sm sm:text-base text-slate-300">
            The ultimate reseller tier. Generate complete Master Reseller, standard WHM Reseller, and individual cPanel hosting accounts securely under your own private label brand.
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

        {/* Pricing Grid */}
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
                  Highly Custom Config
                </span>
              )}
              <div className="space-y-6">
                <div>
                  <h3 className="font-sans text-xl font-bold text-white">{p.name}</h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">Top tier distribution model for serious hosting providers.</p>
                </div>

                <div className="flex items-baseline">
                  <span className="font-sans text-4xl font-extrabold text-white">${getDisplayPrice(p.price)}</span>
                  <span className="text-xs text-slate-400 ml-1">/ {annualBilling ? 'yr' : 'mo'}</span>
                </div>

                <div className="h-[1px] bg-white/5" />

                <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
                  <div className="rounded-lg bg-slate-950 p-2">
                    <p className="font-medium text-slate-500">Masters</p>
                    <p className="font-sans text-xs font-bold text-white mt-0.5">{p.masters.split(' ')[0]}</p>
                  </div>
                  <div className="rounded-lg bg-slate-950 p-2">
                    <p className="font-medium text-slate-500">WHM Tiers</p>
                    <p className="font-sans text-xs font-bold text-white mt-0.5">{p.resellers.split(' ')[0]}</p>
                  </div>
                  <div className="rounded-lg bg-slate-950 p-2">
                    <p className="font-medium text-slate-500">cPanel Max</p>
                    <p className="font-sans text-xs font-bold text-white mt-0.5">{p.accounts.split(' ')[0]}</p>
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
                Provision Alpha Tier
              </button>
            </div>
          ))}
        </div>

        {/* Informative Grid detailing Multi-Tiers */}
        <div className="border-t border-white/5 pt-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <Layers className="h-10 w-10 text-indigo-400" />
            <h3 className="font-sans text-xl font-bold text-white mt-4">Understanding Alpha Reseller Hierarchy Tiers</h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
              Alpha Resellers host clients on isolated cloud hardware nodes. Under normal WHM systems, you are limited to producing single clients accounts. With Alpha capabilities, you handle reseller licensing, selling Master Resellers and traditional packages while controlling account allocations down to raw IOPS speed limits.
            </p>
          </div>
          <div className="rounded-2xl border border-white/5 bg-slate-900/60 p-6 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400 font-mono">Our Alpha Cloud Assurances</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center space-x-2.5">
                <Check className="h-4 w-4 text-emerald-400" />
                <span>Isolated hardware limits (CloudLinux OS LVEs)</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Check className="h-4 w-4 text-emerald-400" />
                <span>White Label Nameservers delegation</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Check className="h-4 w-4 text-emerald-400" />
                <span>No hidden pricing additions or TLD license penalties</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
