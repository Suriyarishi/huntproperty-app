// MarketplaceScreen.tsx — Module 8: Society Marketplace (2026 High-Fidelity UI/UX)
// 8.1 Society Buy & Sell, 8.2 Internal Rent & Flatmate Finder, 8.3 My Active Listings
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  Key,
  Package,
  Tag,
  MessageCircle,
  Plus,
  CheckCircle2,
  ShieldCheck,
  Search,
  Filter,
  Check,
  X,
  Send,
  Camera,
  Image,
  Sparkles,
  Phone,
  Home,
  User,
  Trash2
} from 'lucide-react';
import { HoodStatusBar } from '../design-system/HoodStatusBar';
import { HoodHeader } from '../design-system/HoodHeader';
import { HoodBottomNav } from '../design-system/HoodBottomNav';
import { triggerHaptic } from '../design-system/HoodTokens';

interface MarketplaceItem {
  id: string;
  title: string;
  price: string;
  seller: string;
  sellerUnit: string;
  time: string;
  condition: string;
  category: string;
  image: string;
  views: number;
}

interface RentalItem {
  id: string;
  title: string;
  rent: string;
  deposit: string;
  meta: string;
  tags: string[];
  contact: string;
  unit: string;
}

const TOOLS = [
  { id: 'buysell', num: '8.1', title: 'Buy & Sell', subtitle: 'Resident items', icon: ShoppingBag, color: '#00C058', bg: '#E8F8EE', badge: '14 Items' },
  { id: 'rentals', num: '8.2', title: 'Internal Rent', subtitle: 'Flats & parking', icon: Key, color: '#2563EB', bg: '#EFF6FF', badge: '0 Broker' },
  { id: 'mylistings', num: '8.3', title: 'My Posts', subtitle: 'Active listings', icon: Package, color: '#7C3AED', bg: '#F5F3FF', badge: '1 Live' },
];

