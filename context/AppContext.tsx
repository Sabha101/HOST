'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  type: 'hosting' | 'domain' | 'reseller' | 'vps' | 'ssl' | 'email';
  cycle: 'monthly' | 'yearly';
  domainName?: string;
  specs?: string;
}

export interface TicketMessage {
  role: 'user' | 'support';
  text: string;
  time: string;
}

export interface Ticket {
  id: string;
  subject: string;
  department: string;
  status: 'Open' | 'Pending' | 'Resolved';
  priority: 'Low' | 'Medium' | 'High';
  createdAt: string;
  messages: TicketMessage[];
}

export interface ServiceItem {
  id: string;
  name: string;
  type: string;
  status: 'Active' | 'Pending' | 'Suspended';
  price: string;
  billingCycle: string;
  nextDueDate: string;
  domainName?: string;
}

export interface Invoice {
  id: string;
  service: string;
  amount: number;
  dueDate: string;
  status: 'Paid' | 'Unpaid';
}

export interface Review {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  source: 'Trustpilot' | 'Verified';
  date: string;
}

export interface AppUser {
  name: string;
  email: string;
  balance: number;
  affiliateCode: string;
  affiliateEarnings: number;
  affiliateClicks: number;
  affiliateSignups: number;
}

interface AppContextType {
  cart: CartItem[];
  user: AppUser | null;
  tickets: Ticket[];
  services: ServiceItem[];
  invoices: Invoice[];
  reviews: Review[];
  isClientLoaded: boolean;
  addToCart: (item: Omit<CartItem, 'id'>) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  loginUser: (email: string, name?: string) => void;
  logoutUser: () => void;
  registerUser: (email: string, name: string) => void;
  createSupportTicket: (ticket: Omit<Ticket, 'id' | 'createdAt' | 'status' | 'messages'>, initialMsg: string) => void;
  replyToTicket: (id: string, text: string, isUser?: boolean) => void;
  postReview: (review: Omit<Review, 'id' | 'date'>) => void;
  checkoutCart: () => { success: boolean; error?: string };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialReviews: Review[] = [
  {
    id: 'rev-1',
    name: 'Sarah Jenkins',
    role: 'CTO, Finova Tech',
    rating: 5,
    text: 'Moved our entire fleet of 24 High-traffic e-commerce structures to HOSTBABYNA Alpha reseller servers. LiteSpeed caching combined with pure NVMe arrays cut load times by over 62% instantly. True enterprise capability.',
    source: 'Trustpilot',
    date: '2026-05-12'
  },
  {
    id: 'rev-2',
    name: 'Marcus Vance',
    role: 'Digital Agency Founder',
    rating: 5,
    text: 'The White Label WHM access and WHMCS credentials allowed me to configure HostBabyNa WHM and startup my reseller agency in hours. The uptime has been absolutely flawless. Supports 100% of my SLAs.',
    source: 'Trustpilot',
    date: '2026-06-02'
  },
  {
    id: 'rev-4',
    name: 'Ahmad Al-Saeed',
    role: 'Lead Cloud Architect',
    rating: 5,
    text: 'Imunify360 alone saved us thousands in potential firewall security costs. Absolute zero malware compromises in over a year. Perfect reliability and extremely knowledgeable 24/7 hosting tech support.',
    source: 'Verified',
    date: '2026-06-11'
  }
];

const initialTickets: Ticket[] = [
  {
    id: 'TKT-7482',
    subject: 'Requesting cPanel account migration from Namecheap',
    department: 'Migrations Team',
    status: 'Resolved',
    priority: 'Medium',
    createdAt: '2026-06-15 14:32',
    messages: [
      { role: 'user', text: 'Hi, I purchased the HostBabyNa Pro Shared Hosting plan and want to migrate 3 websites including database backups from Namecheap cPanel.', time: '2026-06-15 14:32' },
      { role: 'support', text: 'Hello! Welcome to HOSTBABYNA.COM. Our migration specialists have successfully scheduled and moved your accounts with complete Zero-Downtime. All databases, files, and email settings are perfectly intact. Please update your nameservers to: ns1.hostbabyna.com / ns2.hostbabyna.com.', time: '2026-06-15 15:10' }
    ]
  }
];

const initialServices: ServiceItem[] = [
  {
    id: 'SRV-1025',
    name: 'Business Pro Shared Cloud Hosting',
    type: 'hosting',
    status: 'Active',
    price: '$12.99 / mo',
    billingCycle: 'Monthly',
    nextDueDate: '2026-07-15',
    domainName: 'startupgrowth.co'
  }
];

const initialInvoices: Invoice[] = [
  {
    id: 'INV-4927',
    service: 'Business Pro Shared Cloud Hosting (Invoice #SRV-1025)',
    amount: 12.99,
    dueDate: '2026-06-15',
    status: 'Paid'
  }
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<AppUser | null>(null);
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);
  const [services, setServices] = useState<ServiceItem[]>(initialServices);
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [isClientLoaded, setIsClientLoaded] = useState(false);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('hbn_cart');
      const storedUser = localStorage.getItem('hbn_user');
      const storedTickets = localStorage.getItem('hbn_tickets');
      const storedServices = localStorage.getItem('hbn_services');
      const storedInvoices = localStorage.getItem('hbn_invoices');
      const storedReviews = localStorage.getItem('hbn_reviews');

