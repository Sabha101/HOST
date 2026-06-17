'use client';

import React from 'react';
import { Server, ShieldCheck, Globe, Star, Users, MapPin, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="relative py-12 md:py-24" id="about-us-container">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Hero Area */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase font-mono">Infrastructure Overview</span>
          <h1 className="font-sans text-3xl font-extrabold text-white sm:text-5xl">
            Our Enterprise Infrastructure Commitment
          </h1>
          <p className="text-sm sm:text-base text-slate-300">
            HOSTBABYNA.COM operates state-of-the-art server racks distributed across key global nodes (North America, UK, Europe and Asia). We exist to supply robust speed, security and total white label resiliency.
          </p>
        </div>

        {/* Global Datacenters map/specs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="rounded-2xl border border-white/5 bg-slate-900 p-6 space-y-4 text-left">
            <div className="flex items-center space-x-2 text-indigo-400">
              <MapPin className="h-5 w-5" />
              <h3 className="font-sans font-bold text-white text-base">US East (Virginia)</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed text-justify">
              Our primary high-concurrency node housing Alpha Reseller and custom VPS arrays. Directly connected to premium Tier-1 global transit networks, ensuring 8ms latencies.
            </p>
            <div className="text-[10px] bg-slate-950 p-2.5 rounded-lg font-mono text-slate-500">
              ⚡ Ping IP: 198.112.44.20
            </div>
          </div>

          <div className="rounded-2xl border border-white/5 bg-slate-900 p-6 space-y-4 text-left">
            <div className="flex items-center space-x-2 text-indigo-400">
              <MapPin className="h-5 w-5" />
              <h3 className="font-sans font-bold text-white text-base">EU Central (Frankfurt)</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed text-justify">
              Full redundant backup storage cluster arrays and EU client databases. Completely GDPR compliant, powered by 100% green renewable power sources.
            </p>
            <div className="text-[10px] bg-slate-950 p-2.5 rounded-lg font-mono text-slate-500">
              ⚡ Ping IP: 82.204.11.9
            </div>
          </div>

          <div className="rounded-2xl border border-white/5 bg-slate-900 p-6 space-y-4 text-left">
            <div className="flex items-center space-x-2 text-indigo-400">
              <MapPin className="h-5 w-5" />
              <h3 className="font-sans font-bold text-white text-base">Asia Pacific (Singapore)</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed text-justify">
              High-concurrency cluster targeting Asia and Oceania markets. Direct fiber transits cut packet dropouts to absolute zero for e-commerce developers.
            </p>
            <div className="text-[10px] bg-slate-950 p-2.5 rounded-lg font-mono text-slate-500">
              ⚡ Ping IP: 104.99.14.78
            </div>
          </div>
        </div>

        {/* Company Core SLAs & Policies */}
        <div className="border-t border-white/5 pt-16 space-y-12" id="legal">
          <div className="text-center space-y-2">
            <h2 className="font-sans text-2xl font-bold text-white sm:text-3xl">Guarantees & Legal policies</h2>
            <p className="text-slate-400 text-xs sm:text-sm">We maintain absolute transparency with our legal frameworks.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="rounded-2xl border border-white/5 bg-slate-900/60 p-6 space-y-3">
              <span className="text-[10px] font-bold text-indigo-400 uppercase font-mono">Service Level Agreement</span>
              <p className="text-sm font-bold text-white font-sans">99.9% Uptime Commitment</p>
              <p className="text-xs text-slate-400 leading-relaxed text-justify">
                Our network engineers commit to a 99.9% network availability metric over any monthly cycle. In the rare event of service disruption, HostBabyNa credits client account balances directly as outlined within our SLA documentation.
              </p>
            </div>

            <div className="rounded-2xl border border-white/5 bg-slate-900/60 p-6 space-y-3">
              <span className="text-[10px] font-bold text-indigo-400 uppercase font-mono">Refund Guarantee</span>
              <p className="text-sm font-bold text-white font-sans">30-Day Money-Back Policy</p>
              <p className="text-xs text-slate-400 leading-relaxed text-justify">
                We back our LiteSpeed Enterprise response speeds unconditionally. If you are not completely satisfied with our reseller panels or cloud hosting performance within 30 days of registration, contact support for a immediate full refund.
              </p>
            </div>

            <div className="rounded-2xl border border-white/5 bg-slate-900/60 p-6 space-y-3">
              <span className="text-[10px] font-bold text-indigo-400 uppercase font-mono">Acceptable Use Policy</span>
              <p className="text-sm font-bold text-white font-sans">Corporate Use Limitations</p>
              <p className="text-xs text-slate-400 leading-relaxed text-justify">
                To guarantee perfect performance metrics as well as protect local networks, server resource clusters are strictly limited from hosting unauthorized cryptomining daemons, bulk spam systems, or malicious file distribution depots.
              </p>
            </div>

            <div className="rounded-2xl border border-white/5 bg-slate-900/60 p-6 space-y-3">
              <span className="text-[10px] font-bold text-indigo-400 uppercase font-mono">Privacy Safeguard Assurance</span>
              <p className="text-sm font-bold text-white font-sans">Zero Personal Data Exposure</p>
              <p className="text-xs text-slate-400 leading-relaxed text-justify">
                Your local databases, uploaded files, credential protocols, and payment information remain completely private. We run local CloudLinux isolation arrays preventing system file directories visual cross-contaminations.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
