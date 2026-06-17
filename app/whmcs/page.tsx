'use client';

import React, { useState, useEffect } from 'react';
import { 
  Settings, Key, Link2, RefreshCw, CheckCircle2, AlertTriangle, 
  UserCheck, ExternalLink, Calendar, Database, Shield, Zap,
  Search, Check, ShoppingCart, HelpCircle, MessageSquare, ClipboardCheck,
  CreditCard, DollarSign, Palette, Layout, Sparkles, Sliders, Phone, MessageCircle,
  Upload, Folder, Mail, Plus, Trash2, Globe, FileText, Server, QrCode, Lock, PhoneCall
} from 'lucide-react';

interface WHMCSConfig {
  url: string;
  apiIdentifier: string;
  apiSecret: string;
  connected: boolean;
}

interface WHMCSProduct {
  pid: number;
  type: string;
  name: string;
  price: string;
  billingCycle: string;
  status: string;
}

interface WHMCSTicket {
  id: number;
  tid: string;
  subject: string;
  department: string;
  status: string;
  lastReply: string;
  priority: string;
}

interface WHMCSPaymentLog {
  id: number;
  invoiceId: string;
  amount: string;
  planName: string;
  status: 'Paid' | 'Unpaid' | 'Refunded' | 'Cancelled';
  date: string;
}

const scaleConnectionLogs = [
  '[System] Standing by. Input WHMCS API credentials to establish real-time CRM connector synchronization.'
];

const defaultWhmcsProducts = [
  { pid: 1, type: 'hosting', name: 'Shared Cloud Starter', price: '$3.99', billingCycle: 'Monthly', status: 'Mapped to SKU-10' },
  { pid: 2, type: 'hosting', name: 'Business Pro Space', price: '$7.99', billingCycle: 'Monthly', status: 'Mapped to SKU-12' },
  { pid: 3, type: 'wordpress', name: 'WP Turbo Starter', price: '$4.99', billingCycle: 'Monthly', status: 'Mapped to SKU-WP1' },
  { pid: 4, type: 'wordpress', name: 'WP Business Pro', price: '$9.99', billingCycle: 'Monthly', status: 'Mapped to SKU-WP2' },
  { pid: 5, type: 'reseller', name: 'WHM Reseller Starter', price: '$14.99', billingCycle: 'Monthly', status: 'Mapped to SKU-R1' },
  { pid: 6, type: 'vps', name: 'Elite Reseller VPS', price: '$39.99', billingCycle: 'Monthly', status: 'Mapped to SKU-VPS2' }
];

const defaultTickets = [
  { id: 1011, tid: '#69104', subject: 'LiteSpeed Enterprise LSCache dynamic optimization help', department: 'Technical Support', status: 'Open', lastReply: '6 minutes ago', priority: 'High' },
  { id: 1012, tid: '#69082', subject: 'Nameservers mapping redirecting delay warning', department: 'Domain Administration', status: 'Answered', lastReply: '2 hours ago', priority: 'Medium' }
];

const defaultPaymentLogs: WHMCSPaymentLog[] = [
  { id: 1, invoiceId: '#INV-20810', amount: '$4.99', planName: 'WP Starter WordPress Hosting', status: 'Paid', date: 'Just now' },
  { id: 2, invoiceId: '#INV-20794', amount: '$14.99', planName: 'WHM Reseller Starter', status: 'Paid', date: '2 hours ago' },
  { id: 3, invoiceId: '#INV-20788', amount: '$39.99', planName: 'Elite Reseller VPS', status: 'Unpaid', date: '1 day ago' },
  { id: 4, invoiceId: '#INV-20712', amount: '$9.99', planName: 'WP Business Pro Shared Cloud', status: 'Refunded', date: '3 days ago' },
];

