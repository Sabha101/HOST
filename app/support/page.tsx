'use client';

import React, { useState } from 'react';
import { useApp, Ticket, ServiceItem, Invoice } from '@/context/AppContext';
import { 
  User, Database, Server, Clock, MessageSquare, Plus, Send, 
  HelpCircle, BookOpen, AlertCircle, Coins, CreditCard, ShieldCheck, 
  Search, ChevronRight, LogOut, FileText, Download, Award
} from 'lucide-react';

export default function SupportCenter() {
  const { 
    user, loginUser, logoutUser, tickets, services, invoices, 
    createSupportTicket, replyToTicket, isClientLoaded 
  } = useApp();

  // Selected Section tab
  const [activeTab, setActiveTab] = useState<'services' | 'tickets' | 'new-ticket' | 'billing' | 'kb' | 'affiliate'>('services');

  // Input states
  const [authEmail, setAuthEmail] = useState('');
  const [authName, setAuthName] = useState('');
  const [isRegister, setIsRegister] = useState(false);

  // New ticket state
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketDept, setTicketDept] = useState('Technical Support');
  const [ticketPriority, setTicketPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [ticketMsg, setTicketMsg] = useState('');

  // Selected Ticket message log view inside tab
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  // Search inside Knowledge Base
  const [kbQuery, setKbQuery] = useState('');

  const kbArticles = [
    { title: 'Updating Custom nameservers for WHM Tiers', category: 'Domains & DNS', text: 'To white-label your brand, go to your primary domain register dashboard, locate DNS Records and point to: ns1.hostbabyna.com and ns2.hostbabyna.com. In WHM panel, update registrar references.' },
    { title: 'Configuring LiteSpeed LSCache on Wordpress panels', category: 'WordPress', text: 'Install the standard LSCache plugin from WP registry. Once active, go to Settings > Cache > Page Opt, turn on Object Cache, and set connection to local LiteSpeed Unix sockets.' },
    { title: 'Enabling Imunify360 Active Malware protection', category: 'Security', text: 'Malware mitigation is active by default. You can search compromised quarantine states by logging into cPanel and clicking on the Imunify360 shield icon.' },
    { title: 'Connecting FTP credentials inside SolusVM VPS', category: 'VPS Servers', text: 'SSH root logins are default credentials. To set isolated FTP users, connect via console and type: useradd -m ftpuser && passwd ftpuser, then restrict directory access paths.' }
  ];

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail) return;
    if (isRegister) {
      loginUser(authEmail, authName || authEmail.split('@')[0]);
    } else {
      loginUser(authEmail, authEmail.split('@')[0]);
    }
  };

  const handleOpenTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject || !ticketMsg) return;
    createSupportTicket({
      subject: ticketSubject,
      department: ticketDept,
      priority: ticketPriority
    }, ticketMsg);

    // Reset
    setTicketSubject('');
    setTicketMsg('');
    setActiveTab('tickets');
    alert('Ticket Opened successfully! Monitoring stream is now active.');
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicketId || !replyText.trim()) return;

    replyToTicket(selectedTicketId, replyText);
    setReplyText('');
  };

  const selectedTicket = tickets.find(t => t.id === selectedTicketId);

  if (!isClientLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[500px]">
        <span className="text-slate-400 font-mono text-xs animate-pulse">Initializing Client Workspace...</span>
      </div>
    );
  }

  return (
    <div className="relative py-12 md:py-16" id="support-center-portal">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* LOGGED OUT GATEWAY */}
        {!user ? (
          <div className="max-w-md mx-auto rounded-3xl border border-white/10 bg-slate-900 overflow-hidden shadow-2xl" id="support-auth-card">
            <div className="bg-gradient-to-tr from-purple-700 to-indigo-600 p-6 text-center space-y-1.5">
              <Server className="h-8 w-8 mx-auto text-white" />
              <h1 className="font-sans text-2xl font-bold text-white">Client Area Gateway</h1>
              <p className="text-xs text-purple-200">Authenticate secure tokens to review services, bills, and tickets.</p>
            </div>

            <form onSubmit={handleAuthSubmit} className="p-6 space-y-4 text-left">
              {isRegister && (
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Full Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Sarah Jenkins"
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    className="w-full rounded-xl border border-white/5 bg-slate-950 px-4 py-3 text-xs text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Email Address</label>
                <input 
                  type="email" 
                  required
                  placeholder="name@business.com"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full rounded-xl border border-white/5 bg-slate-950 px-4 py-3 text-xs text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Password</label>
                <input 
                  type="password" 
                  required
                  defaultValue="demo1234"
                  className="w-full rounded-xl border border-white/5 bg-slate-950 px-4 py-3 text-xs text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <button 
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-indigo-500 py-3 text-xs font-bold text-white hover:brightness-110 shadow-md active:scale-95 transition cursor-pointer"
              >
                {isRegister ? 'Register & Connect Node' : 'Authenticate Into Workspace'}
              </button>

              <div className="text-center mt-6">
                <button 
                  type="button" 
                  onClick={() => setIsRegister(!isRegister)}
                  className="text-xs text-indigo-400 hover:underline transition focus:outline-none"
                >
                  {isRegister ? 'Already registered? Login here' : 'New hosting Client? Click to Register'}
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* LOGGED IN WORKSPACE DASHBOARD */
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8" id="client-dashboard-grid">
            
            {/* Sidebar Navigation */}
            <div className="lg:col-span-1 rounded-2xl border border-white/5 bg-slate-900 p-4 space-y-6 text-left shrink-0">
              {/* Profile Block */}
              <div className="flex items-center space-x-3 pb-4 border-b border-white/5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white font-bold text-sm uppercase">
                  {user.name.substring(0, 2)}
                </div>
                <div className="overflow-hidden">
                  <p className="text-sm font-bold text-white truncate">{user.name}</p>
                  <p className="text-[10px] text-slate-400 truncate mt-0.5">{user.email}</p>
                </div>
              </div>

              {/* Navigation Menu */}
              <nav className="flex flex-col space-y-1">
                <button 
                  onClick={() => { setActiveTab('services'); setSelectedTicketId(null); }}
                  className={`flex items-center justify-between rounded-xl p-3 text-xs font-medium transition cursor-pointer ${
                    activeTab === 'services' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Database className="h-4.5 w-4.5 shrink-0" />
                    <span>My Services & Domains</span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                </button>

                <button 
                  onClick={() => { setActiveTab('tickets'); }}
                  className={`flex items-center justify-between rounded-xl p-3 text-xs font-medium transition cursor-pointer ${
                    activeTab === 'tickets' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <MessageSquare className="h-4.5 w-4.5 shrink-0" />
                    <span>Support Ticket logs</span>
                  </div>
                  <span className="rounded-full bg-slate-950/40 px-2 py-0.5 text-[9px] font-bold text-indigo-300 shrink-0">
                    {tickets.length}
                  </span>
                </button>

                <button 
                  onClick={() => { setActiveTab('new-ticket'); setSelectedTicketId(null); }}
                  className={`flex items-center justify-between rounded-xl p-3 text-xs font-medium transition cursor-pointer ${
                    activeTab === 'new-ticket' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Plus className="h-4.5 w-4.5 shrink-0" />
                    <span>Open New Ticket</span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                </button>

                <button 
                  onClick={() => { setActiveTab('billing'); setSelectedTicketId(null); }}
                  className={`flex items-center justify-between rounded-xl p-3 text-xs font-medium transition cursor-pointer ${
                    activeTab === 'billing' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <CreditCard className="h-4.5 w-4.5 shrink-0" />
                    <span>My Invoices</span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                </button>

                <button 
                  onClick={() => { setActiveTab('kb'); setSelectedTicketId(null); }}
                  className={`flex items-center justify-between rounded-xl p-3 text-xs font-medium transition cursor-pointer ${
                    activeTab === 'kb' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <BookOpen className="h-4.5 w-4.5 shrink-0" />
                    <span>Knowledge Base</span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                </button>

                <button 
                  onClick={() => { setActiveTab('affiliate'); setSelectedTicketId(null); }}
                  className={`flex items-center justify-between rounded-xl p-3 text-xs font-medium transition cursor-pointer ${
                    activeTab === 'affiliate' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Coins className="h-4.5 w-4.5 shrink-0" />
                    <span>Affiliate Program</span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                </button>
              </nav>

              <div className="h-[1px] bg-white/5 pt-4" />

              {/* Client Balance metrics */}
              <div className="rounded-xl bg-slate-950 p-3 text-xs space-y-1.5 border border-white/5">
                <p className="text-slate-500 font-mono text-[9px] uppercase tracking-wider">Estimated Account Balance</p>
                <div className="flex items-center justify-between">
                  <span className="font-sans text-lg font-black text-white">${user.balance.toFixed(2)}</span>
                  <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[8px] font-bold text-emerald-400 uppercase">Available</span>
                </div>
              </div>

              {/* Logout */}
              <button 
                onClick={logoutUser}
                className="w-full rounded-xl bg-rose-500/15 border border-rose-500/20 py-2.5 text-center text-xs font-bold text-rose-400 hover:bg-rose-500 hover:text-white transition cursor-pointer"
              >
                Logout Session
              </button>
            </div>

            {/* Main Interface panel */}
            <div className="lg:col-span-3 rounded-2xl border border-white/5 bg-slate-900 p-6 sm:p-8 text-left relative overflow-hidden" id="dashboard-content-panel">
              
              {/* TAB 1: SERVICES & DOMAINS */}
              {activeTab === 'services' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <h2 className="font-sans text-xl font-bold text-white">Your Provisioned Services</h2>
                    <span className="text-xs text-slate-400">Total Active: {services.length}</span>
                  </div>

                  <div className="space-y-4">
                    {services.map((srv) => (
                      <div key={srv.id} className="rounded-2xl border border-white/5 bg-slate-950 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="space-y-1.5">
                          <div className="flex items-center space-x-2">
                            <span className="rounded-md bg-indigo-500/10 px-2 py-0.5 text-[9px] font-bold text-indigo-400 uppercase tracking-wider">
                              {srv.type}
                            </span>
                            <span className="font-mono text-[10px] text-slate-500 uppercase">{srv.id}</span>
                          </div>
                          <p className="text-sm font-bold text-white">{srv.name}</p>
                          <p className="font-mono text-xs text-emerald-400">🌐 Primary Domain IP: {srv.domainName}</p>
                        </div>

                        <div className="flex sm:flex-col items-baseline sm:items-end justify-between sm:justify-center border-t border-white/5 sm:border-none pt-3 sm:pt-0 shrink-0">
                          <p className="text-[10px] text-slate-500">Billing: <strong className="text-slate-300">{srv.billingCycle}</strong></p>
                          <p className="font-sans text-sm font-black text-white sm:mt-1">{srv.price}</p>
                          <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[9px] font-bold text-emerald-400 uppercase tracking-widest sm:mt-2 shrink-0">
                            {srv.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 2: SUPPORT TICKETS & CHAT STREAM */}
              {activeTab === 'tickets' && (
                <div className="space-y-6">
                  {!selectedTicketId ? (
                    <>
                      <div className="flex items-center justify-between border-b border-white/5 pb-4">
                        <h2 className="font-sans text-xl font-bold text-white">Cloud Support Tickets</h2>
                        <button 
                          onClick={() => setActiveTab('new-ticket')}
                          className="rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-2 text-xs font-bold text-white transition flex items-center space-x-1"
                        >
                          <Plus className="h-4 w-4" />
                          <span>Open Ticket</span>
                        </button>
                      </div>

                      <div className="space-y-4">
                        {tickets.length === 0 ? (
                          <p className="text-slate-500 text-xs text-center py-10">Zero active support tickets logged.</p>
                        ) : (
                          tickets.map((t) => (
                            <div 
                              key={t.id}
                              onClick={() => setSelectedTicketId(t.id)}
                              className="rounded-2xl border border-white/5 bg-slate-950 p-4 hover:border-indigo-500/30 transition flex items-center justify-between gap-4 cursor-pointer"
                            >
                              <div className="space-y-1.5 text-left min-w-0">
                                <div className="flex items-center space-x-2">
                                  <span className="font-mono text-[10px] text-slate-500 uppercase">{t.id}</span>
                                  <span className={`rounded px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider ${
                                    t.status === 'Open' ? 'bg-orange-500/20 text-orange-400' :
                                    t.status === 'Resolved' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-indigo-500/20 text-indigo-400'
                                  }`}>
                                    {t.status}
                                  </span>
                                </div>
                                <p className="text-xs font-bold text-white truncate">{t.subject}</p>
                                <p className="text-[10px] text-slate-400">{t.department} • Priority: <strong className="text-slate-300">{t.priority}</strong></p>
                              </div>
                              <ChevronRight className="h-4 w-4 text-slate-500 shrink-0" />
                            </div>
                          ))
                        )}
                      </div>
                    </>
                  ) : (
                    /* TICKET STREAM / DETAILED DISCUSSION PANEL */
                    selectedTicket && (
                      <div className="space-y-6">
                        <div className="flex items-center justify-between border-b border-white/5 pb-4">
                          <button 
                            onClick={() => setSelectedTicketId(null)}
                            className="text-xs text-indigo-400 hover:underline transition font-bold"
                          >
                            ← Back to Log
                          </button>
                          <span className="font-mono text-xs text-slate-500 uppercase">{selectedTicket.id}</span>
                        </div>

                        <div>
                          <span className="text-[9px] font-bold tracking-widest text-indigo-400 font-mono uppercase">{selectedTicket.department}</span>
                          <h3 className="font-sans text-base font-bold text-white mt-1">{selectedTicket.subject}</h3>
                          <p className="text-[10px] text-slate-400 mt-0.5">Created on: {selectedTicket.createdAt} • Status: <strong className="text-indigo-400 font-mono">{selectedTicket.status}</strong></p>
                        </div>

                        {/* Message Threads */}
                        <div className="rounded-2xl border border-white/5 bg-slate-950 p-4 max-h-72 overflow-y-auto space-y-4">
                          {selectedTicket.messages.map((m, idx) => (
                            <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                              <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                                m.role === 'user' 
                                  ? 'bg-indigo-600 text-white rounded-br-none' 
                                  : 'bg-slate-900 text-slate-200 rounded-bl-none border border-white/5'
                              }`}>
                                <p className="whitespace-pre-line">{m.text}</p>
                                <span className="block text-[9px] text-slate-400 mt-2 text-right">{m.time}</span>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Reply Form */}
                        <form onSubmit={handleSendReply} className="flex gap-2">
                          <input 
                            type="text" 
                            placeholder="Type backup details or response here..."
                            required
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            className="flex-1 rounded-xl border border-white/5 bg-slate-950 px-4 py-3 text-xs text-white focus:border-indigo-500 focus:outline-none"
                          />
                          <button 
                            type="submit"
                            className="rounded-xl bg-indigo-600 px-5 py-3 text-xs font-bold text-white hover:bg-indigo-500 flex items-center space-x-1 shrink-0"
                          >
                            <Send className="h-3.5 w-3.5" />
                            <span>Reply</span>
                          </button>
                        </form>
                      </div>
                    )
                  )}
                </div>
              )}

              {/* TAB 3: OPEN NEW TICKET */}
              {activeTab === 'new-ticket' && (
                <div className="space-y-6">
                  <div className="border-b border-white/5 pb-4">
                    <h2 className="font-sans text-xl font-bold text-white">Create Cloud ticket</h2>
                    <p className="text-xs text-slate-400 mt-1">Our server specialists average under 15 minutes response times.</p>
                  </div>

                  <form onSubmit={handleOpenTicket} className="space-y-4 text-left">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Choose Support Department</label>
                        <select 
                          value={ticketDept}
                          onChange={(e) => setTicketDept(e.target.value)}
                          className="w-full rounded-xl border border-white/5 bg-slate-950 px-4 py-3 text-xs text-white uppercase focus:outline-none focus:border-indigo-500"
                        >
                          <option value="Technical Support">Technical Support (hosting)</option>
                          <option value="Billing & Licenses">Billing & Licenses</option>
                          <option value="Enterprise Migrations">Migrations Team</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Priority Classification</label>
                        <select 
                          value={ticketPriority}
                          onChange={(e) => setTicketPriority(e.target.value as any)}
                          className="w-full rounded-xl border border-white/5 bg-slate-950 px-4 py-3 text-xs text-white focus:outline-none focus:border-indigo-500"
                        >
                          <option value="Low">Low - General query</option>
                          <option value="Medium">Medium - Default priority</option>
                          <option value="High">High - Server daemon breakdown</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Subject Title</label>
                      <input 
                        type="text" 
                        placeholder="Inquiry regarding CloudLinux isolation or IP licensing"
                        required
                        value={ticketSubject}
                        onChange={(e) => setTicketSubject(e.target.value)}
                        className="w-full rounded-xl border border-white/5 bg-slate-950 px-4 py-3 text-xs text-white focus:border-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Description Message</label>
                      <textarea 
                        rows={5}
                        placeholder="Please elaborate on your migration paths or SolusVM VPS credentials issues..."
                        required
                        value={ticketMsg}
                        onChange={(e) => setTicketMsg(e.target.value)}
                        className="w-full rounded-xl border border-white/5 bg-slate-950 px-4 py-3 text-xs text-white focus:border-indigo-500 focus:outline-none font-sans"
                      />
                    </div>

                    <button 
                      type="submit"
                      className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-indigo-500 py-3 text-xs font-bold text-white shadow-lg cursor-pointer hover:brightness-110 active:scale-95 transition"
                    >
                      Authenticate and Register Ticket
                    </button>
                  </form>
                </div>
              )}

              {/* TAB 4: INVOICES & PAYMENTS */}
              {activeTab === 'billing' && (
                <div className="space-y-6">
                  <div className="border-b border-white/5 pb-4">
                    <h2 className="font-sans text-xl font-bold text-white">Your Outstanding Invoices</h2>
                    <p className="text-xs text-slate-400 mt-1">Review active, unpaid and settled receipts.</p>
                  </div>

                  <div className="space-y-4">
                    {invoices.map((inv) => (
                      <div key={inv.id} className="rounded-2xl border border-white/5 bg-slate-950 p-4 block sm:flex sm:items-center sm:justify-between gap-4">
                        <div className="space-y-1.5 text-left min-w-0">
                          <div className="flex items-center space-x-2">
                            <span className="font-mono text-[10px] text-slate-500 uppercase">{inv.id}</span>
                            <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[8px] font-bold text-emerald-400 uppercase">
                              {inv.status}
                            </span>
                          </div>
                          <p className="text-xs font-bold text-white truncate">{inv.service}</p>
                          <p className="text-[10px] text-slate-400">Date logged: {inv.dueDate}</p>
                        </div>
                        <div className="text-right border-t border-white/5 sm:border-none pt-2 sm:pt-0 shrink-0">
                          <p className="font-sans text-base font-black text-white">${inv.amount.toFixed(2)}</p>
                          <button className="text-[10px] text-indigo-400 hover:underline mt-1 transition">
                            Download Receipt PDF
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5: KNOWLEDGE BASE SEARCH */}
              {activeTab === 'kb' && (
                <div className="space-y-6">
                  <div className="border-b border-white/5 pb-4">
                    <h2 className="font-sans text-xl font-bold text-white">Knowledge Base Desk</h2>
                    <p className="text-xs text-slate-400 mt-1">Search host guides, configuration protocols and server tutorials.</p>
                  </div>

                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                    <input 
                      type="text" 
                      placeholder="Search tutorials (e.g. LiteSpeed cache settings)"
                      value={kbQuery}
                      onChange={(e) => setKbQuery(e.target.value)}
                      className="w-full rounded-xl border border-white/5 bg-slate-950 pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {kbArticles
                      .filter(art => art.title.toLowerCase().includes(kbQuery.toLowerCase()) || art.text.toLowerCase().includes(kbQuery.toLowerCase()))
                      .map((art, aIdx) => (
                        <div key={aIdx} className="rounded-2xl border border-white/5 bg-slate-950 p-4 space-y-2 text-left">
                          <span className="rounded bg-purple-500/10 px-2 py-0.5 text-[9px] font-bold text-purple-400 uppercase tracking-wider">{art.category}</span>
                          <h4 className="text-xs font-bold text-white mt-1">{art.title}</h4>
                          <p className="text-[11px] text-slate-400 leading-relaxed">{art.text}</p>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* TAB 6: AFFILIATE EARNINGS */}
              {activeTab === 'affiliate' && (
                <div className="space-y-6">
                  <div className="border-b border-white/5 pb-4">
                    <h2 className="font-sans text-xl font-bold text-white">Affiliate Payout Dashboard</h2>
                    <p className="text-xs text-slate-400 mt-1">Earn commissions by recommending HOSTBABYNA packages.</p>
                  </div>

                  {/* Earnings counts */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="rounded-xl bg-slate-950 p-4 text-center border border-white/5">
                      <p className="text-slate-500 text-[10px] uppercase font-mono">Commission Earnings</p>
                      <p className="font-sans text-2xl font-black text-white mt-1">${user.affiliateEarnings.toFixed(2)}</p>
                    </div>
                    <div className="rounded-xl bg-slate-950 p-4 text-center border border-white/5">
                      <p className="text-slate-500 text-[10px] uppercase font-mono">Link Clicks</p>
                      <p className="font-sans text-2xl font-black text-white mt-1">{user.affiliateClicks}</p>
                    </div>
                    <div className="rounded-xl bg-slate-950 p-4 text-center border border-white/5">
                      <p className="text-slate-500 text-[10px] uppercase font-mono">Completed Signups</p>
                      <p className="font-sans text-2xl font-black text-white mt-1">{user.affiliateSignups}</p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/5 bg-slate-950 p-4 Space-y-3">
                    <h3 className="text-xs font-bold text-white">Your Unique Referral Link</h3>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        readOnly
                        value={`https://hostbabyna.com/?aff=${user.affiliateCode}`}
                        className="flex-1 rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-xs text-indigo-300 font-mono focus:outline-none"
                      />
                      <button 
                        onClick={() => { navigator.clipboard.writeText(`https://hostbabyna.com/?aff=${user.affiliateCode}`); alert('Referral Link Copied!'); }}
                        className="rounded-xl bg-indigo-600 text-white px-4 py-2 text-xs font-bold cursor-pointer"
                      >
                        Copy Link
                      </button>
                    </div>
                  </div>
                </div>
              )}

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