      setTimeout(() => {
        if (storedCart) setCart(JSON.parse(storedCart));
        if (storedUser) setUser(JSON.parse(storedUser));
        if (storedTickets) setTickets(JSON.parse(storedTickets));
        if (storedServices) setServices(JSON.parse(storedServices));
        if (storedInvoices) setInvoices(JSON.parse(storedInvoices));
        if (storedReviews) setReviews(JSON.parse(storedReviews));
        setIsClientLoaded(true);
      }, 0);
    } catch (e) {
      console.error('Error hydrating localStorage', e);
      setTimeout(() => {
        setIsClientLoaded(true);
      }, 0);
    }
  }, []);

  // Update localStorage on state change
  useEffect(() => {
    if (!isClientLoaded) return;
    localStorage.setItem('hbn_cart', JSON.stringify(cart));
  }, [cart, isClientLoaded]);

  useEffect(() => {
    if (!isClientLoaded) return;
    if (user) {
      localStorage.setItem('hbn_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('hbn_user');
    }
  }, [user, isClientLoaded]);

  useEffect(() => {
    if (!isClientLoaded) return;
    localStorage.setItem('hbn_tickets', JSON.stringify(tickets));
  }, [tickets, isClientLoaded]);

  useEffect(() => {
    if (!isClientLoaded) return;
    localStorage.setItem('hbn_services', JSON.stringify(services));
  }, [services, isClientLoaded]);

  useEffect(() => {
    if (!isClientLoaded) return;
    localStorage.setItem('hbn_invoices', JSON.stringify(invoices));
  }, [invoices, isClientLoaded]);

  useEffect(() => {
    if (!isClientLoaded) return;
    localStorage.setItem('hbn_reviews', JSON.stringify(reviews));
  }, [reviews, isClientLoaded]);

  // Actions
  const addToCart = (item: Omit<CartItem, 'id'>) => {
    const newItem: CartItem = {
      ...item,
      id: `cart-${Date.now()}-${Math.floor(Math.random() * 1000)}`
    };
    setCart((prev) => [...prev, newItem]);
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const loginUser = (email: string, name?: string) => {
    const mockUser: AppUser = {
      name: name || email.split('@')[0],
      email: email,
      balance: 100.00, // Initial seed balance
      affiliateCode: `HBN-${Math.floor(100000 + Math.random() * 900000)}`,
      affiliateEarnings: 25.00,
      affiliateClicks: 142,
      affiliateSignups: 4
    };
    setUser(mockUser);
  };

  const registerUser = (email: string, name: string) => {
    loginUser(email, name);
  };

  const logoutUser = () => {
    setUser(null);
  };

  const createSupportTicket = (ticket: Omit<Ticket, 'id' | 'createdAt' | 'status' | 'messages'>, initialMsg: string) => {
    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 16);
    const newId = `TKT-${Math.floor(1000 + Math.random() * 9000)}`;
    const newTicket: Ticket = {
      ...ticket,
      id: newId,
      status: 'Open',
      createdAt: timestamp,
      messages: [
        { role: 'user', text: initialMsg, time: timestamp }
      ]
    };
    setTickets((prev) => [newTicket, ...prev]);

    // System automatic response trigger
    setTimeout(() => {
      const respTimestamp = new Date().toISOString().replace('T', ' ').substring(0, 16);
      setTickets((prevTickets) =>
        prevTickets.map((t) => {
          if (t.id === newId) {
            return {
              ...t,
              status: 'Pending',
              messages: [
                ...t.messages,
                {
                  role: 'support',
                  text: `Dear ${user ? user.name : 'Client'}, thank you for opening. Our HostBabyNa support team has received your ticket regarding "${ticket.subject}". A senior representative in "${ticket.department}" is actively investigating your hosting platform details and will respond in shortly.`,
                  time: respTimestamp
                }
              ]
            };
          }
          return t;
        })
      );
    }, 4000);
  };

  const replyToTicket = (id: string, text: string, isUser = true) => {
    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 16);
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const updatedMessages = [
            ...t.messages,
            { role: isUser ? 'user' : 'support' as 'user' | 'support', text, time: timestamp }
          ];

          let nextStatus: 'Open' | 'Pending' | 'Resolved' = t.status;
          if (isUser) {
            nextStatus = 'Open';
            // Simulated support tech replying back after 6 seconds
            setTimeout(() => {
              const techReplyTimestamp = new Date().toISOString().replace('T', ' ').substring(0, 16);
              setTickets((currentTickets) =>
                currentTickets.map((currentT) => {
                  if (currentT.id === id) {
                    return {
                      ...currentT,
                      status: 'Pending',
                      messages: [
                        ...currentT.messages,
                        {
                          role: 'support',
                          text: `Hi! Thank you for the update. We have logged this context directly into your server daemon configuration. Let us know if you require anything else.`,
                          time: techReplyTimestamp
                        }
                      ]
                    };
                  }
                  return currentT;
                })
              );
            }, 6000);
          }

          return {
            ...t,
            status: nextStatus,
            messages: updatedMessages
          };
        }
        return t;
      })
    );
  };

  const postReview = (review: Omit<Review, 'id' | 'date'>) => {
    const dateStr = new Date().toISOString().split('T')[0];
    const newId = `rev-${Date.now()}`;
    const newReview: Review = {
      ...review,
      id: newId,
      date: dateStr
    };
    setReviews((prev) => [newReview, ...prev]);
  };

  const checkoutCart = () => {
    if (cart.length === 0) {
      return { success: false, error: 'Your cart is completely empty.' };
    }

    // Must be logged in
    if (!user) {
      return { success: false, error: 'Please login or register to complete checkout.' };
    }

    const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);

    // If balance and transactions
    const paymentId = `INV-${Math.floor(1000 + Math.random() * 9000)}`;

    // Add services
    const newServices: ServiceItem[] = cart.map((item, idx) => ({
      id: `SRV-${Math.floor(2000 + Math.random() * 8000)}-${idx}`,
      name: item.name,
      type: item.type,
      status: 'Active',
      price: `$${item.price.toFixed(2)} / ${item.cycle === 'monthly' ? 'mo' : 'yr'}`,
      billingCycle: item.cycle === 'monthly' ? 'Monthly' : 'Annually',
      nextDueDate: item.cycle === 'monthly' ? '2026-07-17' : '2027-06-17',
      domainName: item.domainName || `${item.type}-site-${Math.floor(100 + Math.random() * 900)}.com`
    }));

    const newInvoice: Invoice = {
      id: paymentId,
      service: cart.map((i) => i.name).join(', '),
      amount: totalAmount,
      dueDate: new Date().toISOString().split('T')[0],
      status: 'Paid'
    };

    setServices((prev) => [...newServices, ...prev]);
    setInvoices((prev) => [newInvoice, ...prev]);
    setCart([]);

    return { success: true };
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        user,
        tickets,
        services,
        invoices,
        reviews,
        isClientLoaded,
        addToCart,
        removeFromCart,
        clearCart,
        loginUser,
        logoutUser,
        registerUser,
        createSupportTicket,
        replyToTicket,
        postReview,
        checkoutCart
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
