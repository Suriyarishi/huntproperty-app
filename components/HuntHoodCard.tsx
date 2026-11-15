import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  CreditCard,
  Wrench,
  Sparkles,
  Megaphone,
  AlertTriangle,
  Car,
  ShoppingBag,
  ChevronRight,
  QrCode,
  Truck,
  PhoneCall,
  CheckCircle2,
  Clock,
  ArrowRight,
  Plus,
  ArrowUpRight,
  Unlock,
  Baby,
  Edit3
} from 'lucide-react';

interface HuntHoodCardProps {
  onQuickAction?: (action: string) => void;
}

export const HuntHoodCard: React.FC<HuntHoodCardProps> = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'visitors' | 'bills' | 'society' | 'allModules'>('visitors');
  const [isPaid, setIsPaid] = useState(false);
  const [kidExitAllowed, setKidExitAllowed] = useState(false);

  const allModules = [
    { id: 'gate', num: '1', label: 'Gate & Security', icon: ShieldCheck, bg: 'bg-[#2FED9A] text-gray-900', badge: 'Live Gate', route: '/hunthood/gate' },
    { id: 'payments', num: '2', label: 'Society Bills', icon: CreditCard, bg: 'bg-[#00AEEF] text-white', badge: '₹3,072 Due', route: '/hunthood/payments' },
    { id: 'helpdesk', num: '3', label: 'Helpdesk', icon: Wrench, bg: 'bg-amber-500 text-white', badge: '1 Active', route: '/hunthood/helpdesk' },
    { id: 'amenities', num: '4', label: 'Amenities', icon: Sparkles, bg: 'bg-indigo-500 text-white', badge: 'Pool Open', route: '/hunthood/amenities' },
    { id: 'community', num: '5', label: 'Notices', icon: Megaphone, bg: 'bg-purple-500 text-white', badge: 'AGM Circular', route: '/hunthood/community' },
    { id: 'sos', num: '6', label: 'SOS Panic', icon: AlertTriangle, bg: 'bg-[#FF4E4E] text-white', badge: '24x7 Alarm', route: '/hunthood/sos' },
    { id: 'vehicles', num: '7', label: 'Parking', icon: Car, bg: 'bg-cyan-500 text-white', badge: 'Slot G-003', route: '/hunthood/vehicles' },
    { id: 'marketplace', num: '8', label: 'Bazaar', icon: ShoppingBag, bg: 'bg-emerald-600 text-white', badge: '14 Items', route: '/hunthood/marketplace' }
  ];

  return (
    <div className="w-full bg-white rounded-[32px] p-4.5 shadow-xl shadow-black/5 border border-gray-100 relative overflow-hidden font-sans select-none">
      
      {/* Subtle Mint Glow */}
      <div className="absolute top-0 right-0 w-36 h-36 bg-[#2FED9A]/15 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 space-y-3.5">
        
        {/* Top Header Strip: Flat Selector & Brand Badge */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl bg-[#2FED9A] flex items-center justify-center text-gray-900 font-black shadow-xs">
              <ShieldCheck size={20} strokeWidth={2.5} />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-black uppercase tracking-wider text-gray-900">
                  HuntHood · Society
                </span>
                <span className="w-2 h-2 rounded-full bg-[#2FED9A] animate-pulse" />
              </div>
              <p className="text-xs font-black text-gray-900 leading-tight">
                Greenfield Heights · ER-10-G003
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate('/hunthood')}
            className="flex items-center gap-1 text-[11px] font-black text-gray-900 bg-gray-50 hover:bg-[#2FED9A]/30 px-3 py-1.5 rounded-xl border border-gray-100 transition-all active:scale-95 cursor-pointer"
          >
            <span>Open Hood</span>
            <ChevronRight size={13} />
          </button>
        </div>

        {/* 4 Signature Tabs (NoBrokerHood Style) */}
        <div className="grid grid-cols-4 gap-1 bg-gray-50/80 p-1 rounded-2xl border border-gray-100/60">
          {[
            { id: 'visitors', label: 'Visitors', icon: '🏠' },
            { id: 'bills', label: 'My Bills', icon: '💳' },
            { id: 'society', label: 'Society', icon: '🏢' },
            { id: 'allModules', label: '8 Modules', icon: '⚡' }
          ].map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex flex-col items-center gap-0.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white text-gray-900 font-black shadow-xs border border-gray-100'
                    : 'text-gray-500 font-bold hover:text-gray-900'
                }`}
              >
                <span className="text-base">{tab.icon}</span>
                <span className="text-[10px]">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Visitors View (Horizontal Circle Avatars) */}
        {activeTab === 'visitors' && (
          <div className="flex items-center justify-between gap-2 px-1 pt-0.5">
            {/* Pre-Approve Button */}
            <button
              onClick={() => navigate('/hunthood?tab=guests')}
              className="flex flex-col items-center gap-1 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-emerald-50 border-2 border-dashed border-[#2FED9A] flex items-center justify-center text-gray-900 group-hover:scale-105 transition-transform">
                <div className="w-6 h-6 rounded-full bg-[#2FED9A] flex items-center justify-center">
                  <Plus size={14} strokeWidth={3} />
                </div>
              </div>
              <span className="text-[10px] font-black text-gray-900">Pre-Approve</span>
            </button>

            {/* Zepto */}
            <button
              onClick={() => navigate('/hunthood')}
              className="flex flex-col items-center gap-1 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full p-0.5 bg-gradient-to-tr from-yellow-400 to-orange-500 shadow-xs group-hover:scale-105 transition-transform">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
                  alt="Zepto"
                  className="w-full h-full rounded-full object-cover border-2 border-white"
                />
              </div>
              <span className="text-[10px] font-bold text-gray-800">Zepto</span>
            </button>

            {/* Vikash */}
            <button
              onClick={() => navigate('/hunthood')}
              className="flex flex-col items-center gap-1 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full p-0.5 bg-gradient-to-tr from-blue-400 to-indigo-500 shadow-xs group-hover:scale-105 transition-transform">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
                  alt="Vikash"
                  className="w-full h-full rounded-full object-cover border-2 border-white"
                />
              </div>
              <span className="text-[10px] font-bold text-gray-800">Vikash ...</span>
            </button>

            {/* View All */}
            <button
              onClick={() => navigate('/hunthood')}
              className="flex flex-col items-center gap-1 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-cyan-50 border border-cyan-100 flex items-center justify-center text-[#00AEEF] shadow-xs group-hover:scale-105 transition-transform">
                <ArrowUpRight size={18} strokeWidth={2.5} />
              </div>
              <span className="text-[10px] font-black text-gray-900">View All</span>
            </button>
          </div>
        )}

        {/* Tab 2: My Bills */}
        {activeTab === 'bills' && (
          <div className="bg-gray-50/80 p-3 rounded-2xl flex items-center justify-between text-xs">
            <div>
              <span className="text-[9px] font-bold text-gray-400 uppercase">Maintenance Bill</span>
              <p className="font-mono font-black text-sm text-gray-900 leading-tight">₹3,072.00</p>
            </div>
            <button
              onClick={() => navigate('/hunthood?module=payments')}
              className="px-3.5 py-1.5 bg-[#2FED9A] text-gray-900 rounded-xl font-black text-xs shadow-xs hover:bg-[#25d487] cursor-pointer"
            >
              Pay Now
            </button>
          </div>
        )}

        {/* Tab 3: Society */}
        {activeTab === 'society' && (
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <button onClick={() => navigate('/hunthood?module=amenities')} className="p-2 bg-gray-50 rounded-xl font-bold text-gray-800 cursor-pointer">
              <span className="text-base block mb-0.5">🏊</span> Amenities
            </button>
            <button onClick={() => navigate('/hunthood?module=community')} className="p-2 bg-gray-50 rounded-xl font-bold text-gray-800 cursor-pointer">
              <span className="text-base block mb-0.5">📢</span> Notices
            </button>
            <button onClick={() => navigate('/hunthood?module=helpdesk')} className="p-2 bg-gray-50 rounded-xl font-bold text-gray-800 cursor-pointer">
              <span className="text-base block mb-0.5">🛠️</span> Helpdesk
            </button>
          </div>
        )}

        {/* Tab 4: All 8 Modules Grid */}
        {activeTab === 'allModules' && (
          <div className="grid grid-cols-4 gap-2">
            {allModules.map(m => (
              <button
                key={m.id}
                onClick={() => navigate(m.route || `/hunthood/${m.id}`)}
                className="p-2 bg-gray-50 hover:bg-white rounded-xl border border-gray-100 flex flex-col items-center gap-1 text-center transition-all cursor-pointer"
              >
                <div className={`w-7 h-7 rounded-lg ${m.bg} flex items-center justify-center shadow-xs`}>
                  <m.icon size={14} />
                </div>
                <span className="text-[9px] font-bold text-gray-800 truncate w-full">{m.label}</span>
              </button>
            ))}
          </div>
        )}

        {/* Due Bill Reminder Pill Card (Exact Replica from NoBrokerHood Screenshot) */}
        <div className="bg-gray-50/70 rounded-2xl p-2.5 px-3 border border-gray-100 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-white border border-gray-200/60 flex items-center justify-center text-gray-700 shadow-2xs">
              <Wrench size={13} />
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-mono font-black text-gray-900 text-xs">
                {isPaid ? '₹0.00' : '₹3,072'}
              </span>
              <span className="text-gray-300">|</span>
              <span className="font-bold text-gray-600 text-[11px]">Maintenance Bill</span>
              <span className={`text-[8px] font-black uppercase px-1.5 py-0.2 rounded ${
                isPaid ? 'bg-emerald-100 text-emerald-800' : 'bg-teal-700 text-white'
              }`}>
                {isPaid ? 'PAID' : 'DUE'}
              </span>
            </div>
          </div>

          <button
            onClick={() => navigate('/hunthood/payments')}
            className="text-[11px] font-black text-[#00AEEF] hover:underline flex items-center gap-0.5 cursor-pointer"
          >
            <span>{isPaid ? 'View' : 'Pay Now'}</span>
            <ChevronRight size={13} />
          </button>
        </div>

        {/* "Your actions" Strip */}
        <div>
          <div className="flex items-center justify-between mb-2 px-0.5">
            <div className="flex items-center gap-1">
              <span className="text-xs font-black text-gray-900">Your actions</span>
              <Edit3 size={11} className="text-gray-400" />
            </div>
            <button
              onClick={() => navigate('/hunthood')}
              className="text-[10px] font-bold text-gray-400 hover:text-gray-900 cursor-pointer"
            >
              See all
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {/* Intercom */}
            <button
              onClick={() => navigate('/hunthood?tab=intercom')}
              className="p-2 bg-gray-50 hover:bg-white rounded-2xl border border-gray-100 flex flex-col items-center gap-1 text-center transition-all cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <PhoneCall size={16} />
              </div>
              <span className="text-[9px] font-bold text-gray-800">Intercom</span>
            </button>

            {/* Open Gate */}
            <button
              onClick={() => {
                alert("Gate 1 Boom Barrier unlocked remotely!");
              }}
              className="p-2 bg-gray-50 hover:bg-white rounded-2xl border border-gray-100 flex flex-col items-center gap-1 text-center transition-all cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Unlock size={16} />
              </div>
              <span className="text-[9px] font-bold text-gray-800">Open Gate</span>
            </button>

            {/* Kid Pass */}
            <button
              onClick={() => {
                setKidExitAllowed(!kidExitAllowed);
                alert(kidExitAllowed ? "Kid gate exit permission locked." : "Kid gate exit authorized for School Bus.");
              }}
              className="p-2 bg-gray-50 hover:bg-white rounded-2xl border border-gray-100 flex flex-col items-center gap-1 text-center transition-all cursor-pointer"
            >
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                kidExitAllowed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-50 text-rose-600'
              }`}>
                <Baby size={16} />
              </div>
              <span className="text-[9px] font-bold text-gray-800">Kid Pass</span>
            </button>

            {/* Helpdesk */}
            <button
              onClick={() => navigate('/hunthood/helpdesk')}
              className="p-2 bg-gray-50 hover:bg-white rounded-2xl border border-gray-100 flex flex-col items-center gap-1 text-center transition-all cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                <Wrench size={16} />
              </div>
              <span className="text-[9px] font-bold text-gray-800">Helpdesk</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