export default function WHMCSBridge() {
  const [activeTab, setActiveTab] = useState<'setup' | 'products' | 'sso' | 'tickets'>('setup');
  const [config, setConfig] = useState<WHMCSConfig>({
    url: 'https://billing.hostbabyna.com',
    apiIdentifier: 'HB_API_USER_2026',
    apiSecret: '',
    connected: false
  });
  const [connectionLogs, setConnectionLogs] = useState<string[]>(scaleConnectionLogs);
  const [isValidating, setIsValidating] = useState(false);
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  // SSO state
  const [ssoEmail, setSsoEmail] = useState('client@example.com');
  const [ssoRedirect, setSsoRedirect] = useState('clientarea');
  const [generatedSsoUrl, setGeneratedSsoUrl] = useState('');

  // Products state
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'completed'>('idle');
  const [whmcsProducts, setWhmcsProducts] = useState<WHMCSProduct[]>(defaultWhmcsProducts);
  const [searchTerm, setSearchTerm] = useState('');

  // Support ticket state
  const [tickets, setTickets] = useState<WHMCSTicket[]>(defaultTickets);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketDept, setTicketDept] = useState('Support Department');
  const [ticketMessage, setTicketMessage] = useState('');

  // Payment status state
  const [paymentLogs, setPaymentLogs] = useState<WHMCSPaymentLog[]>(defaultPaymentLogs);
  const [isSyncingPayments, setIsSyncingPayments] = useState(false);

  // Domain redirection tester state
  const [domainQuery, setDomainQuery] = useState('');
  const [domainTld, setDomainTld] = useState('com');

  // Lagom Template Customizer states
  const [lagomTheme, setLagomTheme] = useState<'midnight' | 'modern' | 'emerald' | 'royal'>('midnight');
  const [lagomLayout, setLagomLayout] = useState<'condensed' | 'sidebar' | 'bento'>('condensed');
  const [glassStyle, setGlassStyle] = useState<boolean>(true);
  const [roundedStyle, setRoundedStyle] = useState<'md' | 'xl' | '2xl' | '3xl'>('2xl');

  // Interactive Call-Back simulator states
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackDept, setCallbackDept] = useState('technical');
  const [isCallbackSubmitting, setIsCallbackSubmitting] = useState(false);
  const [callbackSuccess, setCallbackSuccess] = useState(false);

  // Active Client Hosting Accounts (with Direct cPanel access simulation)
  const [activeHostingAccounts, setActiveHostingAccounts] = useState([
    { id: 1, domain: 'soubhagyasite.com', plan: 'WordPress Turbo Starter', username: 'soubhagya', status: 'Active', ip: '114.23.49.120', diskUsage: '350 MB / 5000 MB' },
    { id: 2, domain: 'mycloudportfolio.net', plan: 'Shared Cloud Starter', username: 'portfoli', status: 'Active', ip: '114.23.49.121', diskUsage: '120 MB / 2000 MB' }
  ]);
  const [selectedHostingAccountId, setSelectedHostingAccountId] = useState<number | null>(1);
  const [manageCPanelOpen, setManageCPanelOpen] = useState(false);

  // Virtual cPanel active directory simulation (Files, Emails, DBs, WordPress)
  const [cpanelFiles, setCpanelFiles] = useState([
    { name: 'index.html', size: '12 KB', type: 'text/html', date: 'Just now' },
    { name: 'globals.css', size: '4.5 KB', type: 'text/css', date: 'Just now' },
    { name: 'logo.png', size: '45 KB', type: 'image/png', date: '2 hours ago' },
    { name: 'package.json', size: '1.2 KB', type: 'application/json', date: 'Yesterday' }
  ]);
  const [newFileName, setNewFileName] = useState('');
  
  const [cpanelEmails, setCpanelEmails] = useState([
    { address: 'admin@soubhagyasite.com', usage: '4 MB / 500 MB', status: 'Active' },
    { address: 'support@soubhagyasite.com', usage: '0 MB / 500 MB', status: 'Active' }
  ]);
  const [newEmailPrefix, setNewEmailPrefix] = useState('');
  const [newEmailQuota, setNewEmailQuota] = useState('500');

  const [cpanelDatabases, setCpanelDatabases] = useState([
    { name: 'soubhagya_whmcs_db', user: 'soubhagya_admin' }
  ]);
  const [newDbName, setNewDbName] = useState('');
  const [newDbUser, setNewDbUser] = useState('');

  const [wordpressInstalled, setWordPressInstalled] = useState(false);
  const [cpanelActiveSubTab, setCpanelActiveSubTab] = useState<'files' | 'emails' | 'databases' | 'wordpress'>('files');

  // Direct On-Page Domain search and registration
  const [domainSearchWord, setDomainSearchWord] = useState('');
  const [domainSearchResult, setDomainSearchResult] = useState<{ domainName: string; available: boolean; price: string } | null>(null);
  const [domainBuySuccess, setDomainBuySuccess] = useState(false);
  const [domainChecking, setDomainChecking] = useState(false);

  // Direct On-Page Checkout & Payment states
  const [paymentInvoice, setPaymentInvoice] = useState<WHMCSPaymentLog | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi'>('card');
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [isProcessingDirectPaid, setIsProcessingDirectPaid] = useState(false);
  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [upiId, setUpiId] = useState('');

  // Dynamically obtain Tailwind style preset configuration depending on selected Lagom parameters
  const getLagomThemeClasses = () => {
    const roundClass = 
      roundedStyle === 'md' ? 'rounded-lg' : 
      roundedStyle === 'xl' ? 'rounded-2xl' : 
      roundedStyle === '2xl' ? 'rounded-3xl' : 'rounded-[2rem]';

    const bgGlass = glassStyle ? 'backdrop-blur-md bg-slate-950/45' : 'bg-slate-950';

    switch (lagomTheme) {
      case 'modern':
        return {
          branding: 'Modern Lagom',
          primaryText: 'text-blue-400',
          accentText: 'text-indigo-400',
          border: 'border-blue-500/25',
          activeTab: 'border-blue-500 text-blue-400',
          indicator: 'bg-blue-500',
          button: 'bg-gradient-to-r from-blue-600 to-indigo-500 hover:from-blue-500 hover:to-indigo-400',
          buttonSecondary: 'bg-blue-950/40 text-blue-300 border border-blue-500/30 hover:bg-blue-900/30',
          glowNode: 'bg-blue-500/10',
          logColor: 'text-blue-300',
          pill: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
          paneBg: 'bg-blue-950/10',
          headingAccent: 'from-blue-400 to-indigo-300',
          roundClass,
          bgGlass
        };
      case 'emerald':
        return {
          branding: 'Lagom Mint Fresh',
          primaryText: 'text-emerald-400',
          accentText: 'text-teal-400',
          border: 'border-emerald-500/25',
          activeTab: 'border-emerald-500 text-emerald-400',
          indicator: 'bg-emerald-500',
          button: 'bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400',
          buttonSecondary: 'bg-emerald-950/40 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-900/30',
          glowNode: 'bg-emerald-500/10',
          logColor: 'text-emerald-300',
          pill: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
          paneBg: 'bg-emerald-950/10',
          headingAccent: 'from-emerald-400 to-teal-300',
          roundClass,
          bgGlass
        };
      case 'royal':
        return {
          branding: 'Lagom Royal Dream',
          primaryText: 'text-purple-400',
          accentText: 'text-pink-400',
          border: 'border-purple-500/25',
          activeTab: 'border-purple-500 text-purple-400',
          indicator: 'bg-purple-500',
          button: 'bg-gradient-to-r from-purple-600 to-fuchsia-500 hover:from-purple-500 hover:to-fuchsia-400',
          buttonSecondary: 'bg-purple-950/40 text-purple-300 border border-purple-500/30 hover:bg-purple-900/30',
          glowNode: 'bg-purple-500/10',
          logColor: 'text-purple-300',
          pill: 'bg-purple-500/10 text-purple-400 border border-purple-500/20',
          paneBg: 'bg-purple-950/10',
          headingAccent: 'from-purple-400 to-fuchsia-300',
          roundClass,
          bgGlass
        };
      case 'midnight':
      default:
        return {
          branding: 'Lagom Midnight Obsidian',
          primaryText: 'text-indigo-400',
          accentText: 'text-slate-400',
          border: 'border-white/5',
          activeTab: 'border-indigo-500 text-indigo-300',
          indicator: 'bg-indigo-500',
          button: 'bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400',
          buttonSecondary: 'bg-indigo-950/40 text-slate-300 border border-white/10 hover:bg-indigo-900/20',
          glowNode: 'bg-indigo-500/5',
          logColor: 'text-indigo-300',
          pill: 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20',
          paneBg: 'bg-slate-900/10',
          headingAccent: 'from-indigo-400 to-slate-400',
          roundClass,
          bgGlass
        };
    }
  };

  const style = getLagomThemeClasses();

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!callbackPhone) return;

    setIsCallbackSubmitting(true);
    // Simulate API callback request queueing on WHMCS
    setConnectionLogs(prev => [
      ...prev,
      `[Callback Router] Dispatched dialout queue sequence! Queue Type: ${callbackDept.toUpperCase()} | Phone ID: ${callbackPhone}`,
    ]);

    setTimeout(() => {
      setConnectionLogs(prev => [
        ...prev,
        `[Callback System] Live Callback requested for +91 ${callbackPhone} is marked ACTIVE. Agent dial-out queued.`,
      ]);
      setCallbackSuccess(true);
      setIsCallbackSubmitting(false);

      // Reset success banner after 4s
      setTimeout(() => setCallbackSuccess(false), 4000);
    }, 1000);
  };

  const getTabButtonClass = (tabName: 'setup' | 'products' | 'sso' | 'tickets') => {
    const isActive = activeTab === tabName;
    const baseStyle = "flex items-center space-x-2.5 px-4.5 py-3.5 text-xs font-bold transition duration-200 cursor-pointer w-full text-left";
    
    if (lagomLayout === 'sidebar') {
      const activeTextClass = 
        lagomTheme === 'modern' ? 'text-blue-400 bg-blue-500/10 border-blue-500' :
        lagomTheme === 'emerald' ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500' :
        lagomTheme === 'royal' ? 'text-purple-400 bg-purple-500/10 border-purple-500' :
        'text-indigo-300 bg-indigo-500/10 border-indigo-400';
      return `${baseStyle} rounded-xl border-l-[3px] ${
        isActive 
          ? `${activeTextClass} pl-3.5` 
          : 'text-slate-400 hover:text-white hover:bg-white/5 border-transparent'
      }`;
    } else {
      return `flex items-center space-x-2 px-4 py-2.5 text-xs font-bold transition duration-200 border-b-2 cursor-pointer ${
        isActive 
          ? `${style.activeTab}` 
          : 'border-transparent text-slate-400 hover:text-white'
      }`;
    }
  };

  const handleTestConnection = async () => {
    if (!config.url) {
      alert('Please provide a WHMCS Installation URL!');
      return;
    }
    setIsValidating(true);
    setConnectionLogs(prev => [...prev, `[WHMCS Client] Handshaking with endpoint: ${config.url}/api.php...`]);

    // Simulate standard WHMCS API delay & protocol mapping
    setTimeout(() => {
      if (config.apiIdentifier && config.apiSecret) {
        setConfig(prev => ({ ...prev, connected: true }));
        setConnectionLogs(prev => [
          ...prev,
          `[Success] Connection handshake approved with WHMCS v8.11-release.`,
          `[API Info] Authorized User: ${config.apiIdentifier}`,
          `[Protocol Check] WHMCS IP Access allowed. SSL Certificate verified successfully.`,
          `[Data sync] Successfully fetched 6 primary hosting products, 2 ticket lines, and currency rates.`
        ]);
        alert('WHMCS API Handshake Succeeded! Connection is now active.');
      } else {
        setConnectionLogs(prev => [
          ...prev,
          `[Error] Handshake failed. Invalid API credentials or IP restriction from endpoint: ${config.url}`,
          `[Help] Generate a valid API Access token in WHMCS -> System Settings -> API Credentials.`
        ]);
        alert('API Connection Failed. Please enter valid Username and Secret identifiers.');
      }
      setIsValidating(false);
    }, 1200);
  };

  const handleReset = () => {
    setConfig({
      url: 'https://billing.hostbabyna.com',
      apiIdentifier: 'HB_API_USER_2026',
      apiSecret: '',
      connected: false
    });
    setConnectionLogs([
      '[System] Connection state reset. Stored configurations purged.'
    ]);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedLink(text);
    setTimeout(() => setCopiedLink(null), 2000);
  };

  const syncProductsWithWHMCS = () => {
    setSyncStatus('syncing');
    setConnectionLogs(prev => [...prev, `[Sync] Initiating product schema mapping sequence...`]);
    setTimeout(() => {
      setSyncStatus('completed');
      setConnectionLogs(prev => [
        ...prev,
        `[Sync] Updated product categories matching pricing database indices.`,
        `[Sync] Web hosting plans synchronized successfully with WHMCS Server ID mapping.`
      ]);
    }, 1500);
  };

  const handleGenerateSSO = () => {
    if (!ssoEmail) {
      alert('Please register client e-mail!');
      return;
    }
    // Simulate secure SSO link hashing with secret key
    const mockHash = Math.random().toString(16).substring(2, 10) + Math.random().toString(16).substring(2, 10);
    const url = `${config.url}/index.php?rp=/login/sso&email=${encodeURIComponent(ssoEmail)}&goto=${ssoRedirect}&token=${mockHash}`;
    setGeneratedSsoUrl(url);
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject || !ticketMessage) {
      alert('Please fill out subject and description message block!');
      return;
    }
    const newId = Math.floor(Math.random() * 1000) + 1013;
    const newTid = '#' + (Math.floor(Math.random() * 90000) + 10000).toString();
    const newTicket: WHMCSTicket = {
      id: newId,
      tid: newTid,
      subject: ticketSubject,
      department: ticketDept,
      status: 'Open',
      lastReply: 'Just now',
      priority: 'High'
    };
    setTickets([newTicket, ...tickets]);
    setTicketSubject('');
    setTicketMessage('');
    alert(`Successfully generated support ticket ${newTid} directly in the WHMCS system repository!`);
  };

  const handleSyncPayments = () => {
    setIsSyncingPayments(true);
    setConnectionLogs(prev => [...prev, `[WHMCS API] Fetching latest client invoices and payment status records...`]);
    setTimeout(() => {
      setIsSyncingPayments(false);
      setPaymentLogs(prev => {
        const hasNew = prev.some(log => log.invoiceId === '#INV-20833');
        if (hasNew) {
          return prev.map(log => log.invoiceId === '#INV-20788' ? { ...log, status: 'Paid', date: 'Just now' } : log);
        } else {
          const newPayment: WHMCSPaymentLog = {
            id: Date.now(),
            invoiceId: '#INV-20833',
            amount: '$7.99',
            planName: 'Business Pro Space Shared Cloud',
            status: 'Paid',
            date: 'Just now'
          };
          return [newPayment, ...prev];
        }
      });
      setConnectionLogs(prev => [...prev, `[Success] Synced recent payment logs. Invoice database index matched successfully.`]);
      alert('WHMCS Payment sync completed! Recent invoices successfully updated.');
    }, 1200);
  };

  // Generate customized WHMCS redirect URL for cart domain search mapping
  const getWHMCSCartUrl = () => {
    const q = domainQuery || 'mybusinessdomain';
    return `${config.url}/cart.php?a=add&domain=register&query=${q}.${domainTld}`;
  };

  // --- DIRECT ON-PAGE ACTION HANDLERS ---

  // 1. Search Domain Availability
  const handleDomainSearchDirect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domainSearchWord) return;

    setDomainChecking(true);
    setConnectionLogs(prev => [...prev, `[WHMCS Domain API] Checking availability for ${domainSearchWord}.com ...`]);

    setTimeout(() => {
      const available = !domainSearchWord.toLowerCase().includes('google') && 
                        !domainSearchWord.toLowerCase().includes('facebook') && 
                        !domainSearchWord.toLowerCase().includes('hostbabyna');
      const price = domainSearchWord.length % 2 === 0 ? '$9.99' : '$11.99';
      
      setDomainSearchResult({
        domainName: `${domainSearchWord.toLowerCase()}.com`,
        available,
        price
      });
      setDomainChecking(false);
      setConnectionLogs(prev => [
        ...prev,
        `[Domain API] Registry check returned: ${domainSearchWord.toLowerCase()}.com is ${available ? 'AVAILABLE' : 'TAKEN'} (Cost: ${price}/yr)`
      ]);
    }, 800);
  };

  // 2. Buy Domain Directly On Page
  const handleBuyDomainDirect = (domainName: string, price: string) => {
    setDomainChecking(true);
    setConnectionLogs(prev => [...prev, `[WHMCS API] Registering domain instance: ${domainName}...`]);

    setTimeout(() => {
      const invoiceId = '#INV-' + (Math.floor(Math.random() * 9000) + 20833);
      const newInvoice: WHMCSPaymentLog = {
        id: Date.now(),
        invoiceId,
        amount: price,
        planName: `Domain Registration - ${domainName} (1 Year)`,
        status: 'Unpaid',
        date: 'Just now'
      };

      setPaymentLogs(prev => [newInvoice, ...prev]);
      setPaymentInvoice(newInvoice); // Auto select for instant checkout
      setDomainBuySuccess(true);
      setDomainChecking(false);
      
      setConnectionLogs(prev => [
        ...prev,
        `[WHMCS Invoice] Auto-generated Invoice ${invoiceId} for domain ${domainName}. Total amount: ${price}.`,
        `[Billing] Promoted client to direct billing gateway checkout.`
      ]);

      setTimeout(() => setDomainBuySuccess(false), 5000);
    }, 1200);
  };

  // 3. Confirm Direct Invoice Payment On Page
  const handlePayInvoiceDirectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentInvoice) return;

    setIsProcessingDirectPaid(true);
    setConnectionLogs(prev => [
      ...prev,
      `[Billing Router] Processing on-page direct billing gateway sync via WHMCS capture API...`,
      `[Gateway Handshake] Routing ${paymentMethod.toUpperCase()} transaction capture to WHMCS merchant controller...`
    ]);

    setTimeout(() => {
      setPaymentLogs(prev => 
        prev.map(inv => inv.invoiceId === paymentInvoice.invoiceId ? { ...inv, status: 'Paid', date: 'Just now' } : inv)
      );

      const isHosting = paymentInvoice.planName.toLowerCase().includes('wordpress') || 
                        paymentInvoice.planName.toLowerCase().includes('hosting') || 
                        paymentInvoice.planName.toLowerCase().includes('starter') ||
                        paymentInvoice.planName.toLowerCase().includes('reseller') ||
                        paymentInvoice.planName.toLowerCase().includes('vps') ||
                        paymentInvoice.planName.toLowerCase().includes('space');

      const isDomain = paymentInvoice.planName.toLowerCase().includes('domain');

      if (isHosting) {
        const randomDomain = 'userwebsite' + Math.floor(Math.random() * 100) + '.com';
        const newAcct = {
          id: Date.now(),
          domain: randomDomain,
          plan: paymentInvoice.planName,
          username: 'user' + Math.floor(Math.random() * 900),
          status: 'Active',
          ip: '114.23.49.' + (Math.floor(Math.random() * 100) + 122),
          diskUsage: '350 MB / 5000 MB'
        };
        setActiveHostingAccounts(prev => [newAcct, ...prev]);
        setSelectedHostingAccountId(newAcct.id);
        
        setConnectionLogs(prev => [
          ...prev,
          `[WHMCS Provisioner] Payment verified! Auto-provisioning hosting server account...`,
          `[cPanel Module] Hosting active for domain ${randomDomain} (User: ${newAcct.username} | IP: ${newAcct.ip}).`
        ]);
      } else if (isDomain) {
        const domMatch = paymentInvoice.planName.match(/Registration - ([a-z0-9.]+)/i);
        const domainStr = domMatch ? domMatch[1] : 'mysite.com';
        
        const newAcct = {
          id: Date.now(),
          domain: domainStr,
          plan: 'WordPress Premium Plan (Bundled)',
          username: domainStr.split('.')[0].substring(0, 8),
          status: 'Active',
          ip: '114.23.49.' + (Math.floor(Math.random() * 100) + 130),
          diskUsage: '350 MB / 5000 MB'
        };
        setActiveHostingAccounts(prev => [newAcct, ...prev]);
        setSelectedHostingAccountId(newAcct.id);

        setConnectionLogs(prev => [
          ...prev,
          `[WHMCS Registrar] Domain registration confirmed & routed into active status: ${domainStr}!`,
          `[Provisioner] Auto-generated cPanel hosting bindings on premium Lagom package bundle for: ${domainStr}.`
        ]);
      } else {
        setConnectionLogs(prev => [
          ...prev,
          `[WHMCS Invoice] Invoice ${paymentInvoice.invoiceId} marked PAID successfully.`
        ]);
      }

      setPaymentSuccess(true);
      setIsProcessingDirectPaid(false);
      
      setCardHolder('');
      setCardNumber('');
      setCardExpiry('');
      setCardCvv('');
      setUpiId('');

      setTimeout(() => {
        setPaymentSuccess(false);
        setPaymentInvoice(null);
      }, 5000);
      
      alert(`Payment Succeeded! WHMCS invoice ${paymentInvoice.invoiceId} is marked PAID, and hosting server accounts have been provisioned successfully!`);
    }, 1500);
  };

  // 4. cPanel - Simulate upload file (drag & drop or click select)
  const handleVirtualCpanelFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];

    setConnectionLogs(prev => [...prev, `[cPanel Uploader] Direct upload initiated for file: ${file.name} (${(file.size / 1024).toFixed(1)} KB)...`]);

    setTimeout(() => {
      const newFile = {
        name: file.name,
        size: (file.size / 1024).toFixed(1) + ' KB',
        type: file.type || 'text/plain',
        date: 'Just now'
      };

      setCpanelFiles(prev => [newFile, ...prev]);
      setConnectionLogs(prev => [...prev, `[cPanel File Manager] Completed uploading raw file chunk to client public_html directory: ${file.name}.`]);
      alert(`File "${file.name}" uploaded successfully into virtual cPanel public_html!`);
    }, 1000);
  };

  // 5. cPanel - Create email account
  const handleCPanelCreateEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmailPrefix) return;

    const domainName = activeHostingAccounts.find(a => a.id === selectedHostingAccountId)?.domain || 'soubhagyasite.com';
    const newAddress = `${newEmailPrefix}@${domainName}`;

    if (cpanelEmails.some(email => email.address === newAddress)) {
      alert('Email address already exists!');
      return;
    }

    const newEmail = {
      address: newAddress,
      usage: `0 MB / ${newEmailQuota} MB`,
      status: 'Active'
    };

    setCpanelEmails(prev => [...prev, newEmail]);
    setNewEmailPrefix('');
    setConnectionLogs(prev => [...prev, `[cPanel Email Engine] Created virtual mail spool routing for ${newAddress} (limit: ${newEmailQuota}MB).`]);
    alert(`Email address ${newAddress} created successfully!`);
  };

  // 6. cPanel - Create custom Database
  const handleCPanelCreateDbSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDbName || !newDbUser) return;

    const fullDbName = `soubhagya_${newDbName.replace(/\s+/g, '_')}`;
    const fullDbUser = `soubhagya_${newDbUser.replace(/\s+/g, '_')}`;

    const newDb = {
      name: fullDbName,
      user: fullDbUser
    };

    setCpanelDatabases(prev => [...prev, newDb]);
    setNewDbName('');
    setNewDbUser('');
    setConnectionLogs(prev => [
      ...prev,
      `[cPanel MySQL] Created database "${fullDbName}" on localhost loopback...`,
      `[cPanel MySQL] Created user "${fullDbUser}" and bound full administrative privileges.`
    ]);
    alert(`MySQL database ${fullDbName} and user ${fullDbUser} successfully set up!`);
  };

  // 7. cPanel - 1-click WordPress Installer
  const handleCPanelInstallWordpressDirect = () => {
    const domainName = activeHostingAccounts.find(a => a.id === selectedHostingAccountId)?.domain || 'soubhagyasite.com';
    setConnectionLogs(prev => [
      ...prev,
      `[cPanel Softaculous] Fetching WordPress master branch package archive...`,
      `[cPanel Softaculous] Extracting core zip files into public_html for ${domainName}...`,
      `[cPanel Softaculous] Configuring wp-config.php bindings into active primary MySQL databases...`
    ]);

    setTimeout(() => {
      const wpFiles = [
        { name: 'wp-config.php', size: '3.4 KB', type: 'application/php', date: 'Just now' },
        { name: 'wp-login.php', size: '32 KB', type: 'application/php', date: 'Just now' },
        { name: 'wp-content/', size: 'DIR', type: 'directory', date: 'Just now' }
      ];

      setCpanelFiles(prev => [...wpFiles, ...prev]);
      setWordPressInstalled(true);
      setConnectionLogs(prev => [
        ...prev,
        `[Success] Softaculous WordPress auto-installation complete on http://${domainName}/`
      ]);
      alert(`WordPress successfully installed with one click onto ${domainName}!`);
    }, 1500);
  };

  // 8. cPanel - Delete File
  const handleCPanelDeleteFile = (fileName: string) => {
    setCpanelFiles(prev => prev.filter(f => f.name !== fileName));
    setConnectionLogs(prev => [...prev, `[cPanel File Manager] Deleting file from public_html directory: ${fileName}`]);
  };

  return (
    <div className="relative py-12 md:py-20" id="whmcs-integration-canvas">
      {/* Decorative ambient blurred nodes */}
      <div className="absolute top-10 left-10 -z-10 h-72 w-72 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 right-20 -z-10 h-80 w-80 rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header & Title Section */}
        <div className="space-y-4 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 rounded-full bg-indigo-500/10 px-3.5 py-1.5 border border-indigo-500/20">
            <Link2 className="h-4 w-4 text-indigo-400 animate-spin" />
            <span className="text-xs font-bold tracking-widest text-indigo-300 uppercase font-mono">Unified Billing System Engine</span>
          </div>
          <h1 className="font-sans text-3xl font-extrabold text-white sm:text-5xl leading-tight">
            WHMCS CRM & Billing Bridge
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Unite your HOSTBABYNA portal frontend seamlessly with WHMCS billing panels. Automate accounts setup, client SSO generation, ticket synchronization, and instant order checkouts.
          </p>
        </div>

        {/* Tab Selector Segment & Layout Frame */}
        <div className={`${
          lagomLayout === 'sidebar' 
            ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-start' 
            : 'max-w-4xl mx-auto space-y-8'
        }`}>
          
          {/* Tabs bar: Conditionally styled according to lagomLayout settings */}
          <div className={`${
            lagomLayout === 'sidebar'
              ? 'lg:col-span-3 flex flex-col space-y-1 p-4 bg-slate-950/45 border border-white/5 rounded-2xl sleek-glass'
              : 'flex flex-wrap gap-2 border-b border-white/5 pb-1 max-w-4xl mx-auto w-full justify-center md:justify-start'
          }`} id="whmcs-tabs-bar">
            {lagomLayout === 'sidebar' && (
              <div className="px-3 pb-3 mb-2 border-b border-white/5">
                <span className={`text-[10px] font-bold uppercase tracking-wider font-mono ${style.primaryText}`}>
                  Bridge Modules
                </span>
              </div>
            )}
            <button
              onClick={() => setActiveTab('setup')}
              className={getTabButtonClass('setup')}
            >
              <Settings className="h-4 w-4" />
              <span>Connection & API</span>
            </button>

            <button
              onClick={() => setActiveTab('products')}
              className={getTabButtonClass('products')}
            >
              <Database className="h-4 w-4" />
              <span>Product SKU Sync</span>
            </button>

            <button
              onClick={() => setActiveTab('sso')}
              className={getTabButtonClass('sso')}
            >
              <UserCheck className="h-4 w-4" />
              <span>Client SSO Bridge</span>
            </button>

            <button
              onClick={() => setActiveTab('tickets')}
              className={getTabButtonClass('tickets')}
            >
              <MessageSquare className="h-4 w-4" />
              <span>Client Tickets Logs</span>
            </button>
          </div>

          {/* Active Tab Viewport Area wrapper */}
          <div className={`${
            lagomLayout === 'sidebar'
              ? 'lg:col-span-9 space-y-6 w-full'
              : 'w-full'
          }`}>
          
          {/* TAB 1: API Setup */}
          {activeTab === 'setup' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8" id="api-setup-tab-pane">
              {/* Form card settings */}
              <div className="md:col-span-7 rounded-2xl border border-white/5 bg-slate-900/40 p-6 sleek-glass space-y-6">
                <div>
                  <h3 className="font-sans text-lg font-bold text-white flex items-center space-x-2">
                    <Key className="h-4.5 w-4.5 text-indigo-400" />
                    <span>API Endpoint Configurations</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Configure backend authorization parameters to allow secure cross-domain server API data queries.</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 font-mono uppercase">WHMCS System Base URL</label>
                    <input 
                      type="url" 
                      placeholder="https://billing.yourbrand.com"
                      value={config.url}
                      onChange={(e) => setConfig({ ...config, url: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-600 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 font-mono uppercase">API Identifier Key</label>
                      <input 
                        type="text" 
                        placeholder="HB_API_USER"
                        value={config.apiIdentifier}
                        onChange={(e) => setConfig({ ...config, apiIdentifier: e.target.value })}
                        className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-600 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 font-mono uppercase">API Secret Token</label>
                      <input 
                        type="password" 
                        placeholder="••••••••••••••••••••••••"
                        value={config.apiSecret}
                        onChange={(e) => setConfig({ ...config, apiSecret: e.target.value })}
                        className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-600 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    onClick={handleTestConnection}
                    disabled={isValidating}
                    className="sleek-btn-primary rounded-xl px-5 py-3 text-xs font-bold text-white flex items-center space-x-2 cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={`h-4 w-4 ${isValidating ? 'animate-spin' : ''}`} />
                    <span>{isValidating ? 'Handshaking...' : 'Test WHMCS API Connection'}</span>
                  </button>

                  <button
                    onClick={handleReset}
                    className="sleek-btn-secondary rounded-xl px-4 py-3 text-xs font-bold text-slate-300 cursor-pointer"
                  >
                    Reset Credentials
                  </button>
                </div>
              </div>

              {/* Status and Terminal Logs */}
              <div className="md:col-span-5 flex flex-col justify-between rounded-2xl border border-white/5 bg-slate-950/40 p-6 space-y-6">
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">Live Bridge Status</h4>
                  
                  <div className="flex items-center gap-3 bg-slate-900/60 p-4 rounded-xl border border-white/5">
                    {config.connected ? (
                      <>
                        <CheckCircle2 className="h-9 w-9 text-emerald-400 shrink-0" />
                        <div>
                          <p className="text-sm font-bold text-white">CRM CONNECTED</p>
                          <p className="text-xs text-slate-400">WHMCS server status sync active</p>
                        </div>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="h-9 w-9 text-amber-500 shrink-0" />
                        <div>
                          <p className="text-sm font-bold text-white">NOT SYNCED</p>
                          <p className="text-xs text-slate-400">Offline simulation active</p>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <h5 className="text-[10px] font-bold text-slate-500 font-mono uppercase">API Logger Console</h5>
                  <div className="bg-slate-950 p-4 rounded-xl border border-white/5 font-mono text-[11px] text-indigo-300 space-y-2 leading-relaxed min-h-[160px] max-h-[180px] overflow-y-auto">
                    {connectionLogs.map((log, lIdx) => (
                      <p key={lIdx} className={log.includes('[Success]') ? 'text-emerald-400' : log.includes('[Error]') ? 'text-rose-400' : ''}>
                        {log}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Premium Lagom Template Layout & Preset Customizable Settings */}
              <div className={`md:col-span-12 p-6 space-y-6 ${style.roundClass} border ${style.border} ${style.bgGlass} mt-6`}>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
                  <div>
                    <h3 className="font-sans text-base font-extrabold text-white flex items-center space-x-2">
                      <Palette className={`h-5 w-5 ${style.primaryText}`} />
                      <span>WHMCS Lagom Template Configurator</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Customize the front-facing layout, branding styles, and layout elements of the WHMCS clientarea bridge.
                    </p>
                  </div>
                  
                  <div className={`inline-flex items-center space-x-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider font-mono ${style.pill}`}>
                    <Sparkles className="h-3 w-3 animate-spin text-amber-400" />
                    <span>Lagom Core v2.4 Active</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {/* Option 1: Theme Presets */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Theme Presets</label>
                    <div className="grid grid-cols-2 gap-2 font-sans">
                      {[
                        { id: 'midnight', name: 'Obsidian' },
                        { id: 'modern', name: 'Lagom Blue' },
                        { id: 'emerald', name: 'Mint Green' },
                        { id: 'royal', name: 'Royal Fuschia' }
                      ].map((theme) => (
                        <button
                          key={theme.id}
                          onClick={() => setLagomTheme(theme.id as any)}
                          className={`rounded-xl px-2 py-2 text-[11px] font-semibold text-center border transition-all cursor-pointer ${
                            lagomTheme === theme.id
                              ? `${style.border} bg-white/10 text-white shadow-lg`
                              : 'border-white/5 text-slate-400 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {theme.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Option 2: Active Layout style */}
                  <div className="space-y-2 font-sans">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider font-mono">Template Layout</label>
                    <div className="space-y-2">
                      <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1 rounded-xl border border-white/5">
                        {[
                          { id: 'condensed', name: 'Top' },
                          { id: 'sidebar', name: 'Sidebar' },
                          { id: 'bento', name: 'Bento' }
                        ].map((layout) => (
                          <button
                            key={layout.id}
                            onClick={() => setLagomLayout(layout.id as any)}
                            className={`rounded-lg py-1.5 text-[10px] font-bold text-center transition-all cursor-pointer ${
                              lagomLayout === layout.id
                                ? `bg-indigo-600 text-white`
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            {layout.name}
                          </button>
                        ))}
                      </div>
                      <p className="text-[10px] text-slate-500 leading-tight">
                        {lagomLayout === 'sidebar' && 'Traditional WHMCS sidebar. Nav moves to the left.'}
                        {lagomLayout === 'condensed' && 'Compact header configuration. High efficiency.'}
                        {lagomLayout === 'bento' && 'Grid bento visual mode. Amplifies card separation.'}
                      </p>
                    </div>
                  </div>

                  {/* Option 3: Glassmorphism Backing */}
                  <div className="space-y-2 font-sans">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider font-mono">Visual Effects</label>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 border border-white/5">
                        <span className="text-xs text-slate-300 font-medium">Glass Backdrop</span>
                        <button
                          type="button"
                          onClick={() => setGlassStyle(!glassStyle)}
                          className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                            glassStyle ? 'bg-indigo-600' : 'bg-slate-800'
                          }`}
                        >
                          <span
                            className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                              glassStyle ? 'translate-x-4' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </div>
                      <p className="text-[10px] text-slate-500 leading-none">
                        Toggles translucent blur layers.
                      </p>
                    </div>
                  </div>

                  {/* Option 4: Round Corners Style */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider font-mono">Border Radius</label>
                    <div className="grid grid-cols-2 gap-1.5 font-sans">
                      {[
                        { id: 'md', name: 'Regular (8px)' },
                        { id: 'xl', name: 'Sleek (16px)' },
                        { id: '2xl', name: 'Elegant (24px)' },
                        { id: '3xl', name: 'Ultra (32px)' }
                      ].map((rad) => (
                        <button
                          key={rad.id}
                          onClick={() => setRoundedStyle(rad.id as any)}
                          className={`rounded-xl px-2.5 py-1.5 text-[10px] font-semibold text-center border transition-all cursor-pointer ${
                            roundedStyle === rad.id
                              ? `${style.border} bg-white/10 text-white font-bold`
                              : 'border-white/5 text-slate-400 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {rad.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Theme Variable Indicator Node */}
                <div className="rounded-xl bg-slate-950/80 p-4 border border-white/5 text-xs text-slate-400 flex flex-wrap items-center justify-between gap-4 font-mono">
                  <div className="flex items-center space-x-2">
                    <Sliders className={`h-4.5 w-4.5 ${style.primaryText}`} />
                    <span>
                      Active Lagom Preset: <strong className="text-white">{style.branding}</strong> | Borders: <strong className="text-white uppercase">{roundedStyle}</strong>
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-3.5">
                    <span className="text-[10px] font-bold uppercase text-slate-500">Live Preset Sandbox:</span>
                    <span className={`inline-flex items-center px-2 py-0.5 text-[10px] font-bold uppercase rounded ${style.pill}`}>
                      Preview Badge
                    </span>
                    <button type="button" className={`px-3 py-1 rounded text-[10px] font-bold text-white uppercase transition-all ${style.button}`}>
                      Sample Button
                    </button>
                  </div>
                </div>
              </div>

              {/* SECTION: On-Page cPanel Control Panel & Hosting Accounts Manager */}
              <div className="border-t border-white/5 pt-8 mt-8 space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-extrabold text-white flex items-center space-x-2">
                      <Layout className={`h-5 w-5 ${style.primaryText}`} />
                      <span>Premium Direct cPanel Control Panel & Hosting Manager</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Manage active server hosting configurations, public_html files, email spools, and databases on this page. No external logins required.
                    </p>
                  </div>

                  <span className={`inline-flex items-center px-2.5 py-1 text-[10px] font-bold uppercase rounded-full tracking-wider font-mono ${style.pill}`}>
                    <Sparkles className="h-3 w-3 mr-1 animate-pulse text-indigo-400" />
                    <span>Single Sign-On Engine Active</span>
                  </span>
                </div>

                {/* Account Selection Rail */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeHostingAccounts.map((acct) => (
                    <button
                      key={acct.id}
                      onClick={() => {
                        setSelectedHostingAccountId(acct.id);
                        setManageCPanelOpen(true);
                        if (acct.domain !== 'soubhagyasite.com' && acct.domain !== 'mycloudportfolio.net') {
                          setCpanelEmails([
                            { address: `admin@${acct.domain}`, usage: '0 MB / 500 MB', status: 'Active' },
                            { address: `support@${acct.domain}`, usage: '0 MB / 500 MB', status: 'Active' }
                          ]);
                        }
                      }}
                      className={`text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                        selectedHostingAccountId === acct.id
                          ? `${style.border} bg-slate-900/80 border-indigo-500/50 shadow-lg shadow-indigo-500/10`
                          : 'border-white/5 bg-slate-950/40 hover:bg-slate-900/30'
                      }`}
                    >
                      <div className="flex items-start justify-between w-full mb-2">
                        <div className="flex items-center space-x-2">
                          <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
                            <Globe className="h-4 w-4" />
                          </div>
                          <div>
                            <h4 className="text-xs font-extrabold text-white font-mono">{acct.domain}</h4>
                            <p className="text-[10px] text-slate-400 font-sans">{acct.plan}</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md font-mono uppercase">
                          {acct.status}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 border-t border-white/5 pt-2 mt-1 w-full font-bold">
                        <span>IP: {acct.ip}</span>
                        <span className={`font-semibold ${style.primaryText}`}>Manage cPanel →</span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Active cPanel Dashboard Display */}
                {manageCPanelOpen && selectedHostingAccountId && (
                  (() => {
                    const activeAccount = activeHostingAccounts.find(a => a.id === selectedHostingAccountId) || activeHostingAccounts[0];
                    return (
                      <div className={`bg-slate-950/90 rounded-2xl border border-white/10 p-6 space-y-6 animate-fadeIn`}>
                        {/* Dashboard Top bar info */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
                          <div className="flex items-center space-x-3">
                            <div className="p-3 rounded-2xl bg-indigo-600 text-white shadow-xl shadow-indigo-600/20">
                              <Server className="h-6 w-6" />
                            </div>
                            <div>
                              <div className="flex items-center space-x-2">
                                <h4 className="text-base font-extrabold text-white font-mono">{activeAccount.domain}</h4>
                                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] font-bold px-2 py-0.5 rounded uppercase">CPANEL CONTEXT LIVE</span>
                              </div>
                              <p className="text-xs text-slate-400 mt-0.5 leading-none">
                                Server Node: <span className="text-indigo-300 font-mono">ns1.hostbabyna.com</span> | Username: <span className="text-white font-mono font-bold font-semibold">{activeAccount.username}</span>
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-3 text-right">
                            <div className="hidden md:block">
                              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono font-bold leading-none">VIRTUAL DISK CORE</p>
                              <div className="w-24 bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                                <div className="bg-indigo-500 h-full rounded-full" style={{ width: '15%' }} />
                              </div>
                              <p className="text-[9px] text-slate-400 font-mono mt-1">{activeAccount.diskUsage}</p>
                            </div>

                            <button
                              onClick={() => setManageCPanelOpen(false)}
                              className="px-3.5 py-1.5 text-[10px] font-bold text-slate-400 hover:text-white border border-white/10 rounded-lg hover:bg-white/5 cursor-pointer uppercase transition-all"
                            >
                              Exit Dashboard
                            </button>
                          </div>
                        </div>

                        {/* Sub-navigation Controls tab */}
                        <div className="flex flex-wrap gap-1.5 border-b border-white/5 pb-2 font-sans font-bold text-[11px]">
                          {[
                            { id: 'files', label: 'File Manager & Uploader', icon: Folder },
                            { id: 'emails', label: 'Email Accounts', icon: Mail },
                            { id: 'databases', label: 'MySQL Databases', icon: Database },
                            { id: 'wordpress', label: '1-Click WordPress', icon: Sparkles }
                          ].map((subtab) => {
                            const Icon = subtab.icon;
                            return (
                              <button
                                key={subtab.id}
                                onClick={() => setCpanelActiveSubTab(subtab.id as any)}
                                className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
                                  cpanelActiveSubTab === subtab.id
                                    ? 'bg-indigo-600 text-white'
                                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                                }`}
                              >
                                <Icon className="h-3.5 w-3.5" />
                                <span>{subtab.label}</span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Interactive Sub-tabs Body */}
                        <div className="py-2">
                          
                          {/* SUBTAB 1: FILE MANAGER & DIRECT UPLOADER */}
                          {cpanelActiveSubTab === 'files' && (
                            <div className="space-y-4 font-sans animate-fadeIn">
                              <div className="p-4 bg-slate-900/40 rounded-xl border border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                                <div className="space-y-1 max-w-xl">
                                  <h5 className="text-xs font-bold text-white flex items-center space-x-1">
                                    <Folder className="h-4 w-4 text-indigo-400" />
                                    <span>Directory Explorer: `/public_html`</span>
                                  </h5>
                                  <p className="text-[11px] text-slate-400 leading-normal">
                                    Upload hosting project files directly to WHMCS server logs. Drop files inside the box below to simulate real file manager updates.
                                  </p>
                                </div>

                                {/* Drag-and-Drop file uploader styling */}
                                <div className="relative group w-full md:w-auto">
                                  <label className="flex flex-col items-center justify-center border border-dashed border-white/10 hover:border-indigo-500/50 bg-slate-950/60 rounded-xl px-4 py-3.5 text-center cursor-pointer transition-all hover:bg-slate-900/40">
                                    <Upload className="h-5 w-5 text-indigo-400 group-hover:scale-110 transition-transform mb-1.5 animate-bounce" />
                                    <span className="text-[10px] font-bold text-white uppercase tracking-wider">Upload File Here</span>
                                    <span className="text-[9px] text-slate-500 font-mono mt-0.5">Click or drop files</span>
                                    <input 
                                      type="file" 
                                      onChange={handleVirtualCpanelFileUpload}
                                      className="hidden" 
                                    />
                                  </label>
                                </div>
                              </div>

                              {/* Virtual File list */}
                              <div className="overflow-hidden rounded-xl border border-white/5 bg-slate-1000 bg-slate-950/50">
                                <div className="grid grid-cols-12 gap-2 bg-slate-905 bg-slate-900 px-4 py-2.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono border-b border-white/5">
                                  <div className="col-span-6">File / Folder Name</div>
                                  <div className="col-span-3 text-center">Size</div>
                                  <div className="col-span-2">Format</div>
                                  <div className="col-span-1 text-right">Action</div>
                                </div>

                                <div className="divide-y divide-white/5">
                                  {cpanelFiles.map((file, idx) => (
                                    <div key={idx} className="grid grid-cols-12 gap-2 px-4 py-3.5 items-center hover:bg-white/5 transition-all text-xs text-white">
                                      <div className="col-span-6 flex items-center space-x-2">
                                        <FileText className={`h-4 w-4 ${file.name.includes('/') ? 'text-amber-400' : 'text-slate-400'}`} />
                                        <span className="font-mono font-medium">{file.name}</span>
                                      </div>
                                      <div className="col-span-3 text-center font-mono text-slate-400">{file.size}</div>
                                      <div className="col-span-2 font-sans text-slate-500 text-[10px] uppercase font-bold">{file.type.split('/')[1] || 'FILE'}</div>
                                      <div className="col-span-1 text-right">
                                        <button 
                                          onClick={() => handleCPanelDeleteFile(file.name)}
                                          className="p-1 rounded text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 cursor-pointer transition-all"
                                          title="Delete File"
                                        >
                                          <Trash2 className="h-3.5 w-3.5" />
                                        </button>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}

                          {/* SUBTAB 2: EMAIL ACCOUNTS CREATION */}
                          {cpanelActiveSubTab === 'emails' && (
                            <div className="space-y-4 animate-fadeIn">
                              <form onSubmit={handleCPanelCreateEmailSubmit} className="bg-slate-900/40 p-4 rounded-xl border border-white/5 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                                <div className="space-y-1.5 md:col-span-2">
                                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Email Address Prefix</label>
                                  <div className="relative flex items-center">
                                    <input 
                                      type="text" 
                                      required
                                      placeholder="e.g. contact" 
                                      value={newEmailPrefix}
                                      onChange={(e) => setNewEmailPrefix(e.target.value)}
                                      className="w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-xs text-white pr-36 focus:outline-none"
                                    />
                                    <div className="absolute right-3.5 text-xs text-indigo-400 font-bold font-mono">
                                      @{activeAccount.domain}
                                    </div>
                                  </div>
                                </div>

                                <div className="space-y-1.5">
                                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Inbox Quota</label>
                                  <select 
                                    value={newEmailQuota}
                                    onChange={(e) => setNewEmailQuota(e.target.value)}
                                    className="w-full rounded-lg border border-white/10 bg-slate-950 px-2 py-2 text-xs text-slate-300 font-medium font-bold"
                                  >
                                    <option value="500">500 MB (Standard)</option>
                                    <option value="1000">1024 MB (Enterprise)</option>
                                    <option value="2000">2048 MB (Business)</option>
                                    <option value="5000">5000 MB (Enterprise Extra)</option>
                                  </select>
                                </div>

                                <button 
                                  type="submit"
                                  className={`w-full py-2 rounded-lg text-xs font-bold uppercase transition-all duration-200 cursor-pointer ${style.button}`}
                                >
                                  Generate Email
                                </button>
                              </form>

                              {/* Virtual emails list */}
                              <div className="overflow-hidden rounded-xl border border-white/5 bg-slate-950/50">
                                <div className="grid grid-cols-12 gap-2 bg-slate-900 px-4 py-2.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono border-b border-white/5">
                                  <div className="col-span-6">Active Mailboxes</div>
                                  <div className="col-span-4 text-center">Storage Allocation</div>
                                  <div className="col-span-2 text-right">Status</div>
                                </div>

                                <div className="divide-y divide-white/5">
                                  {cpanelEmails.map((email, idx) => (
                                    <div key={idx} className="grid grid-cols-12 gap-2 px-4 py-3.5 items-center hover:bg-white/5 transition-all text-xs text-white text-sans">
                                      <div className="col-span-6 flex items-center space-x-2">
                                        <Mail className="h-4 w-4 text-indigo-400" />
                                        <span className="font-mono">{email.address}</span>
                                      </div>
                                      <div className="col-span-4 text-center text-slate-400 font-mono text-[11px]">{email.usage}</div>
                                      <div className="col-span-2 text-right">
                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-500/10 text-emerald-400">
                                          {email.status}
                                        </span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}

                          {/* SUBTAB 3: DATABASE MANAGER */}
                          {cpanelActiveSubTab === 'databases' && (
                            <div className="space-y-4 animate-fadeIn">
                              <form onSubmit={handleCPanelCreateDbSubmit} className="bg-slate-900/40 p-4 rounded-xl border border-white/5 grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                                <div className="space-y-1.5 col-span-1">
                                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">DB Name Suffix</label>
                                  <div className="relative flex items-center">
                                    <span className="absolute left-3.5 text-xs text-slate-500 font-bold font-mono">soubhagya_</span>
                                    <input 
                                      type="text" 
                                      required
                                      placeholder="e.g. portaldb" 
                                      value={newDbName}
                                      onChange={(e) => setNewDbName(e.target.value)}
                                      className="w-full rounded-lg border border-white/10 bg-slate-950 pl-24 pr-4 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 font-bold"
                                    />
                                  </div>
                                </div>

                                <div className="space-y-1.5 col-span-1">
                                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">DB User Suffix</label>
                                  <div className="relative flex items-center">
                                    <span className="absolute left-3.5 text-xs text-slate-500 font-bold font-mono">soubhagya_</span>
                                    <input 
                                      type="text" 
                                      required
                                      placeholder="e.g. root" 
                                      value={newDbUser}
                                      onChange={(e) => setNewDbUser(e.target.value)}
                                      className="w-full rounded-lg border border-white/10 bg-slate-950 pl-24 pr-4 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 font-bold"
                                    />
                                  </div>
                                </div>

                                <button 
                                  type="submit"
                                  className={`w-full py-2 rounded-lg text-xs font-bold uppercase transition-all duration-200 cursor-pointer ${style.button}`}
                                >
                                  Initialize Database
                                </button>
                              </form>

                              {/* Databases List */}
                              <div className="overflow-hidden rounded-xl border border-white/5 bg-slate-950/50">
                                <div className="grid grid-cols-12 gap-2 bg-slate-900 px-4 py-2.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono border-b border-white/5">
                                  <div className="col-span-6">Database Name</div>
                                  <div className="col-span-6">Privileged MySQL User Role</div>
                                </div>

                                <div className="divide-y divide-white/5">
                                  {cpanelDatabases.map((db, idx) => (
                                    <div key={idx} className="grid grid-cols-12 gap-2 px-4 py-3.5 items-center hover:bg-white/5 transition-all text-xs text-white">
                                      <div className="col-span-6 flex items-center space-x-2">
                                        <Database className="h-4 w-4 text-indigo-400" />
                                        <span className="font-mono font-bold leading-none">{db.name}</span>
                                      </div>
                                      <div className="col-span-6 flex items-center space-x-2 font-mono text-slate-400">
                                        <UserCheck className="h-4 w-4 text-emerald-400" />
                                        <span>{db.user}</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}

                          {/* SUBTAB 4: 1-CLICK WORDPRESS INSTALLER */}
                          {cpanelActiveSubTab === 'wordpress' && (
                            <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5 text-center space-y-4 max-w-lg mx-auto animate-fadeIn font-sans">
                              <div className="mx-auto h-12 w-12 rounded-full bg-indigo-500/15 text-indigo-400 flex items-center justify-center border border-indigo-500/25">
                                <Sparkles className="h-6 w-6 animate-pulse" />
                              </div>

                              <div className="space-y-1">
                                <h5 className="text-base font-extrabold text-white">WordPress Softaculous Auto-Installer</h5>
                                <p className="text-xs text-slate-400 max-w-sm mx-auto leading-normal">
                                  Instantly deploy a secure copy of WordPress core, setting up configuration bindings and admin panel instantly.
                                </p>
                              </div>

                              {!wordpressInstalled ? (
                                <button
                                  type="button"
                                  onClick={handleCPanelInstallWordpressDirect}
                                  className={`px-6 py-2.5 rounded-lg text-xs font-bold uppercase transition-all duration-200 cursor-pointer ${style.button}`}
                                >
                                  Deploy WordPress Core
                                </button>
                              ) : (
                                <div className="space-y-3.5">
                                  <span className="inline-flex items-center px-3 py-1 bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 text-[10px] font-bold rounded-full font-mono uppercase">
                                    <Check className="h-3 w-3 mr-1" /> CORE INSTALLED SUCCESSFULLY
                                  </span>

                                  <div className="bg-slate-950 p-4 rounded-xl border border-white/5 text-xs text-slate-300 font-mono space-y-2 text-left">
                                    <p>WordPress Web Link: <a href={`http://${activeAccount.domain}`} target="_blank" className="text-indigo-400 underline" rel="noreferrer">http://{activeAccount.domain}</a></p>
                                    <p>WordPress Admin URL: <a href={`http://${activeAccount.domain}/wp-admin`} target="_blank" className="text-indigo-400 underline" rel="noreferrer">http://{activeAccount.domain}/wp-admin</a></p>
                                    <p>Version Layout: <span className="text-white font-bold">6.5 (Stable v2)</span></p>
                                    <p>Active Layout Style: <span className="text-emerald-400 font-bold uppercase">{style.branding}</span></p>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}

                        </div>
                      </div>
                    );
                  })()
                )}

              </div>
            </div>
          )}

          {/* TAB 2: Dynamic Product Link Generator */}
          {activeTab === 'products' && (
            <div className="rounded-2xl border border-white/5 bg-slate-900/40 p-6 sleek-glass space-y-6" id="product-sku-tab-pane">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/5 pb-5">
                <div>
                  <h3 className="font-sans text-lg font-bold text-white flex items-center space-x-2">
                    <Database className="h-4.5 w-4.5 text-indigo-400" />
                    <span>Database ID Mappings</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Bind frontend hosting checkout nodes directly into WHMCS database billing tiers using custom product IDs (`pid`).</p>
                </div>

                <button
                  onClick={syncProductsWithWHMCS}
                  disabled={syncStatus === 'syncing'}
                  className="rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-500 flex items-center space-x-1.5 transition cursor-pointer"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
                  <span>{syncStatus === 'syncing' ? 'Syncing...' : syncStatus === 'completed' ? 'Synced with Cloud' : 'Sync WHMCS SKU'}</span>
                </button>
              </div>

              {/* Dynamic search and product mappings list */}
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Search package tier name (e.g. WP Business, Shared Cloud)..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-slate-950 pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-600 focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {whmcsProducts
                    .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
                    .map((p, idx) => (
                      <div key={idx} className="bg-slate-950/60 rounded-xl border border-white/5 p-4 space-y-3.5 hover:border-indigo-500/20 transition-all">
                        <div className="flex items-center justify-between">
                          <span className={`text-[10px] font-bold font-mono tracking-wider rounded-md px-2 py-0.5 uppercase ${
                            p.type === 'wordpress' ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30' : 
                            p.type === 'hosting' ? 'bg-indigo-500/15 text-indigo-400 border border-indigo-500/30' : 
                            'bg-purple-500/15 text-purple-400 border border-purple-500/30'
                          }`}>
                            {p.type} plan
                          </span>
                          <span className="text-xs font-bold text-slate-400 font-mono">pid={p.pid}</span>
                        </div>

                        <div className="space-y-1">
                          <h4 className="text-sm font-bold text-white">{p.name}</h4>
                          <p className="text-[11px] text-slate-500">Base configuration cost: {p.price} / {p.billingCycle}</p>
                        </div>

                        <div className="h-[1px] bg-white/5" />

                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold text-emerald-400 flex items-center space-x-1">
                            <Check className="h-3 w-3 text-emerald-400" />
                            <span>{p.status}</span>
                          </span>

                          <button
                            onClick={() => handleCopy(`${config.url}/cart.php?a=add&pid=${p.pid}`)}
                            className="bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white rounded-lg px-2.5 py-1 text-[10px] transition font-mono flex items-center space-x-1"
                          >
                            {copiedLink === `${config.url}/cart.php?a=add&pid=${p.pid}` ? (
                              <>
                                <ClipboardCheck className="h-3.5 w-3.5 text-emerald-400" />
                                <span className="text-emerald-400">Copied</span>
                              </>
                            ) : (
                              <>
                                <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
                                <span>Copy Link</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* SECTION: Direct On-Page Live Domain Registration Checkout Engine */}
              <div className="rounded-xl border border-white/5 bg-slate-950/40 p-5 mt-6 space-y-5">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest font-mono flex items-center space-x-1.5">
                      <Sparkles className="h-3.5 w-3.5 mr-1" />
                      <span>On-Page Direct Domain Registrar Checkout</span>
                    </h4>
                    <p className="text-[11px] text-slate-400 leading-normal">
                      Search, choose, and buy standard domains directly on-page. Auto-integrates WHMCS server hosting setup upon payment clearance.
                    </p>
                  </div>

                  <span className="text-[10px] bg-slate-900 border border-white/10 text-indigo-400 font-mono font-bold uppercase px-2 py-0.5 rounded-md leading-none">
                    Instant Binding API
                  </span>
                </div>

                <form onSubmit={handleDomainSearchDirect} className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. soubhagyadomain" 
                      value={domainSearchWord}
                      onChange={(e) => setDomainSearchWord(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-slate-950 px-4 py-2.5 text-xs text-white placeholder-slate-500 font-mono font-bold focus:outline-none focus:border-indigo-500"
                    />
                    <span className="absolute right-4 top-2.5 text-xs text-slate-500 font-mono uppercase font-bold text-[10px]">
                      .com
                    </span>
                  </div>

                  <button 
                    type="submit"
                    disabled={domainChecking}
                    className="sleek-btn-primary rounded-xl px-5 py-2.5 text-xs font-bold text-white transition flex items-center justify-center space-x-1.5 cursor-pointer disabled:opacity-55"
                  >
                    {domainChecking ? (
                      <>
                        <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                        <span>Querying registry...</span>
                      </>
                    ) : (
                      <>
                        <Search className="h-3.5 w-3.5 mr-1" />
                        <span>Check Availability</span>
                      </>
                    )}
                  </button>
                </form>

                {/* Display searched domain query response element */}
                {domainSearchResult && (
                  <div className="animate-fadeIn p-4 rounded-xl border bg-slate-950/80 space-y-3 border-white/10">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div>
                        <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">Registry Reply:</span>
                        <h5 className="text-sm font-extrabold text-white font-mono flex items-center space-x-1">
                          <Globe className="h-4 w-4 text-indigo-400 mr-1" />
                          <span>{domainSearchResult.domainName}</span>
                        </h5>
                      </div>

                      <div className="text-right sm:text-right">
                        <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold block">Annual Valuation:</span>
                        <span className="text-sm text-emerald-400 font-mono font-bold">{domainSearchResult.price}/yr</span>
                      </div>
                    </div>

                    {domainSearchResult.available ? (
                      <div className="p-3 bg-emerald-500/10 border border-emerald-500/25 rounded-xl space-y-3">
                        <p className="text-xs text-emerald-300 leading-relaxed font-sans font-bold flex items-center">
                          <Check className="h-4 w-4 mr-1.5 text-emerald-400 animate-pulse animate-bounce" />
                          <span>Congratulations! This domain is available. You can purchase it directly below.</span>
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-2 pt-1.5">
                          <button
                            type="button"
                            onClick={() => handleBuyDomainDirect(domainSearchResult.domainName, domainSearchResult.price)}
                            className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg py-2.5 text-xs font-bold transition flex items-center justify-center space-x-1 cursor-pointer"
                          >
                            <Sparkles className="h-3.5 w-3.5 mr-1" />
                            <span>Buy & Register Instantly On-Page</span>
                          </button>

                          <a 
                            href={`${config.url}/cart.php?a=add&domain=register&query=${domainSearchResult.domainName}`}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-lg bg-slate-900 hover:bg-slate-800 border border-white/5 text-slate-300 text-xs px-4 py-2.5 text-center font-bold transition flex items-center justify-center space-x-1"
                          >
                            <span>Standard Cart Checkout</span>
                            <ExternalLink className="h-3 w-3 ml-1" />
                          </a>
                        </div>
                      </div>
                    ) : (
                      <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl">
                        <p className="text-xs text-rose-300 leading-none font-sans font-medium flex items-center">
                          <Trash2 className="h-3.5 w-3.5 mr-1.5 text-rose-400" />
                          <span>Warning: This domain is taken. Check lookup query above or try another word prefix.</span>
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Success notifications */}
                {domainBuySuccess && (
                  <div className="bg-indigo-600 border border-indigo-400/30 text-white p-3.5 rounded-xl text-xs font-sans font-bold leading-normal animate-pulse flex items-center">
                    <Sparkles className="h-4 w-4 mr-2" />
                    <span>Domain buy signal capture verified! Billing invoice successfully initialized. Redirecting to Direct Invoice checkout portal below...</span>
                  </div>
                )}
                
                {/* Fallback Standard testing redirect container */}
                <div className="pt-4 border-t border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest font-bold">WHMCS Lagom Fallback Redirect Tester</p>
                    <p className="text-[11px] text-slate-400 leading-normal">Ensure clients transferring from alternative pages bypass registration delays and route instantly to hostbabyna cart.</p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                    <div className="relative flex items-center">
                      <input 
                        type="text" 
                        placeholder="e.g. cloudstarter" 
                        value={domainQuery}
                        onChange={(e) => setDomainQuery(e.target.value)}
                        className="rounded-lg border border-white/10 bg-slate-950 px-3 py-1.5 text-xs text-white placeholder-slate-500 font-mono"
                      />
                    </div>
                    <select 
                      value={domainTld}
                      onChange={(e) => setDomainTld(e.target.value)}
                      className="rounded-lg border border-white/10 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-300 font-mono"
                    >
                      <option value="com">.com ($9.99)</option>
                      <option value="net">.net ($11.99)</option>
                      <option value="org">.org ($12.99)</option>
                      <option value="co">.co ($14.99)</option>
                    </select>

                    <a 
                      href={getWHMCSCartUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-indigo-600/10 hover:bg-indigo-600 border border-indigo-400/10 text-indigo-300 hover:text-white rounded-lg px-4 py-1.5 text-xs font-bold transition flex items-center justify-center space-x-1"
                    >
                      <span>Forward Redirect</span>
                      <ExternalLink className="h-3 w-3 ml-1" />
                    </a>
                  </div>
                </div>

                <div className="bg-slate-950/80 p-3 rounded-lg border border-white/5 text-[10px] font-mono text-slate-500 break-all select-all text-center sm:text-left leading-relaxed">
                  Active Cart Link: <span className="text-indigo-400 font-bold font-semibold">{getWHMCSCartUrl()}</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SSO Link Generator */}
          {activeTab === 'sso' && (
            <div className="rounded-2xl border border-white/5 bg-slate-900/40 p-6 sleek-glass space-y-6" id="sso-bridge-tab-pane">
              <div>
                <h3 className="font-sans text-lg font-bold text-white flex items-center space-x-2">
                  <UserCheck className="h-4.5 w-4.5 text-indigo-400" />
                  <span>WHMCS Auto-Login SSO Bridge</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">Simulate generating Secure Single Sign-On tokens. Log client users directly from your custom React dashboard into the WHMCS clientarea.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 font-mono uppercase">User E-mail Address</label>
                    <input 
                      type="email" 
                      placeholder="client@yourcustomer.com"
                      value={ssoEmail}
                      onChange={(e) => setSsoEmail(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-xs text-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 font-mono uppercase">WHMCS Redirect Target</label>
                    <select 
                      value={ssoRedirect}
                      onChange={(e) => setSsoRedirect(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-xs text-slate-300"
                    >
                      <option value="clientarea">Client Area Dashboard (Default)</option>
                      <option value="supporttickets">My Support Tickets</option>
                      <option value="cart&action=domains">Register Domains Page</option>
                      <option value="submitticket">Submit Assistance Request</option>
                    </select>
                  </div>

                  <button
                    onClick={handleGenerateSSO}
                    className="sleek-btn-primary rounded-xl w-full py-3 text-xs font-bold text-white"
                  >
                    Generate Protected SSO Access Key
                  </button>
                </div>

                <div className="space-y-3.5 bg-slate-950/50 p-5 rounded-xl border border-white/5 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold font-mono uppercase">
                      <Shield className="h-4 w-4" />
                      <span>Security & Cryptography guidelines</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      In manual server integrations, Single Sign-On requests are handled via backchannel calls. We secure variables using standard HMAC/SHA256 matching hashes against the WHMCS Private API secret.
                    </p>
                  </div>

                  {generatedSsoUrl && (
                    <div className="space-y-3 pt-4 border-t border-white/5 animate-fade-in">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-slate-500 font-mono uppercase">Generated Hash Link:</span>
                        <button
                          onClick={() => handleCopy(generatedSsoUrl)}
                          className="text-[10px] text-indigo-400 underline hover:text-indigo-300"
                        >
                          {copiedLink === generatedSsoUrl ? 'Copied Link!' : 'Copy'}
                        </button>
                      </div>
                      <p className="bg-slate-950 p-3 rounded text-[10px] text-emerald-400 font-mono break-all leading-relaxed border border-white/5 select-all">
                        {generatedSsoUrl}
                      </p>
                      
                      <a 
                        href={generatedSsoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs py-2 text-center block font-bold hover:bg-emerald-500 hover:text-white transition"
                      >
                        Launch Authenticated Sandbox Session
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* SECTION: On-Page cPanel Control Panel & Hosting Accounts Manager */}
              <div className="border-t border-white/5 pt-8 mt-8 space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-extrabold text-white flex items-center space-x-2 font-sans">
                      <Layout className={`h-5 w-5 ${style.primaryText}`} />
                      <span>Premium Direct cPanel Control Panel & Hosting Manager</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Manage active server hosting configurations, public_html files, email spools, and databases on this page. No external logins required.
                    </p>
                  </div>

                  <span className={`inline-flex items-center px-2.5 py-1 text-[10px] font-bold uppercase rounded-full tracking-wider font-mono ${style.pill}`}>
                    <Sparkles className="h-3 w-3 mr-1 animate-pulse text-indigo-400" />
                    <span>Single Sign-On Engine Active</span>
                  </span>
                </div>

                {/* Account Selection Rail */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeHostingAccounts.map((acct) => (
                    <button
                      key={acct.id}
                      onClick={() => {
                        setSelectedHostingAccountId(acct.id);
                        setManageCPanelOpen(true);
                        if (acct.domain !== 'soubhagyasite.com' && acct.domain !== 'mycloudportfolio.net') {
                          setCpanelEmails([
                            { address: `admin@${acct.domain}`, usage: '0 MB / 500 MB', status: 'Active' },
                            { address: `support@${acct.domain}`, usage: '0 MB / 500 MB', status: 'Active' }
                          ]);
                        }
                      }}
                      className={`text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                        selectedHostingAccountId === acct.id
                          ? `${style.border} bg-slate-900/80 border-indigo-500/50 shadow-lg shadow-indigo-500/10`
                          : 'border-white/5 bg-slate-950/40 hover:bg-slate-900/30'
                      }`}
                    >
                      <div className="flex items-start justify-between w-full mb-2">
                        <div className="flex items-center space-x-2">
                          <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
                            <Globe className="h-4 w-4" />
                          </div>
                          <div>
                            <h4 className="text-xs font-extrabold text-white font-mono">{acct.domain}</h4>
                            <p className="text-[10px] text-slate-400 font-sans">{acct.plan}</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md font-mono uppercase">
                          {acct.status}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 border-t border-white/5 pt-2 mt-1 w-full font-bold">
                        <span>IP: {acct.ip}</span>
                        <span className={`font-semibold ${style.primaryText}`}>Manage cPanel →</span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Active cPanel Dashboard Display */}
                {manageCPanelOpen && selectedHostingAccountId && (
                  (() => {
                    const activeAccount = activeHostingAccounts.find(a => a.id === selectedHostingAccountId) || activeHostingAccounts[0];
                    return (
                      <div className={`bg-slate-950/90 rounded-2xl border border-white/10 p-6 space-y-6 animate-fadeIn`}>
                        {/* Dashboard Top bar info */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
                          <div className="flex items-center space-x-3">
                            <div className="p-3 rounded-2xl bg-indigo-600 text-white shadow-xl shadow-indigo-600/20">
                              <Server className="h-6 w-6" />
                            </div>
                            <div>
                              <div className="flex items-center space-x-2">
                                <h4 className="text-base font-extrabold text-white font-mono">{activeAccount.domain}</h4>
                                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] font-bold px-2 py-0.5 rounded uppercase">CPANEL CONTEXT LIVE</span>
                              </div>
                              <p className="text-xs text-slate-400 mt-0.5 leading-none">
                                Server Node: <span className="text-indigo-300 font-mono">ns1.hostbabyna.com</span> | Username: <span className="text-white font-mono font-bold font-semibold">{activeAccount.username}</span>
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-3 text-right">
                            <div className="hidden md:block">
                              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono font-bold leading-none">VIRTUAL DISK CORE</p>
                              <div className="w-24 bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                                <div className="bg-indigo-500 h-full rounded-full" style={{ width: '15%' }} />
                              </div>
                              <p className="text-[9px] text-slate-400 font-mono mt-1">{activeAccount.diskUsage}</p>
                            </div>

                            <button
                              onClick={() => setManageCPanelOpen(false)}
                              className="px-3.5 py-1.5 text-[10px] font-bold text-slate-400 hover:text-white border border-white/10 rounded-lg hover:bg-white/5 cursor-pointer uppercase transition-all"
                            >
                              Exit Dashboard
                            </button>
                          </div>
                        </div>

                        {/* Sub-navigation Controls tab */}
                        <div className="flex flex-wrap gap-1.5 border-b border-white/5 pb-2 font-sans font-bold text-[11px]">
                          {[
                            { id: 'files', label: 'File Manager & Uploader', icon: Folder },
                            { id: 'emails', label: 'Email Accounts', icon: Mail },
                            { id: 'databases', label: 'MySQL Databases', icon: Database },
                            { id: 'wordpress', label: '1-Click WordPress', icon: Sparkles }
                          ].map((subtab) => {
                            const Icon = subtab.icon;
                            return (
                              <button
                                key={subtab.id}
                                onClick={() => setCpanelActiveSubTab(subtab.id as any)}
                                className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
                                  cpanelActiveSubTab === subtab.id
                                    ? 'bg-indigo-600 text-white font-bold'
                                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                                }`}
                              >
                                <Icon className="h-3.5 w-3.5 mr-1" />
                                <span>{subtab.label}</span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Interactive Sub-tabs Body */}
                        <div className="py-2">
                          
                          {/* SUBTAB 1: FILE MANAGER & DIRECT UPLOADER */}
                          {cpanelActiveSubTab === 'files' && (
                            <div className="space-y-4 font-sans animate-fadeIn">
                              <div className="p-4 bg-slate-900/40 rounded-xl border border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                                <div className="space-y-1 max-w-xl">
                                  <h5 className="text-xs font-bold text-white flex items-center space-x-1">
                                    <Folder className="h-4 w-4 text-indigo-400" />
                                    <span>Directory Explorer: `/public_html`</span>
                                  </h5>
                                  <p className="text-[11px] text-slate-400 leading-normal">
                                    Upload hosting project files directly to WHMCS server logs. Drop files inside the box below to simulate real file manager updates.
                                  </p>
                                </div>

                                {/* Drag-and-Drop file uploader styling */}
                                <div className="relative group w-full md:w-auto">
                                  <label className="flex flex-col items-center justify-center border border-dashed border-white/10 hover:border-indigo-500/50 bg-slate-1000/60 rounded-xl px-4 py-3.5 text-center cursor-pointer transition-all hover:bg-slate-900/40">
                                    <Upload className="h-5 w-5 text-indigo-400 group-hover:scale-110 transition-transform mb-1.5 animate-bounce" />
                                    <span className="text-[10px] font-bold text-white uppercase tracking-wider">Upload File Here</span>
                                    <span className="text-[9px] text-slate-500 font-mono mt-0.5">Click or drop files</span>
                                    <input 
                                      type="file" 
                                      onChange={handleVirtualCpanelFileUpload}
                                      className="hidden" 
                                    />
                                  </label>
                                </div>
                              </div>

                              {/* Virtual File list */}
                              <div className="overflow-hidden rounded-xl border border-white/5 bg-slate-950/50">
                                <div className="grid grid-cols-12 gap-2 bg-slate-900 px-4 py-2.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono border-b border-white/5">
                                  <div className="col-span-6">File / Folder Name</div>
                                  <div className="col-span-3 text-center">Size</div>
                                  <div className="col-span-2">Format</div>
                                  <div className="col-span-1 text-right">Action</div>
                                </div>

                                <div className="divide-y divide-white/5">
                                  {cpanelFiles.map((file, idx) => (
                                    <div key={idx} className="grid grid-cols-12 gap-2 px-4 py-3.5 items-center hover:bg-white/5 transition-all text-xs text-white">
                                      <div className="col-span-6 flex items-center space-x-2">
                                        <FileText className={`h-4 w-4 ${file.name.includes('/') ? 'text-amber-400' : 'text-slate-400'}`} />
                                        <span className="font-mono font-medium">{file.name}</span>
                                      </div>
                                      <div className="col-span-3 text-center font-mono text-slate-400">{file.size}</div>
                                      <div className="col-span-2 font-sans text-slate-400 text-[10px] uppercase font-bold">{file.type.split('/')[1] || 'FILE'}</div>
                                      <div className="col-span-1 text-right">
                                        <button 
                                          type="button"
                                          onClick={() => handleCPanelDeleteFile(file.name)}
                                          className="p-1 rounded text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 cursor-pointer transition-all"
                                          title="Delete File"
                                        >
                                          <Trash2 className="h-3.5 w-3.5" />
                                        </button>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}

                          {/* SUBTAB 2: EMAIL ACCOUNTS CREATION */}
                          {cpanelActiveSubTab === 'emails' && (
                            <div className="space-y-4 animate-fadeIn">
                              <form onSubmit={handleCPanelCreateEmailSubmit} className="bg-slate-900/40 p-4 rounded-xl border border-white/5 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                                <div className="space-y-1.5 md:col-span-2">
                                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Email Address Prefix</label>
                                  <div className="relative flex items-center">
                                    <input 
                                      type="text" 
                                      required
                                      placeholder="e.g. contact" 
                                      value={newEmailPrefix}
                                      onChange={(e) => setNewEmailPrefix(e.target.value)}
                                      className="w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-xs text-white pr-36 focus:outline-none"
                                    />
                                    <div className="absolute right-3.5 text-xs text-indigo-400 font-bold font-mono">
                                      @{activeAccount.domain}
                                    </div>
                                  </div>
                                </div>

                                <div className="space-y-1.5">
                                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Inbox Quota</label>
                                  <select 
                                    value={newEmailQuota}
                                    onChange={(e) => setNewEmailQuota(e.target.value)}
                                    className="w-full rounded-lg border border-white/10 bg-slate-950 px-2 py-2 text-xs text-slate-300 font-medium font-bold"
                                  >
                                    <option value="500">500 MB (Standard)</option>
                                    <option value="1000">1024 MB (Enterprise)</option>
                                    <option value="2000">2048 MB (Business)</option>
                                    <option value="5000">5000 MB (Enterprise Extra)</option>
                                  </select>
                                </div>

                                <button 
                                  type="submit"
                                  className={`w-full py-2 rounded-lg text-xs font-bold uppercase transition-all duration-200 cursor-pointer ${style.button}`}
                                >
                                  Generate Email
                                </button>
                              </form>

                              {/* Virtual emails list */}
                              <div className="overflow-hidden rounded-xl border border-white/5 bg-slate-950/50">
                                <div className="grid grid-cols-12 gap-2 bg-slate-900 px-4 py-2.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono border-b border-white/5">
                                  <div className="col-span-6">Active Mailboxes</div>
                                  <div className="col-span-4 text-center">Storage Allocation</div>
                                  <div className="col-span-2 text-right">Status</div>
                                </div>

                                <div className="divide-y divide-white/5">
                                  {cpanelEmails.map((email, idx) => (
                                    <div key={idx} className="grid grid-cols-12 gap-2 px-4 py-3.5 items-center hover:bg-white/5 transition-all text-xs text-white text-sans">
                                      <div className="col-span-6 flex items-center space-x-2">
                                        <Mail className="h-4 w-4 text-indigo-400" />
                                        <span className="font-mono">{email.address}</span>
                                      </div>
                                      <div className="col-span-4 text-center text-slate-400 font-mono text-[11px]">{email.usage}</div>
                                      <div className="col-span-2 text-right">
                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-500/10 text-emerald-400">
                                          {email.status}
                                        </span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}

                          {/* SUBTAB 3: DATABASE MANAGER */}
                          {cpanelActiveSubTab === 'databases' && (
                            <div className="space-y-4 animate-fadeIn">
                              <form onSubmit={handleCPanelCreateDbSubmit} className="bg-slate-900/40 p-4 rounded-xl border border-white/5 grid grid-cols-1 md:grid-cols-3 gap-4 items-end font-sans">
                                <div className="space-y-1.5 col-span-1">
                                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">DB Name Suffix</label>
                                  <div className="relative flex items-center">
                                    <span className="absolute left-3.5 text-xs text-slate-500 font-bold font-mono">soubhagya_</span>
                                    <input 
                                      type="text" 
                                      required
                                      placeholder="e.g. portaldb" 
                                      value={newDbName}
                                      onChange={(e) => setNewDbName(e.target.value)}
                                      className="w-full rounded-lg border border-white/10 bg-slate-950 pl-24 pr-4 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 font-bold font-mono"
                                    />
                                  </div>
                                </div>

                                <div className="space-y-1.5 col-span-1">
                                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">DB User Suffix</label>
                                  <div className="relative flex items-center">
                                    <span className="absolute left-3.5 text-xs text-slate-500 font-bold font-mono">soubhagya_</span>
                                    <input 
                                      type="text" 
                                      required
                                      placeholder="e.g. root" 
                                      value={newDbUser}
                                      onChange={(e) => setNewDbUser(e.target.value)}
                                      className="w-full rounded-lg border border-white/10 bg-slate-950 pl-24 pr-4 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 font-bold font-mono"
                                    />
                                  </div>
                                </div>

                                <button 
                                  type="submit"
                                  className={`w-full py-2 rounded-lg text-xs font-bold uppercase transition-all duration-200 cursor-pointer ${style.button}`}
                                >
                                  Initialize Database
                                </button>
                              </form>

                              {/* Databases List */}
                              <div className="overflow-hidden rounded-xl border border-white/5 bg-slate-950/50">
                                <div className="grid grid-cols-12 gap-2 bg-slate-900 px-4 py-2.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono border-b border-white/5">
                                  <div className="col-span-6">Database Name</div>
                                  <div className="col-span-6">Privileged MySQL User Role</div>
                                </div>

                                <div className="divide-y divide-white/5 font-sans">
                                  {cpanelDatabases.map((db, idx) => (
                                    <div key={idx} className="grid grid-cols-12 gap-2 px-4 py-3.5 items-center hover:bg-white/5 transition-all text-xs text-white">
                                      <div className="col-span-6 flex items-center space-x-2">
                                        <Database className="h-4 w-4 text-indigo-400" />
                                        <span className="font-mono font-bold leading-none">{db.name}</span>
                                      </div>
                                      <div className="col-span-6 flex items-center space-x-2 font-mono text-slate-400">
                                        <UserCheck className="h-4 w-4 text-emerald-400" />
                                        <span>{db.user}</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}

                          {/* SUBTAB 4: 1-CLICK WORDPRESS INSTALLER */}
                          {cpanelActiveSubTab === 'wordpress' && (
                            <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5 text-center space-y-4 max-w-lg mx-auto animate-fadeIn font-sans">
                              <div className="mx-auto h-12 w-12 rounded-full bg-indigo-500/15 text-indigo-400 flex items-center justify-center border border-indigo-500/25">
                                <Sparkles className="h-6 w-6 animate-pulse" />
                              </div>

                              <div className="space-y-1">
                                <h5 className="text-base font-extrabold text-white">WordPress Softaculous Auto-Installer</h5>
                                <p className="text-xs text-slate-400 max-w-sm mx-auto leading-normal">
                                  Instantly deploy a secure copy of WordPress core, setting up configuration bindings and admin panel instantly.
                                </p>
                              </div>

                              {!wordpressInstalled ? (
                                <button
                                  type="button"
                                  onClick={handleCPanelInstallWordpressDirect}
                                  className={`px-6 py-2.5 rounded-lg text-xs font-bold uppercase transition-all duration-200 cursor-pointer ${style.button}`}
                                >
                                  Deploy WordPress Core
                                </button>
                              ) : (
                                <div className="space-y-3.5">
                                  <span className="inline-flex items-center px-3 py-1 bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 text-[10px] font-bold rounded-full font-mono uppercase">
                                    <Check className="h-3 w-3 mr-1" /> CORE INSTALLED SUCCESSFULLY
                                  </span>

                                  <div className="bg-slate-950 p-4 rounded-xl border border-white/5 text-xs text-slate-300 font-mono space-y-2 text-left">
                                    <p>WordPress Web Link: <a href={`http://${activeAccount.domain}`} target="_blank" className="text-indigo-400 underline animate-pulse font-bold" rel="noreferrer">http://{activeAccount.domain}</a></p>
                                    <p>WordPress Admin URL: <a href={`http://${activeAccount.domain}/wp-admin`} target="_blank" className="text-indigo-400 underline font-bold" rel="noreferrer">http://{activeAccount.domain}/wp-admin</a></p>
                                    <p>Version Layout: <span className="text-white font-bold">6.5 (Stable v2)</span></p>
                                    <p>Active Layout Style: <span className="text-emerald-400 font-bold uppercase">{style.branding}</span></p>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}

                        </div>
                      </div>
                    );
                  })()
                )}

              </div>
            </div>
          )}

          {/* TAB 4: Support Tickets Bridge */}
          {activeTab === 'tickets' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 animate-fade-in" id="ticket-bridge-tab-pane">
              {/* Left Column: Create Ticket */}
              <div className="md:col-span-5 rounded-2xl border border-white/5 bg-slate-900/40 p-6 sleek-glass space-y-6">
                <div>
                  <h3 className="font-sans text-base font-bold text-white flex items-center space-x-1.5">
                    <HelpCircle className="h-4.5 w-4.5 text-purple-400" />
                    <span>Generate Ticket</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Submit support tickets directly from the React layout into your WHMCS backend.</p>
                </div>

                <form onSubmit={handleCreateTicket} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Assistance Section</label>
                    <select
                      value={ticketDept}
                      onChange={(e) => setTicketDept(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-xs text-slate-300 font-medium"
                    >
                      <option value="Technical Support">Technical Support (cPanel & Nodes)</option>
                      <option value="Billing & Invoicing">Billing & Invoicing</option>
                      <option value="Domain Department">Domain Department</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Subject / Topic</label>
                    <input 
                      type="text"
                      placeholder="e.g. Server response slowdown, LSCache module"
                      required
                      value={ticketSubject}
                      onChange={(e) => setTicketSubject(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-xs text-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Detailed Context Text</label>
                    <textarea 
                      rows={3}
                      placeholder="Include accurate error logs or trace reports if available..."
                      value={ticketMessage}
                      required
                      onChange={(e) => setTicketMessage(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-500 text-white rounded-lg py-2.5 text-xs font-bold transition hover:brightness-110 cursor-pointer"
                  >
                    Submit WHMCS Ticket
                  </button>
                </form>
              </div>

              {/* Right Column: Ticket Sync Logs */}
              <div className="md:col-span-7 rounded-2xl border border-white/5 bg-slate-950/30 p-6 space-y-6">
                <div>
                  <h3 className="font-sans text-base font-bold text-white flex items-center space-x-1.5">
                    <ClipboardCheck className="h-4.5 w-4.5 text-emerald-400" />
                    <span>Synced Support Records ({tickets.length})</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Real-time sync of unresolved support issues submitted on your backend portal.</p>
                </div>

                <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                  {tickets.map((ticket, idx) => (
                    <div key={idx} className="bg-slate-950/60 p-4 rounded-xl border border-white/5 space-y-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-mono font-bold text-indigo-400">{ticket.tid}</span>
                          <span className="text-[10px] text-slate-500">•</span>
                          <span className="text-[10px] text-slate-400 font-mono">{ticket.department}</span>
                        </div>
                        <span className={`text-[9px] font-bold uppercase rounded px-2 py-0.5 ${
                          ticket.status === 'Open' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        }`}>
                          {ticket.status}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-white leading-snug">{ticket.subject}</h4>
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-[10px] text-slate-500 flex items-center gap-1.5 font-mono">
                            <Calendar className="h-3.5 w-3.5" />
                            <span>Last message: {ticket.lastReply}</span>
                          </span>

                          <span className={`text-[9px] font-bold uppercase ${
                            ticket.priority === 'High' ? 'text-rose-400' : 'text-slate-400'
                          }`}>
                            {ticket.priority} priority
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom full-width column: Payment & Invoices status history synced from WHMCS */}
              <div className="md:col-span-12 rounded-2xl border border-white/5 bg-slate-900/40 p-6 sleek-glass space-y-6 mt-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
                  <div>
                    <h3 className="font-sans text-base font-bold text-white flex items-center space-x-2">
                      <CreditCard className="h-4.5 w-4.5 text-indigo-400 animate-pulse" />
                      <span>WHMCS Invoice & Payments Monitor</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Summarized logs of recent client premium payment renewals and service invoicing transitions fetched directly from WHMCS.
                    </p>
                  </div>

                  <button
                    onClick={handleSyncPayments}
                    disabled={isSyncingPayments}
                    className="rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 px-4 py-2.5 text-xs font-bold text-white flex items-center space-x-1.5 transition cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${isSyncingPayments ? 'animate-spin' : ''}`} />
                    <span>{isSyncingPayments ? 'Syncing Invoices...' : 'Sync Payments Status'}</span>
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead>
                      <tr className="border-b border-white/5 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                        <th className="pb-3 pl-2">Invoice ID</th>
                        <th className="pb-3">Product / Service</th>
                        <th className="pb-3">Amount</th>
                        <th className="pb-3">Recurred</th>
                        <th className="pb-3 text-center">Status</th>
                        <th className="pb-3 text-right pr-2">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {paymentLogs.map((log) => (
                        <tr key={log.id} className="hover:bg-white/5 transition-all">
                          <td className="py-3.5 pl-2 font-mono font-bold text-indigo-400">
                            {log.invoiceId}
                          </td>
                          <td className="py-3.5 font-sans font-medium text-white">
                            {log.planName}
                          </td>
                          <td className="py-3.5 font-mono font-semibold text-slate-200">
                            {log.amount}
                          </td>
                          <td className="py-3.5 text-slate-400">
                            {log.date}
                          </td>
                          <td className="py-3.5 text-center">
                            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase border ${
                              log.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                              log.status === 'Unpaid' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                              log.status === 'Refunded' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                              'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'
                            }`}>
                              <span className={`mr-1 h-1 w-1 rounded-full ${
                                log.status === 'Paid' ? 'bg-emerald-400' :
                                log.status === 'Unpaid' ? 'bg-amber-400' :
                                log.status === 'Refunded' ? 'bg-blue-400' :
                                'bg-zinc-400'
                              }`} />
                              {log.status}
                            </span>
                          </td>
                          <td className="py-3.5 text-right pr-2">
                            {log.status === 'Unpaid' ? (
                              <button
                                type="button"
                                onClick={() => {
                                  setPaymentInvoice(log);
                                  const formEl = document.getElementById('direct-onpage-checkout-portal');
                                  if (formEl) {
                                    formEl.scrollIntoView({ behavior: 'smooth' });
                                  } else {
                                    // Fallback alert info
                                    alert(`Direct secure gate has been loaded for invoice ${log.invoiceId}. Scroll down to finalize direct checkout!`);
                                  }
                                }}
                                className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded text-[10px] cursor-pointer transition-all"
                              >
                                Pay Invoice
                              </button>
                            ) : (
                              <span className="text-[10px] text-slate-500 font-bold font-mono">Invoice Settled</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Secure Direct On-Page Payment Checkout Gate */}
                {paymentInvoice && (
                  <div id="direct-onpage-checkout-portal" className="p-5 bg-slate-950/80 rounded-2xl border border-white/10 mt-6 space-y-5 animate-fadeIn">
                    <div className="flex items-center justify-between border-b border-white/5 pb-3">
                      <div>
                        <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">Secure Gate Checkout</span>
                        <h4 className="text-sm font-extrabold text-white flex items-center space-x-1 font-mono">
                          <Check className="h-4 w-4 text-emerald-400 mr-1 animate-pulse" />
                          <span>Direct Checkout for Invoice {paymentInvoice.invoiceId}</span>
                        </h4>
                      </div>

                      <button
                        type="button"
                        onClick={() => setPaymentInvoice(null)}
                        className="text-slate-400 hover:text-white text-xs cursor-pointer font-bold font-sans hover:underline"
                      >
                        Cancel
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 font-sans">
                      {/* Left: Invoice Summary Bill */}
                      <div className="md:col-span-5 bg-slate-900/60 p-4 rounded-xl border border-white/5 space-y-4 flex flex-col justify-between">
                        <div className="space-y-3">
                          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold font-mono leading-none">Bill Summary</p>
                          
                          <div className="space-y-1">
                            <h5 className="text-xs font-bold text-white leading-normal">{paymentInvoice.planName}</h5>
                            <p className="text-[10px] text-indigo-400 font-mono font-semibold">REF ID: {paymentInvoice.invoiceId}</p>
                          </div>

                          <div className="border-t border-white/5 pt-3 flex items-center justify-between">
                            <span className="text-xs text-slate-400">Total payable amount:</span>
                            <span className="text-base text-emerald-400 font-mono font-extrabold">{paymentInvoice.amount}</span>
                          </div>
                        </div>

                        <div className="text-[10px] text-slate-500 leading-normal flex items-start gap-1">
                          <Shield className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                          <span>SSL Certified 256-bit encryption active. Your login details, credit details, or payment identities are never cached or exposed.</span>
                        </div>
                      </div>

                      {/* Right: Payment Method Forms */}
                      <form onSubmit={handlePayInvoiceDirectSubmit} className="md:col-span-7 space-y-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Select Payment Gateway Variant</label>
                          <div className="grid grid-cols-2 gap-2">
                            {[
                              { id: 'card' as const, label: 'Credit/Debit Card', icon: CreditCard },
                              { id: 'upi' as const, label: 'UPI / QR Payments', icon: PhoneCall }
                            ].map((meth) => {
                              const Icon = meth.icon;
                              return (
                                <button
                                  type="button"
                                  key={meth.id}
                                  onClick={() => setPaymentMethod(meth.id)}
                                  className={`p-3 rounded-lg border text-xs font-bold flex items-center justify-center space-x-2 cursor-pointer transition-all ${
                                    paymentMethod === meth.id
                                      ? 'border-indigo-500 bg-indigo-600/10 text-white shadow-md shadow-indigo-500/10'
                                      : 'border-white/5 bg-slate-950 hover:bg-slate-900 border-white/10 text-slate-400 hover:text-white'
                                  }`}
                                >
                                  <Icon className="h-4 w-4" />
                                  <span>{meth.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {paymentMethod === 'card' ? (
                          <div className="grid grid-cols-2 gap-3 animate-fadeIn">
                            <div className="col-span-2 space-y-1.5">
                              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Cardholder Name</label>
                              <input 
                                type="text"
                                required
                                placeholder="Soubhagya Behera"
                                value={cardHolder}
                                onChange={(e) => setCardHolder(e.target.value)}
                                className="w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-xs text-white"
                              />
                            </div>

                            <div className="col-span-2 space-y-1.5">
                              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">16-Digit Card Number</label>
                              <input 
                                type="text"
                                required
                                maxLength={19}
                                placeholder="4111 2222 3333 4444"
                                value={cardNumber}
                                onChange={(e) => {
                                  const val = e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
                                  setCardNumber(val);
                                }}
                                className="w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-xs text-white font-mono"
                              />
                            </div>

                            <div className="col-span-1 space-y-1.5">
                              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Expiry MM/YY</label>
                              <input 
                                type="text"
                                required
                                maxLength={5}
                                placeholder="12/28"
                                value={cardExpiry}
                                onChange={(e) => {
                                  let val = e.target.value.replace(/\D/g, '');
                                  if (val.length > 2) {
                                    val = val.substring(0, 2) + '/' + val.substring(2, 4);
                                  }
                                  setCardExpiry(val);
                                }}
                                className="w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-xs text-white font-mono"
                              />
                            </div>

                            <div className="col-span-1 space-y-1.5">
                              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Card CVV</label>
                              <input 
                                type="password"
                                required
                                maxLength={3}
                                placeholder="***"
                                value={cardCvv}
                                onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                                className="w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-xs text-white font-mono"
                              />
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-4 animate-fadeIn">
                            <div className="space-y-1.5">
                              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono font-bold">UPI Virtual Address (VPA)</label>
                              <input 
                                type="text"
                                placeholder="9938983820@paytm"
                                value={upiId}
                                required={paymentMethod === 'upi'}
                                onChange={(e) => setUpiId(e.target.value)}
                                className="w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-xs text-white font-mono"
                              />
                            </div>

                            <div className="p-3 bg-slate-900/60 rounded-xl border border-white/5 flex items-center justify-between gap-3 text-sans">
                              <div className="space-y-0.5">
                                <p className="text-[11px] font-bold text-white uppercase tracking-wider">Fast UPI QR Code Checkout</p>
                                <p className="text-[10px] text-slate-400 leading-normal font-medium">Generate one-click sandbox QR code to clear matching invoice.</p>
                              </div>

                              <div className="h-10 w-10 bg-white rounded-lg flex items-center justify-center font-bold p-1 animate-pulse border border-indigo-400 shadow-lg select-none">
                                <QrCode className="h-8 w-8 text-slate-950" />
                              </div>
                            </div>
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={isProcessingDirectPaid}
                          className="w-full sleek-btn-primary rounded-xl py-2.5 text-xs font-bold text-white transition flex items-center justify-center space-x-1.5 cursor-pointer disabled:opacity-55"
                        >
                          {isProcessingDirectPaid ? (
                            <>
                              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                              <span>Clearing billing ledger...</span>
                            </>
                          ) : (
                            <>
                              <Lock className="h-3.5 w-3.5 mr-1" />
                              <span>Authorize Secure Checkout - {paymentInvoice.amount}</span>
                            </>
                          )}
                        </button>
                      </form>
                    </div>
                  </div>
                )}

                <div className="flex items-center space-x-2 rounded-xl bg-slate-950/60 p-4 border border-white/5 text-[11px] text-slate-400 leading-relaxed">
                  <DollarSign className="h-4.5 w-4.5 text-amber-400 shrink-0" />
                  <span>
                    <strong>Auto-Sync Notice:</strong> All invoices issued inside the host portal matching customer email tags are processed securely on WHMCS databases. Clicking <strong>Sync Payments Status</strong> runs matching ledger updates for live synchronization.
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Interactive Customer Touchpoint & Hotline Desk */}
          <div className={`p-6 mt-8 ${style.roundClass} border ${style.border} ${style.bgGlass} space-y-6`}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-sans text-base font-extrabold text-white flex items-center space-x-2">
                  <Phone className={`h-5 w-5 ${style.primaryText}`} />
                  <span>WHMCS Client Touchpoint Helpline</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Connect instantly with VIP operator services or request instant callback queues on WHMCS databases.
                </p>
              </div>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/15 rounded-full px-2.5 py-1 flex items-center space-x-1 font-mono uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Support Operator Online</span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left: Quick Touch Link Badges */}
              <div className="space-y-3 flex flex-col justify-center">
                {/* Phone Call Link Touchpoint */}
                <a
                  href="tel:9938983820"
                  className="flex items-center justify-between p-4 rounded-xl bg-slate-900/50 hover:bg-slate-900/90 border border-white/5 transition-all group"
                  id="direct-call-badge"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:scale-110 transition-transform font-bold">
                      <Phone className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">Direct Operator Call Desk</p>
                      <p className="text-[10px] text-slate-400 font-mono">Dial: +91 9938983820</p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold uppercase ${style.primaryText} group-hover:translate-x-1 transition-transform flex items-center space-x-1`}>
                    <span>Call Now</span>
                    <ExternalLink className="h-3 w-3" />
                  </span>
                </a>

                {/* WhatsApp Link Touchpoint */}
                <a
                  href="https://wa.me/919938983820?text=Hi!%20I%20need%20assistance%20with%20the%20WHMCS%20Integration."
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-emerald-950/20 hover:bg-emerald-950/45 border border-emerald-500/15 transition-all group"
                  id="whatsapp-chat-badge"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:scale-110 transition-transform flex items-center justify-center">
                      <svg 
                        viewBox="0 0 24 24" 
                        className="h-4.5 w-4.5 fill-current"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.714 1.456h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white font-sans">Lagom WhatsApp Support</p>
                      <p className="text-[10px] text-emerald-400 font-mono font-bold">Chat Live: +91 9938983820</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-400 uppercase group-hover:translate-x-1 transition-transform flex items-center space-x-1 font-sans">
                    <span>WhatsApp</span>
                    <ExternalLink className="h-3 w-3" />
                  </span>
                </a>

                {/* Support Portal Link */}
                <a
                  href="/support"
                  className="flex items-center justify-between p-4 rounded-xl bg-indigo-950/20 hover:bg-indigo-950/45 border border-indigo-500/15 transition-all group"
                  id="support-portal-badge"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:scale-110 transition-transform">
                      <HelpCircle className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white font-sans">Client Area Support Center</p>
                      <p className="text-[10px] text-indigo-400 font-mono font-bold">Open Tickets & View Billing</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-indigo-400 uppercase group-hover:translate-x-1 transition-transform flex items-center space-x-1 font-sans">
                    <span>Helpdesk</span>
                    <ExternalLink className="h-3 w-3" />
                  </span>
                </a>
              </div>

              {/* Right: Interactive Callback Request Form */}
              <form onSubmit={handleCallbackSubmit} className="bg-slate-950/70 p-4 rounded-xl border border-white/5 space-y-3 flex flex-col justify-between" id="callback-request-form">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold tracking-wider uppercase text-amber-400 font-mono flex items-center space-x-1">
                    <Zap className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
                    <span>Request Callback Sync</span>
                  </span>
                  
                  <p className="text-[11px] text-slate-400 leading-normal font-sans">
                    Insert your active phone number below and our WHMCS routing server will map your callback request to a live operator immediately.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-sans">
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9938983820"
                      value={callbackPhone}
                      onChange={(e) => setCallbackPhone(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                    />
                    <select
                      value={callbackDept}
                      onChange={(e) => setCallbackDept(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-slate-1000 bg-slate-900 px-2 py-2 text-xs text-slate-300 focus:outline-none"
                    >
                      <option value="technical">Technical Support</option>
                      <option value="sales">Billing & Pricing</option>
                      <option value="integration">Bridge Expert</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2 font-sans font-bold">
                  <button
                    type="submit"
                    disabled={isCallbackSubmitting}
                    className={`w-full py-2.5 text-center rounded-lg text-xs font-bold uppercase transition-all duration-200 shadow-md cursor-pointer ${style.button}`}
                  >
                    {isCallbackSubmitting ? 'Queueing Call Request...' : 'Trigger Callback Call Request'}
                  </button>
                </div>
              </form>
            </div>

            {/* Live Feedback Success Popover banner */}
            {callbackSuccess && (
              <div className="p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/25 flex items-center space-x-2.5 animate-fadeIn font-sans" id="callback-success-status">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                <span className="text-xs text-emerald-300">
                  Request dispatched! Operator connection is active. See simulated actions inside **API Logger Console**!
                </span>
              </div>
            )}
          </div>

          </div>
        </div>

      </div>
    </div>
  );
}