export const MarketplaceScreen: React.FC = () => {
  const [activeTool, setActiveTool] = useState('buysell');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Post Item Modal State
  const [showPostModal, setShowPostModal] = useState(false);
  const [postTitle, setPostTitle] = useState('');
  const [postPrice, setPostPrice] = useState('');
  const [postCategory, setPostCategory] = useState('Furniture');
  const [postCondition, setPostCondition] = useState('Like New');

  // Chat with Seller Drawer Modal
  const [activeChatSeller, setActiveChatSeller] = useState<{ title: string; seller: string; price: string } | null>(null);
  const [chatMessageText, setChatMessageText] = useState('');
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'seller'; text: string; time: string }[]>([
    { sender: 'seller', text: 'Hi! Yes, the study desk is in mint condition. Available for pickup from Tower B.', time: '10:15 AM' }
  ]);

  // Master Items Data
  const [items, setItems] = useState<MarketplaceItem[]>([
    {
      id: '1',
      title: 'Solid Sheesham Study Desk + Ergonomic Chair',
      price: '₹4,500',
      seller: 'Ananya Sharma',
      sellerUnit: 'Tower B · 201',
      time: 'Today',
      condition: 'Like New',
      category: 'Furniture',
      image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=400&h=300&q=80',
      views: 34
    },
    {
      id: '2',
      title: 'Decathlon Rockrider 26T 21-Speed Cycle',
      price: '₹7,200',
      seller: 'Karthik R.',
      sellerUnit: 'Tower A · 504',
      time: 'Yesterday',
      condition: 'Gently Used',
      category: 'Sports',
      image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=400&h=300&q=80',
      views: 52
    },
    {
      id: '3',
      title: 'Philips Digital Air Fryer 4.1L (Under Warranty)',
      price: '₹3,800',
      seller: 'Pooja Mehta',
      sellerUnit: 'Tower C · 102',
      time: '2 days ago',
      condition: 'Box Packed',
      category: 'Appliances',
      image: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=400&h=300&q=80',
      views: 28
    },
    {
      id: '4',
      title: 'Solid Wood Baby Crib with Spring Mattress',
      price: '₹5,000',
      seller: 'Neha Joshi',
      sellerUnit: 'Tower B · 802',
      time: '3 days ago',
      condition: 'Clean',
      category: 'Kids',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=400&h=300&q=80',
      views: 19
    },
  ]);

  const RENTALS: RentalItem[] = [
    { id: '1', title: '3BHK Luxury Semi-Furnished Flat', rent: '₹42,000/mo', deposit: '₹1.5 Lakh', meta: 'Tower A · Floor 12 · 1,750 sqft', tags: ['Family Preferred', 'Available Dec 1'], contact: 'Dr. Suresh Nair', unit: 'A-1204' },
    { id: '2', title: 'Covered Basement Car Parking Bay P1', rent: '₹2,500/mo', deposit: 'Nil', meta: 'Basement 1 · Near Lift 3', tags: ['Car Parking', 'Immediate'], contact: 'Vikas Gupta', unit: 'B-601' },
    { id: '3', title: 'Female Flatmate for Master Bedroom', rent: '₹16,500/mo', deposit: '₹40,000', meta: 'Tower C · 1404 · High Speed WiFi', tags: ['Working Professional', 'Cook Available'], contact: 'Rhea Mathur', unit: 'C-1404' },
  ];

  const showToast = (msg: string) => {
    triggerHaptic('light'); // 15ms tactile tap
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postTitle.trim() || !postPrice.trim()) return;

    triggerHaptic('success');
    const newItem: MarketplaceItem = {
      id: Date.now().toString(),
      title: postTitle.trim(),
      price: `₹${postPrice.replace(/[^0-9]/g, '')}`,
      seller: 'Vinay (You)',
      sellerUnit: 'Tower B · 402',
      time: 'Just now',
      condition: postCondition,
      category: postCategory,
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&h=300&q=80',
      views: 1
    };

    setItems([newItem, ...items]);
    setShowPostModal(false);
    setPostTitle('');
    setPostPrice('');
    showToast('Your item is published to the society marketplace!');
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessageText.trim()) return;

    setChatMessages([
      ...chatMessages,
      { sender: 'user', text: chatMessageText.trim(), time: 'Just now' }
    ]);
    setChatMessageText('');

    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        { sender: 'seller', text: 'Sounds good! You can come by after 6:00 PM today.', time: 'Just now' }
      ]);
    }, 1200);
  };

  const filteredItems = items
    .filter(it => categoryFilter === 'All' || it.category === categoryFilter)
    .filter(it => searchQuery === '' || it.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="flex flex-col h-full bg-[#F4FAF8] select-none overflow-hidden relative font-sans">
      <HoodStatusBar />

      <HoodHeader
        title="Society Marketplace"
        subtitle="Resident Bazaar & Zero-Brokerage Rentals"
        backRoute="/hunthood"
      />

      {/* 3-Tool Selector Grid (Zero Horizontal Scroll) */}
      <div className="px-4 pt-3 pb-2 shrink-0 bg-white border-b border-emerald-100/60 shadow-2xs">
        <div className="grid grid-cols-3 gap-2">
          {TOOLS.map((tool) => {
            const isSelected = activeTool === tool.id;
            return (
              <button
                key={tool.id}
                onClick={() => {
                  triggerHaptic('selection');
                  setActiveTool(tool.id);
                }}
                className={`p-2.5 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between group ${
                  isSelected
                    ? 'bg-white border-[#00C058] shadow-xs ring-2 ring-[#00C058]/20'
                    : 'bg-slate-50/70 hover:bg-white border-slate-100 hover:border-slate-200'
                }`}
                style={{ height: '76px' }}
              >
                <div className="flex items-center justify-between w-full">
                  <div
                    className="w-7 h-7 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105"
                    style={{ background: tool.bg, color: tool.color }}
                  >
                    <tool.icon size={15} strokeWidth={2.4} />
                  </div>
                  <span className={`text-[8px] font-black px-1.5 py-0.2 rounded-md ${
                    isSelected ? 'bg-[#00C058] text-white' : 'bg-slate-200/70 text-slate-600'
                  }`}>
                    {tool.badge}
                  </span>
                </div>

                <div>
                  <h4 className="text-[11px] font-black text-slate-900 leading-tight">
                    {tool.title}
                  </h4>
                  <p className="text-[9px] text-slate-400 font-medium truncate mt-0.5">
                    {tool.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-4 pb-28" style={{ scrollbarWidth: 'none' }}>
        
        {/* ============================================================ */}
        {/* 8.1 BUY & SELL BAZAAR                                        */}
        {/* ============================================================ */}
        {activeTool === 'buysell' && (
          <div className="space-y-3.5">
            {/* Search & Post Action Bar */}
            <div className="flex items-center gap-2">
              <div className="flex-1 h-10 px-3 bg-white border border-slate-200 rounded-2xl flex items-center gap-2 shadow-2xs">
                <Search size={15} className="text-slate-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Search desk, cycle, air fryer..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>

              <button
                onClick={() => setShowPostModal(true)}
                className="h-10 px-3.5 bg-gradient-to-r from-[#00C058] to-[#009643] text-white font-black text-xs rounded-2xl shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-95 shrink-0"
              >
                <Plus size={15} />
                <span>+ Post</span>
              </button>
            </div>

            {/* Category Filter Chips */}
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-0.5" style={{ scrollbarWidth: 'none' }}>
              {['All', 'Furniture', 'Sports', 'Appliances', 'Kids'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
                    categoryFilter === cat
                      ? 'bg-slate-900 text-white shadow-2xs'
                      : 'bg-white text-slate-600 border border-slate-100 hover:border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Product Cards Grid (2-Column Modern Bento) */}
            <div className="grid grid-cols-2 gap-3">
              {filteredItems.map(item => (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xs flex flex-col justify-between hover:border-emerald-100 transition-all"
                >
                  <div>
                    {/* Item Image */}
                    <div className="relative h-28 w-full overflow-hidden bg-slate-100">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2">
                        <span className="text-[9px] font-black uppercase text-emerald-800 bg-emerald-100/90 backdrop-blur-xs px-2 py-0.5 rounded-full shadow-2xs">
                          {item.condition}
                        </span>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="p-3 space-y-1">
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span>{item.category}</span>
                        <span>{item.time}</span>
                      </div>
                      
                      <h5 className="text-xs font-black text-slate-900 line-clamp-2 leading-snug">
                        {item.title}
                      </h5>

                      <div className="pt-1">
                        <div className="font-mono font-black text-sm text-slate-900">{item.price}</div>
                        <p className="text-[10px] text-slate-400 truncate">{item.seller} · {item.sellerUnit}</p>
                      </div>
                    </div>
                  </div>

                  {/* 1-Tap Resident Chat CTA */}
                  <div className="p-3 pt-0">
                    <button
                      onClick={() => setActiveChatSeller({ title: item.title, seller: item.seller, price: item.price })}
                      className="w-full h-8 bg-slate-900 hover:bg-black text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 shadow-2xs"
                    >
                      <MessageCircle size={13} />
                      <span>Chat with Neighbor</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* 8.2 INTERNAL RENTALS & FLATMATE FINDER                       */}
        {/* ============================================================ */}
        {activeTool === 'rentals' && (
          <div className="space-y-3.5">
            {/* Direct Society Banner */}
            <div className="bg-blue-50/70 border border-blue-100 rounded-3xl p-4 flex items-center justify-between">
              <div>
                <span className="text-[9px] font-black uppercase tracking-wider bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">
                  Internal Resident Hub
                </span>
                <h5 className="text-xs font-black text-blue-950 mt-1">Zero-Brokerage Society Rentals</h5>
                <p className="text-[10px] text-blue-700 mt-0.5">Direct connection between verified owners & tenants</p>
              </div>
              <button
                onClick={() => showToast('Rental listing form simulation opened')}
                className="h-8 px-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black text-xs rounded-xl shadow-xs cursor-pointer shrink-0"
              >
                + List Flat
              </button>
            </div>

            <div className="space-y-3">
              {RENTALS.map(r => (
                <div key={r.id} className="bg-white rounded-3xl border border-slate-100 p-4 shadow-xs space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h5 className="text-xs font-black text-slate-900">{r.title}</h5>
                      <p className="text-[11px] text-slate-500 mt-0.5">{r.meta}</p>
                    </div>

                    <div className="text-right">
                      <div className="font-mono font-black text-sm text-[#00C058]">{r.rent}</div>
                      <span className="text-[10px] text-slate-400 block mt-0.5">Dep: {r.deposit}</span>
                    </div>
                  </div>

                  <div className="flex gap-1.5 flex-wrap">
                    {r.tags.map(t => (
                      <span key={t} className="text-[9px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500">
                      Owner: <strong className="text-slate-800">{r.contact} ({r.unit})</strong>
                    </span>
                    <button
                      onClick={() => setActiveChatSeller({ title: r.title, seller: r.contact, price: r.rent })}
                      className="h-8 px-3.5 bg-slate-900 hover:bg-black text-white font-bold text-xs rounded-xl active:scale-95 cursor-pointer shadow-2xs flex items-center gap-1.5"
                    >
                      <MessageCircle size={13} />
                      <span>Contact</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* 8.3 MY ACTIVE LISTINGS                                       */}
        {/* ============================================================ */}
        {activeTool === 'mylistings' && (
          <div className="space-y-3.5">
            <div className="bg-white rounded-3xl border border-slate-100 p-4 shadow-xs space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[9px] font-black uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                    Active on Bazaar
                  </span>
                  <h5 className="text-xs font-black text-slate-900 mt-1.5">
                    Solid Sheesham Study Desk + Ergonomic Chair
                  </h5>
                  <div className="font-mono font-black text-sm text-slate-900 mt-0.5">₹4,500</div>
                </div>
                <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
                  3 Inquiries
                </span>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] text-slate-400">Listed 2 days ago · 34 Views</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => showToast('Listing marked as Sold! Congratulations.')}
                    className="px-3 h-8 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl cursor-pointer"
                  >
                    Mark Sold
                  </button>
                  <button
                    onClick={() => showToast('Edit listing drawer opened')}
                    className="px-3 h-8 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-black cursor-pointer shadow-2xs"
                  >
                    Edit
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ============================================================ */}
      {/* POST LISTING MODAL                                           */}
      {/* ============================================================ */}
      <AnimatePresence>
        {showPostModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPostModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 space-y-4 max-w-sm w-full relative z-10 shadow-2xl border border-slate-100"
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <ShoppingBag size={18} className="text-[#00C058]" />
                  <h4 className="text-sm font-black text-slate-900">Post Item on Society Bazaar</h4>
                </div>
                <button
                  onClick={() => setShowPostModal(false)}
                  className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleCreatePost} className="space-y-3">
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">Item Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Wooden Dining Table 4 Seater"
                    value={postTitle}
                    onChange={e => setPostTitle(e.target.value)}
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">Price (₹) *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 3500"
                      value={postPrice}
                      onChange={e => setPostPrice(e.target.value)}
                      className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-mono focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">Category</label>
                    <select
                      value={postCategory}
                      onChange={e => setPostCategory(e.target.value)}
                      className="w-full h-10 px-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
                    >
                      <option>Furniture</option>
                      <option>Sports</option>
                      <option>Appliances</option>
                      <option>Kids</option>
                      <option>Electronics</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">Condition</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Like New', 'Gently Used', 'Box Packed'].map(cond => (
                      <button
                        key={cond}
                        type="button"
                        onClick={() => setPostCondition(cond)}
                        className={`p-2 rounded-xl border text-[11px] font-bold transition-all cursor-pointer ${
                          postCondition === cond
                            ? 'border-[#00C058] bg-emerald-50 text-emerald-950'
                            : 'border-slate-100 bg-slate-50 text-slate-600'
                        }`}
                      >
                        {cond}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Photo Simulation */}
                <div className="border border-dashed border-slate-300 rounded-2xl p-3 text-center bg-slate-50 cursor-pointer">
                  <div className="flex items-center justify-center gap-1.5 text-slate-500 text-xs font-bold">
                    <Camera size={15} />
                    <span>Upload Product Photo</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full h-11 bg-gradient-to-r from-[#00C058] to-[#009643] text-white font-black text-xs rounded-xl shadow-xs cursor-pointer hover:brightness-105 active:scale-98"
                  >
                    Publish to Society
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ============================================================ */}
      {/* RESIDENT CHAT DRAWER MODAL                                   */}
      {/* ============================================================ */}
      <AnimatePresence>
        {activeChatSeller && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveChatSeller(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-5 space-y-3.5 max-w-sm w-full relative z-10 shadow-2xl border border-slate-100 flex flex-col h-[420px]"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 shrink-0">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-emerald-100 text-[#00C058] font-bold text-xs flex items-center justify-center">
                    {activeChatSeller.seller.slice(0, 1)}
                  </div>
                  <div>
                    <h5 className="text-xs font-black text-slate-900">{activeChatSeller.seller}</h5>
                    <p className="text-[10px] text-slate-400">{activeChatSeller.title} · {activeChatSeller.price}</p>
                  </div>
                </div>
                <button onClick={() => setActiveChatSeller(null)} className="p-1 text-slate-400 hover:text-slate-700">
                  <X size={18} />
                </button>
              </div>

              {/* Chat Thread */}
              <div className="flex-1 overflow-y-auto space-y-2 p-1" style={{ scrollbarWidth: 'none' }}>
                {chatMessages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-2.5 rounded-2xl text-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-[#00C058] text-white rounded-br-xs'
                          : 'bg-slate-100 text-slate-900 rounded-bl-xs'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[9px] text-slate-400 mt-0.5 px-1">{msg.time}</span>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <form onSubmit={handleSendMessage} className="flex gap-2 pt-2 border-t border-slate-100 shrink-0">
                <input
                  type="text"
                  placeholder="Type your message..."
                  value={chatMessageText}
                  onChange={e => setChatMessageText(e.target.value)}
                  className="flex-1 h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="submit"
                  disabled={!chatMessageText.trim()}
                  className="w-10 h-10 bg-[#00C058] hover:bg-[#009643] disabled:opacity-40 text-white rounded-xl flex items-center justify-center cursor-pointer shadow-xs"
                >
                  <Send size={15} />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-24 left-4 right-4 z-50 bg-slate-900 text-white text-xs font-bold py-3 px-4 rounded-2xl shadow-xl flex items-center justify-between border border-slate-700"
          >
            <span>{toastMessage}</span>
            <button onClick={() => setToastMessage(null)} className="text-slate-400 hover:text-white ml-2">
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <HoodBottomNav />
    </div>
  );
};
