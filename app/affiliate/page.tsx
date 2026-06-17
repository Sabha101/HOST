'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Coins, Check, HelpCircle, Trophy, Globe, Heart } from 'lucide-react';

export default function AffiliateProgram() {
  const { user } = useApp();

  const commissionTiers = [
    { type: 'Shared Cloud Hostings', rate: '10% Recurring', desc: 'Earn monthly from starter setups for blogs and portfolios.' },
    { type: 'WHM Reseller Tiers', rate: '15% Recurring', desc: 'Secure high-payout recurring sums from developers and design firms.' },
    { type: 'Master Reseller Nodes', rate: '20% Recurring', desc: 'Multiply earnings on multiple multi-tenant sub-resellers.' },
    { type: 'Alpha Reseller Infrastructure', rate: '25% Recurring', desc: 'Maximum payouts on our top-tier server cluster products.' }
  ];

  return (
    <div className="relative py-12 md:py-24" id="affiliate-landing">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Hero Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase font-mono">Affiliate Partnership Registry</span>
          <h1 className="font-sans text-3xl font-extrabold text-white sm:text-5xl">
            Partner With HOSTBABYNA.COM
          </h1>
          <p className="text-sm sm:text-base text-slate-300">
            Recommend our blazing-fast NVMe cloud hosting and WHM Reseller systems. Secure up to 25% lifetime recurring commissions on every transaction node!
          </p>
        </div>

        {/* Commission cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {commissionTiers.map((item, idx) => (
            <div key={idx} className="rounded-2xl border border-white/5 bg-slate-900 p-6 space-y-4 text-left flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-indigo-400 font-mono uppercase">Level 0{idx + 1} commission</span>
                <h3 className="text-sm font-bold text-white font-sans">{item.type}</h3>
                <p className="text-xs text-slate-400 leading-relaxed text-justify">{item.desc}</p>
              </div>
              <div className="pt-4 border-t border-white/5 flex items-baseline justify-between">
                <span className="text-xs text-slate-500">Commission Rate</span>
                <span className="text-base font-black text-emerald-400 font-mono shrink-0">{item.rate}</span>
              </div>
            </div>
          ))}
        </div>

        {/* How it works info */}
        <div className="border-t border-white/5 pt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
              <Globe className="h-5 w-5" />
            </div>
            <p className="text-sm font-bold text-white">1. Secure Referral URL</p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Register an account, navigate to the Support Client Area, and locate your customized referral code URL structure.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
              <Coins className="h-5 w-5" />
            </div>
            <p className="text-sm font-bold text-white">2. Distribute Link</p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Embed your referral URLs on your blog posts, developer resource listings, client invoice templates, or social dashboards.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
              <Trophy className="h-5 w-5" />
            </div>
            <p className="text-sm font-bold text-white">3. Collect Payouts</p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Once referral balance reaches our standard $50.00 payout threshold, request direct account bank transfers or billing balance credits instantly!
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
