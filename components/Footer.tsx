'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Server, Sparkles, Check, DollarSign } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-slate-950 text-slate-400 overflow-hidden" id="main-host-footer">
      {/* Background Decorative Radial Gradient */}
      <div className="absolute top-0 left-1/4 -z-10 h-96 w-96 rounded-full bg-purple-900/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 -z-10 h-96 w-96 rounded-full bg-indigo-900/10 blur-[130px] pointer-events-none" />

      {/* Main Links Container Grid */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-6 mb-16">
          
          {/* Brand Introduction */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 text-white shadow-md">
                <Server className="h-5.5 w-5.5" />
              </div>
              <span className="font-sans text-xl font-bold tracking-tight text-white">
                HOST<span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">BABYNA</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              We provide enterprise-grade hosting infrastructure backed by high-speed NVMe arrays, premium LiteSpeed servers, CloudLinux isolated resources, and 24/7 technical experts.
            </p>
            <div className="space-y-3.5 text-sm">
              <div className="flex items-center space-x-3 text-slate-300">
                <MapPin className="h-4 w-4 text-purple-400 shrink-0" />
                <span>Suite 504, Cloud Platform District, USA</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-300">
                <Phone className="h-4 w-4 text-indigo-400 shrink-0" />
                <span>+1 (888) HOST-BABY-NA</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-300">
                <Mail className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>support@hostbabyna.com</span>
              </div>
            </div>
          </div>

          {/* Hosting Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Hosting Services</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/shared-hosting" className="transition hover:text-white">Shared Hosting</Link></li>
              <li><Link href="/reseller-hosting" className="transition hover:text-white">Reseller Hosting</Link></li>
              <li><Link href="/master-reseller" className="transition hover:text-white">Master Reseller</Link></li>
              <li><Link href="/alpha-reseller" className="transition hover:text-white">Alpha Reseller</Link></li>
              <li><Link href="/vps-hosting" className="transition hover:text-white">VPS Cloud Hosting</Link></li>
            </ul>
          </div>

          {/* Domains */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Domains & SSL</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/domains" className="transition hover:text-white">Register Domain</Link></li>
              <li><Link href="/domains?tab=transfer" className="transition hover:text-white">Transfer Domain</Link></li>
              <li><Link href="/shared-hosting" className="transition hover:text-white">Free SSL Cerficates</Link></li>
              <li><Link href="/vps-hosting" className="transition hover:text-white">Private Nameservers</Link></li>
              <li><Link href="/about" className="transition hover:text-white">Premium Datacenters</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Support & Tools</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/support" className="transition hover:text-white">Knowledge Base</Link></li>
              <li><Link href="/support?tab=tickets" className="transition hover:text-white">Open Ticket</Link></li>
              <li><Link href="/status" className="transition hover:text-white">Network Status</Link></li>
              <li><Link href="/support?tab=announce" className="transition hover:text-white">Announcements</Link></li>
              <li><Link href="/support?tab=kb" className="transition hover:text-white">Tech Tutorials</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Our Company</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/about" className="transition hover:text-white">About Us</Link></li>
              <li><Link href="/blog" className="transition hover:text-white">Latest Blog</Link></li>
              <li><Link href="/affiliate" className="transition hover:text-white">Affiliate Program</Link></li>
              <li><Link href="/contact" className="transition hover:text-white">Contact Us</Link></li>
              <li><Link href="/support" className="transition hover:text-white">Help Desk</Link></li>
            </ul>
          </div>

        </div>

        {/* Technical Partners Logos bar */}
        <div className="border-t border-b border-white/5 py-8 my-10 flex flex-wrap items-center justify-between gap-6 opacity-60">
          <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">TECHNOLOGY PROVIDERS & SLA PARTNERS</span>
          <div className="flex flex-wrap items-center gap-6 sm:gap-10">
            <span className="font-sans font-extrabold text-sm text-slate-300">cPanel®</span>
            <span className="font-sans font-bold tracking-tighter text-sm text-slate-300">⚡ LITESPEED</span>
            <span className="font-serif font-black italic text-sm text-slate-300">CloudLinux OS</span>
            <span className="font-mono font-medium text-xs text-slate-300">Softaculous</span>
            <span className="font-sans font-semibold text-xs text-slate-300">🛡️ Imunify360</span>
            <span className="font-sans font-extrabold italic text-xs text-slate-300">JetBackup</span>
          </div>
        </div>

        {/* Footer Bottom / Copyright area */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6" id="footer-copyright-and-legal">
          <p className="text-xs text-slate-500">
            © {currentYear} <Link href="/" className="hover:underline hover:text-slate-300">HOSTBABYNA</Link> All rights reserved. Powered by premium LiteSpeed Web Servers.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500">
            <Link href="/about#legal" className="hover:text-white">Terms of Service</Link>
            <Link href="/about#legal" className="hover:text-white">Privacy Policy</Link>
            <Link href="/about#legal" className="hover:text-white">Refund Policy</Link>
            <Link href="/about#legal" className="hover:text-white">SLA Agreement</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
