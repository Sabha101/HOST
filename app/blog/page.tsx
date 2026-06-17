'use client';

import React from 'react';
import { Calendar, User, Clock, ArrowRight, ShieldCheck, Heart } from 'lucide-react';

export default function Blog() {
  const posts = [
    {
      title: 'LiteSpeed Enterprise vs Apache: Crucial Benchmark Differences',
      desc: 'Discover why LiteSpeed Web Server Enterprise handles over 12x higher parallel connection loads while slicing PHP response page processing delays by up to 75%.',
      author: 'Markus Chen, Principal Systems Architect',
      date: 'June 12, 2026',
      readTime: '4 min read',
      tag: 'Benchmarking System'
    },
    {
      title: 'How Alpha Resellers Boost agency margins in 2026',
      desc: 'Ordinary reseller templates restrict your expansion potential purely to client accounts. With Alpha hierarchies, you can resell complete WHM Master tiers while isolating computing limits.',
      author: 'Sarah Jenkins, Cloud Architect Director',
      date: 'May 30, 2026',
      readTime: '6 min read',
      tag: 'Reseller Enterprise'
    },
    {
      title: 'Secure cloud hosting setups using Imunify360 Live Shields',
      desc: 'Understand how Imunify360 is continuously fighting live malware, SQL injection intrusions, and cross-site scripting directories leakage in the background.',
      author: 'Alex Mercer, Security Operations Desk',
      date: 'May 14, 2026',
      readTime: '5 min read',
      tag: 'Security Protocols'
    }
  ];

  return (
    <div className="relative py-12 md:py-24" id="blog-landing-container">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Title */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase font-mono">technical insights journal</span>
          <h1 className="font-sans text-3xl font-extrabold text-white sm:text-5xl">
            Intel & Technical Guides
          </h1>
          <p className="text-sm text-slate-300">
            Read technical server whitepapers, benchmark data, cPanel administration guides, and high-concurrency client scaling ideas.
          </p>
        </div>

        {/* Blog Post cards row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <div key={idx} className="rounded-3xl border border-white/5 bg-slate-900/40 p-6 sm:p-8 flex flex-col justify-between hover:border-indigo-500/20 transition duration-300">
              <div className="space-y-4 text-left">
                <span className="rounded-full bg-indigo-500/10 px-2.5 py-1 text-[10px] font-bold text-indigo-400 uppercase font-mono tracking-wider">
                  {post.tag}
                </span>

                <h3 className="font-sans text-lg font-bold text-white group-hover:text-indigo-400 leading-snug">
                  {post.title}
                </h3>
                
                <p className="text-xs text-slate-400 leading-relaxed text-justify">
                  {post.desc}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 text-left space-y-3">
                <div className="flex items-center space-x-2.5 text-[10px] text-slate-500 font-mono">
                  <User className="h-3.5 w-3.5" />
                  <span className="truncate">{post.author}</span>
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-500">
                  <span className="flex items-center space-x-1">
                    <Calendar className="h-3.5 w-3.5 mr-1" />
                    {post.date}
                  </span>
                  <span className="flex items-center space-x-1">
                    <Clock className="h-3.5 w-3.5 mr-1" />
                    {post.readTime}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
