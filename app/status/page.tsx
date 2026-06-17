'use client';

import React from 'react';
import { ShieldCheck, CheckCircle2, Clock, Activity, Wifi, ShieldAlert, Cpu } from 'lucide-react';

export default function NetworkStatus() {
  const nodes = [
    { name: 'US East (Virginia) Alpha Node Core-1', status: 'Operational', uptime: '99.99%', latency: '12ms', speed: '10 Gbps' },
    { name: 'US East (Virginia) VPS Hypervisor-4', status: 'Operational', uptime: '99.98%', latency: '14ms', speed: '20 Gbps' },
    { name: 'EU Central (Frankfurt) Storage Backup Cluster-1', status: 'Operational', uptime: '100%', latency: '35ms', speed: '40 Gbps' },
    { name: 'Asia Pacific (Singapore) Cloud Proxy Node-2', status: 'Operational', uptime: '99.95%', latency: '82ms', speed: '10 Gbps' },
    { name: 'Global DNS Cluster Anycast Array', status: 'Operational', uptime: '100%', latency: '4ms', speed: 'Unlimited' },
    { name: 'Imunify360 Integrated Live Defense System', status: 'Active Scan', uptime: '100%', latency: '0ms', speed: 'Extreme Guard' }
  ];

  return (
    <div className="relative py-12 md:py-24" id="network-status-container">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Title / Summary */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase font-mono">Real-Time Infrastructure Auditing</span>
          <h1 className="font-sans text-3xl font-extrabold text-white sm:text-5xl flex items-center justify-center space-x-2.5">
            <Activity className="h-8 w-8 text-emerald-400 animate-pulse shrink-0" />
            <span>Network Status Dashboard</span>
          </h1>
          <p className="text-sm text-slate-300">
            Monitor real-time server health, latency, uptime ratios, and network defense logs for HOSTBABYNA enterprise datacenters.
          </p>
        </div>

        {/* Global Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-white/5 bg-slate-900 p-6 text-center space-y-2">
            <p className="text-slate-500 text-[10px] uppercase font-mono">Global Node Status</p>
            <p className="text-2xl font-bold text-emerald-400 flex items-center justify-center space-x-2">
              <CheckCircle2 className="h-5 w-5" />
              <span>All Systems Nominal</span>
            </p>
          </div>
          <div className="rounded-2xl border border-white/5 bg-slate-900 p-6 text-center space-y-2">
            <p className="text-slate-500 text-[10px] uppercase font-mono">30-Day Average Uptime</p>
            <p className="text-2xl font-black text-white">99.982%</p>
          </div>
          <div className="rounded-2xl border border-white/5 bg-slate-900 p-6 text-center space-y-2">
            <p className="text-slate-500 text-[10px] uppercase font-mono">Threat Mitigated (24h)</p>
            <p className="text-2xl font-black text-white">41,209 attacks blocked</p>
          </div>
        </div>

        {/* Node status list */}
        <div className="rounded-2xl border border-white/5 bg-slate-900 p-6 sm:p-8 space-y-6 text-left">
          <div className="flex items-center space-x-2 border-b border-white/5 pb-4">
            <Wifi className="h-5 w-5 text-indigo-400" />
            <h3 className="font-sans text-lg font-bold text-white">Edge Node Cluster Metrics</h3>
          </div>

          <div className="space-y-4">
            {nodes.map((node, index) => (
              <div key={index} className="rounded-xl bg-slate-950 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border border-white/5">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-white">{node.name}</p>
                  <p className="text-[10px] text-slate-500">Transit connection capacity: <strong className="text-slate-400">{node.speed}</strong> • Latency: <strong className="text-indigo-400 font-mono">{node.latency}</strong></p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 shrink-0 border-t border-white/5 sm:border-none pt-2.5 sm:pt-0">
                  <div className="text-right">
                    <p className="text-[10px] text-slate-500">30d Uptime</p>
                    <p className="text-xs font-bold text-white font-mono">{node.uptime}</p>
                  </div>
                  <span className="rounded bg-emerald-500/15 px-2.5 py-1 text-[10px] font-bold text-emerald-400 tracking-wider flex items-center space-x-1 uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                    <span>{node.status}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Maintenance Schedule logs */}
        <div className="border-t border-white/5 pt-12 space-y-6 text-left">
          <div className="flex items-center space-x-2">
            <Clock className="h-5 w-5 text-indigo-400" />
            <h2 className="font-sans text-xl font-bold text-white">Completed Auditing Schedules</h2>
          </div>

          <div className="space-y-4 max-w-3xl">
            <div className="relative border-l-2 border-white/5 pl-6 pb-6 space-y-1">
              <span className="absolute -left-[6px] top-1 h-2.5 w-2.5 rounded-full bg-indigo-500" />
              <p className="text-[10px] text-slate-500 font-mono">June 14, 2026 - COMPLETED</p>
              <h4 className="text-xs font-bold text-white">US East (Virginia) Port Aggregator Expansion</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Swapped secondary fiber channel aggregates to accommodate rising reseller VPS cluster traffics. Uptime remained completely unaffected under 100% active state.
              </p>
            </div>

            <div className="relative border-l-2 border-white/5 pl-6 space-y-1">
              <span className="absolute -left-[6px] top-1 h-2.5 w-2.5 rounded-full bg-indigo-500" />
              <p className="text-[10px] text-slate-500 font-mono">May 28, 2026 - COMPLETED</p>
              <h4 className="text-xs font-bold text-white">Primary Imunify360 Rules Update</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Refreshed advanced live malware definitions registry database. 0% interruption monitored.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
