'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Mail, Phone, MapPin, Send, HelpCircle, ShieldCheck } from 'lucide-react';

export default function Contact() {
  const { createSupportTicket, user } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [department, setDepartment] = useState('Technical Support');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !subject || !message) return;

    // Creates a persistent ticket in context!
    createSupportTicket({
      subject,
      department,
      priority
    }, message);

    setSubmitted(true);
    // Reset values
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="relative py-12 md:py-24" id="contact-page-container">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Title */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase font-mono">24/7 client help desk</span>
          <h1 className="font-sans text-3xl font-extrabold text-white sm:text-5xl">
            Connect With HOSTBABYNA Engineers
          </h1>
          <p className="text-sm sm:text-base text-slate-300">
            Have pre-sales queries, or require custom VPS configs? Submit your question and our system engineers will respond in minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12" id="contact-main-grid">
          
          {/* Left Block info */}
          <div className="lg:col-span-2 space-y-8 text-left">
            <div className="space-y-3">
              <h2 className="font-sans text-xl font-bold text-white">Direct Communication Desk</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                We manage redundant support queues to respond to any critical hardware and hosting issues immediately.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Corporate Headquarter</p>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">Suite 504, Cloud Platform District, Virginia Road, USA</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">SLA Hotline Support</p>
                  <p className="text-xs text-slate-400 mt-1">+1 (888) HOST-BABY-NA</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Enterprise Correspondence</p>
                  <p className="text-xs text-slate-400 mt-1">support@hostbabyna.com</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/5 bg-slate-900/40 p-5 space-y-2">
              <p className="text-xs font-bold text-white flex items-center space-x-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>Active Ticket sync Core</span>
              </p>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                By submitting this contact form, the setup automatically instantiates a tracking ticket that can be monitored under the Support Dashboard tab.
              </p>
            </div>
          </div>

          {/* Right Block contact form */}
          <div className="lg:col-span-3 rounded-3xl border border-white/10 bg-slate-900 p-6 sm:p-10 shadow-xl relative overflow-hidden" id="contact-form-panel">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-[340px] text-center space-y-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                  <ShieldCheck className="h-8 w-8" />
                </div>
                <h3 className="font-sans text-xl font-bold text-white">Message Logged Successfully!</h3>
                <p className="text-xs text-slate-400 max-w-sm">
                  We have mapped your message directly into a secure Support Ticket. Check status and reply details under our Client Support dashboard area.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="rounded-xl border border-white/10 bg-white/5 text-xs text-white px-5 py-2 hover:bg-white/10"
                >
                  Submit another query
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Your Name</label>
                    <input 
                      type="text" 
                      placeholder="Jane Doe"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-white/5 bg-slate-950 px-4 py-3 text-xs text-white focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="example@startups.com"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-white/5 bg-slate-950 px-4 py-3 text-xs text-white focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Choose Department</label>
                    <select 
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full rounded-xl border border-white/5 bg-slate-950 px-4 py-3 text-xs text-white focus:outline-none focus:border-indigo-500"
                    >
                      <option value="Pre-Sales Queries">Pre-Sales Queries</option>
                      <option value="Technical Support">Technical Support</option>
                      <option value="Billing Department">Billing Department</option>
                      <option value="Enterprise Migrations">Enterprise Migrations</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Priority Metric</label>
                    <select 
                      value={priority}
                      onChange={(e) => setPriority(e.target.value as any)}
                      className="w-full rounded-xl border border-white/5 bg-slate-950 px-4 py-3 text-xs text-white focus:outline-none focus:border-indigo-500"
                    >
                      <option value="Low">Low - General query</option>
                      <option value="Medium">Medium - Standard ticket</option>
                      <option value="High">High - Cloud node breakdown</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Subject</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Inquiry regarding Custom VPS node allocation"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-xl border border-white/5 bg-slate-950 px-4 py-3 text-xs text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Your Message Details</label>
                  <textarea 
                    rows={5}
                    placeholder="Describe your server issues, custom bandwidth request or migration details here..."
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-xl border border-white/5 bg-slate-950 px-4 py-3 text-xs text-white focus:border-indigo-500 focus:outline-none font-sans"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-indigo-500 py-3.5 text-center text-xs font-bold text-white shadow-md hover:brightness-110 active:scale-95 transition cursor-pointer"
                >
                  <span className="flex items-center justify-center space-x-1">
                    <Send className="h-4 w-4" />
                    <span>Send Cloud Ticket Securely</span>
                  </span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
