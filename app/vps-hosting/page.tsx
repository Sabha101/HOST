'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Cpu, HardDrive, Check, Zap, Server, Sliders, ArrowRight } from 'lucide-react';

export default function VPSHosting() {
  const { addToCart } = useApp();

  // Resource sliders state
  const [cpu, setCpu] = useState(2); // Cores
  const [ram, setRam] = useState(4); // GB
  const [ssd, setSsd] = useState(50); // GB

  // Calculate dynamic price based on custom sliders:
  // Base cost is $9.99/mo
  // CPU = Cores * $4.00
  // RAM = GB * $2.50
  // SSD = GB * $0.15
  const calculateCustomPrice = () => {
    return 9.99 + (cpu * 4) + (ram * 2.5) + (ssd * 0.15);
  };

  const handleBuyCustom = () => {
    const finalPrice = calculateCustomPrice();
    const configSpec = `${cpu} Cores CPU, ${ram}GB RAM, ${ssd}GB NVMe SSD`;
    addToCart({
      name: `Custom VPS Node`,
      price: finalPrice,
      type: 'vps',
      cycle: 'monthly',
      specs: configSpec
    });
    alert(`Added your custom configuration (${configSpec}) to your Cart! Checkout using the icon in the Navigation menu.`);
  };

  const presets = [
    { name: 'VPS Cloud Entry', cpu: 2, ram: 4, ssd: 40, price: 19.99, specs: ['2 vCPU Cores Intel Xeon', '4 GB DDR4 Server RAM', '40 GB Enterprise NVMe', '1 Dedicated IPv4 Address', 'Root SSH credentials access', 'Free SolusVM / Virtualizor Dashboard'] },
    { name: 'VPS Cloud Pro', cpu: 4, ram: 8, ssd: 80, price: 34.99, specs: ['4 vCPU Cores Intel Xeon', '8 GB DDR4 Server RAM', '80 GB Enterprise NVMe', '1 Dedicated IPv4 Address', 'Root SSH credentials access', 'Free SolusVM Panel', 'Managed configuration support Included'], popular: true },
    { name: 'VPS Cloud Extreme', cpu: 8, ram: 16, ssd: 160, price: 59.99, specs: ['8 vCPU Cores Intel Xeon', '16 GB DDR4 Server RAM', '160 GB Enterprise NVMe', '2 Dedicated IPv4 Addresses', 'Root SSH credentials access', 'Free SolusVM Panel', 'Dedicated Cloud Architect escalation'] }
  ];

  const handleBuyPreset = (name: string, price: number, cpuC: number, ramG: number, ssdG: number) => {
    addToCart({
      name: name,
      price: price,
      type: 'vps',
      cycle: 'monthly',
      specs: `${cpuC} Cores, ${ramG}GB RAM, ${ssdG}GB NVMe SSD`
    });
    alert(`Successfully added ${name} to your Cart!`);
  };

  return (
    <div className="relative py-12 md:py-24" id="vps-hosting-container">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Title */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase font-mono">Dedicated Resources Allocation</span>
          <h1 className="font-sans text-3xl font-extrabold text-white sm:text-5xl">
            Enterprise NVMe VPS Hosting Nodes
          </h1>
          <p className="text-sm sm:text-base text-slate-300">
            Provision dedicated server resources instantly. Fully virtualized environment featuring full SSH root access, gigabit port limits, and customized Linux operating structures.
          </p>
        </div>

        {/* SECTION A: THE INTERACTIVE CONFIGURATION SLIDER */}
        <div className="rounded-3xl border border-white/10 bg-slate-900 p-6 sm:p-10 shadow-2xl relative overflow-hidden" id="custom-vps-builder">
          <div className="absolute top-0 right-0 -tr-12 h-64 w-64 rounded-full bg-purple-500/10 blur-[90px] pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            
            {/* Sliders Area */}
            <div className="lg:col-span-3 space-y-8">
              <div className="flex items-center space-x-2">
                <Sliders className="h-5 w-5 text-indigo-400" />
                <h2 className="font-sans text-xl font-bold text-white">Interactive VPS Allocations</h2>
              </div>

              {/* Slider 1: CPU */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300 font-medium">vCPU Core Limit:</span>
                  <span className="font-bold text-white">{cpu} Cores</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="16" 
                  value={cpu}
                  onChange={(e) => setCpu(Number(e.target.value))}
                  className="w-full accent-indigo-600 bg-slate-950 h-2 rounded-full cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>1 Core</span>
                  <span>16 Cores (Max Tiers)</span>
                </div>
              </div>

              {/* Slider 2: RAM */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300 font-medium font-mono">Dedicated DDR4 RAM:</span>
                  <span className="font-bold text-white">{ram} GB RAM</span>
                </div>
                <input 
                  type="range" 
                  min="2" 
                  max="64" 
                  value={ram}
                  onChange={(e) => setRam(Number(e.target.value))}
                  className="w-full accent-indigo-600 bg-slate-950 h-2 rounded-full cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>2 GB</span>
                  <span>64 GB (Enterprise Node)</span>
                </div>
              </div>

              {/* Slider 3: SSD */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300 font-medium font-sans">NVMe RAID10 SSD:</span>
                  <span className="font-bold text-white">{ssd} GB SSD</span>
                </div>
                <input 
                  type="range" 
                  min="20" 
                  max="500" 
                  step="10"
                  value={ssd}
                  onChange={(e) => setSsd(Number(e.target.value))}
                  className="w-full accent-indigo-600 bg-slate-950 h-2 rounded-full cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>20 GB</span>
                  <span>500 GB Storage Array</span>
                </div>
              </div>
            </div>

            {/* Calculations Summary Container card */}
            <div className="lg:col-span-2 rounded-2xl border border-white/5 bg-slate-950 p-6 text-center space-y-6">
              <div>
                <span className="text-[10px] font-bold tracking-wider text-purple-400 uppercase font-mono">Simulated Configuration Cost</span>
                <p className="font-sans text-5xl font-black text-white mt-1">${calculateCustomPrice().toFixed(2)}</p>
                <p className="text-xs text-slate-500 mt-0.5">billed monthly recurring</p>
              </div>

              <div className="h-[1px] bg-white/5" />

              <div className="space-y-2 text-left text-xs text-slate-300">
                <div className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>Gigabit networking limits</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>Custom OS: CentOS, Ubuntu, Debian</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>Full SSH root credential isolation</span>
                </div>
              </div>

              <button 
                onClick={handleBuyCustom}
                className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-indigo-500 py-3 text-sm font-bold text-white hover:brightness-110 shadow-lg active:scale-95 transition cursor-pointer"
                id="buy-custom-vps-action"
              >
                Deploy Custom VPS Node
              </button>
            </div>

          </div>
        </div>

        {/* SECTION B: PRESETS PACKAGES */}
        <div className="space-y-10">
          <div className="text-center space-y-2">
            <h2 className="font-sans text-2xl font-bold text-white sm:text-3xl">Optimized VPS Presets Nodes</h2>
            <p className="text-slate-400 text-xs sm:text-sm">Standard preset tiers pre-configured on premium Intel Xeon hardware arrays.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {presets.map((preset, idx) => (
              <div 
                key={idx} 
                className={`relative rounded-3xl border p-6 flex flex-col justify-between ${
                  preset.popular 
                    ? 'border-indigo-500 bg-slate-900 shadow-xl shadow-indigo-950/20' 
                    : 'border-white/5 bg-slate-900/40'
                }`}
              >
                {preset.popular && (
                  <span className="absolute -top-3.5 right-6 rounded-full bg-gradient-to-r from-purple-600 to-indigo-500 px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
                    Best Balanced
                  </span>
                )}
                <div className="space-y-6">
                  <div>
                    <h3 className="font-sans text-xl font-bold text-white">{preset.name}</h3>
                    <p className="text-xs text-slate-400 mt-1">High capacity enterprise hosting</p>
                  </div>

                  <div className="flex items-baseline">
                    <span className="font-sans text-4xl font-extrabold text-white">${preset.price}</span>
                    <span className="text-xs text-slate-400 ml-1">/ mo</span>
                  </div>

                  <div className="h-[1px] bg-white/5" />

                  <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
                    <div className="rounded-lg bg-slate-950 p-2 border border-white/5">
                      <p className="text-slate-500">vCPU</p>
                      <p className="font-sans text-xs font-bold text-white mt-0.5">{preset.cpu} Cores</p>
                    </div>
                    <div className="rounded-lg bg-slate-950 p-2 border border-white/5">
                      <p className="text-slate-500">DDR4 RAM</p>
                      <p className="font-sans text-xs font-bold text-white mt-0.5">{preset.ram} GB</p>
                    </div>
                    <div className="rounded-lg bg-slate-950 p-2 border border-white/5">
                      <p className="text-slate-500">NVMe SSD</p>
                      <p className="font-sans text-xs font-bold text-white mt-0.5">{preset.ssd} GB</p>
                    </div>
                  </div>

                  <ul className="space-y-3.5 text-xs text-slate-300">
                    {preset.specs.map((item, idSpec) => (
                      <li key={idSpec} className="flex items-start space-x-2.5">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button 
                  onClick={() => handleBuyPreset(preset.name, preset.price, preset.cpu, preset.ram, preset.ssd)}
                  className={`w-full rounded-xl py-3.5 text-center text-xs font-bold transition mt-8 cursor-pointer ${
                    preset.popular 
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-500 text-white shadow-lg' 
                      : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  Order {preset.name} Node
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
