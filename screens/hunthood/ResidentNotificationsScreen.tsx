// ResidentNotificationsScreen.tsx — Hunt Hood Resident Notifications Screen
// Replicating and elevating user's reference design (media_1794332340467_d029186a.jpg)
// Features:
// 1. Red back arrow + "Notifications" header with "Mark all read" action
// 2. Filter tabs: All, Gate & Deliveries, Bills & Invoices, Society
// 3. Exact items:
//    - Flipkart Delivery checked out from GATE NO-1 (4 min ago)
//    - Flipkart Delivery entered society from GATE NO-1 (5 min ago)
//    - Entry Approved by Vinay: Sumit from Flipkart arriving shortly (5 min ago)
//    - Invoice - TOWER-10-G003 | La Residentia (₹6,145.09 due on 07/11/2026, 9 hrs ago)
//    - Box8 - Delivery | La Residentia (Yesterday)
// 4. Interactive Call buttons for delivery personnel with confirmation modal/toast
// 5. Interactive Invoice pay / view button
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  Phone,
  CheckCircle2,
  Receipt,
  Truck,
  Check,
  User,
  X,
  CreditCard,
  AlertCircle
} from 'lucide-react';
import { HoodStatusBar } from './design-system/HoodStatusBar';
import { triggerHaptic } from './design-system/HoodTokens';

interface NotificationItem {
  id: string;
  type: 'delivery' | 'approval' | 'invoice' | 'service';
  title: string;
  message: string;
  time: string;
  read: boolean;
  avatarType: 'photo' | 'icon' | 'invoice';
  avatarUrl?: string;
  contactName?: string;
  contactPhone?: string;
  invoiceAmount?: string;
}

export const ResidentNotificationsScreen: React.FC = () => {
  const navigate = useNavigate();

  // Active filter tab
  const [activeFilter, setActiveFilter] = useState<'all' | 'delivery' | 'bills'>('all');

  // Notifications State (Matches exact items from reference image)
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif-1',
      type: 'delivery',
      title: 'Flipkart - Delivery | La Residentia',
      message: 'has checked out from GATE NO-1 at 11:04 PM',
      time: '4 min ago',
      read: false,
      avatarType: 'icon',
      contactName: 'Sumit (Flipkart Delivery)',
      contactPhone: '+91 98451 23456'
    },
    {
      id: 'notif-2',
      type: 'delivery',
      title: 'Flipkart - Delivery | La Residentia',
      message: 'has entered the society from GATE NO-1 at 11:03 PM',
      time: '5 min ago',
      read: false,
      avatarType: 'photo',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=140&h=140&q=80',
      contactName: 'Sumit (Flipkart Delivery)',
      contactPhone: '+91 98451 23456'
    },
    {
      id: 'notif-3',
      type: 'delivery',
      title: 'Flipkart - Delivery | La Residentia',
      message: 'has entered the society from GATE NO-1 at 11:03 PM',
      time: '5 min ago',
      read: true,
      avatarType: 'photo',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=140&h=140&q=80',
      contactName: 'Sumit (Flipkart Delivery)',
      contactPhone: '+91 98451 23456'
    },
    {
      id: 'notif-4',
      type: 'approval',
      title: 'Entry Approved by Vinay',
      message: 'Sumit from Flipkart is arriving shortly',
      time: '5 min ago',
      read: true,
      avatarType: 'photo',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=140&h=140&q=80',
      contactName: 'Sumit (Flipkart Delivery)',
      contactPhone: '+91 98451 23456'
    },
    {
      id: 'notif-5',
      type: 'invoice',
      title: 'Invoice - TOWER-10-G003 | La Residentia',
      message: 'A new Maintenance bill amounting ₹6,145.09 due on 07/11/2026 is generated for your unit',
      time: '9 hrs ago',
      read: true,
      avatarType: 'invoice',
      invoiceAmount: '₹6,145.09'
    },
    {
      id: 'notif-6',
      type: 'delivery',
      title: 'Box8 - Delivery | La Residentia',
      message: 'has entered the society from GATE NO-1 at 08:15 PM',
      time: 'Yesterday',
      read: true,
      avatarType: 'photo',
      avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=140&h=140&q=80',
      contactName: 'Ramesh (Box8 Partner)',
      contactPhone: '+91 98452 77889'
    }
  ]);

  // Modals & Feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [callModalData, setCallModalData] = useState<{ name: string; phone: string } | null>(null);
  const [billModalOpen, setBillModalOpen] = useState(false);

  const showToast = (msg: string) => {
    triggerHaptic('light'); // 15ms tactile tap
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleMarkAllRead = () => {
    triggerHaptic('light');
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('All notifications marked as read');
  };

  const handleCall = (name: string, phone: string) => {
    triggerHaptic('medium');
    setCallModalData({ name, phone });
  };

  // Filtered List
  const filteredNotifications = notifications.filter((item) => {
    if (activeFilter === 'delivery') return item.type === 'delivery' || item.type === 'approval';
    if (activeFilter === 'bills') return item.type === 'invoice';
    return true;
  });

  return (
    <div className="flex flex-col h-full bg-white select-none overflow-hidden relative font-sans text-slate-800">
      <HoodStatusBar />

      {/* ======================================================== */}
      {/* 1. TOP HEADER (Exact Red Back Arrow + Notifications)     */}
      {/* ======================================================== */}
      <header className="px-4 py-3 bg-white border-b border-slate-100 flex items-center justify-between shrink-0 z-30 sticky top-0 shadow-2xs">
        <div className="flex items-center gap-3">
          {/* Red Back Arrow (Exact from Reference Image) */}
          <button
            onClick={() => navigate(-1)}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#E4002B] hover:bg-red-50 active:scale-95 transition-all cursor-pointer -ml-1"
            aria-label="Back"
          >
            <ChevronLeft size={24} strokeWidth={2.6} />
          </button>
          <h1 className="text-lg font-bold text-gray-900 tracking-tight">
            Notifications
          </h1>
        </div>

        {/* Mark All Read Action */}
        <button
          onClick={handleMarkAllRead}
          className="text-xs font-semibold text-[#0E9384] hover:text-[#0b776a] active:scale-95 transition-all cursor-pointer px-2 py-1 rounded-lg hover:bg-emerald-50"
        >
          Mark all read
        </button>
      </header>

      {/* ======================================================== */}
      {/* 2. FILTER PILLS (Neat & Clean UI/UX Enhancement)        */}
      {/* ======================================================== */}
      <div className="px-4 py-2 bg-slate-50 border-b border-slate-100 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
        {[
          { id: 'all', label: 'All', count: notifications.length },
          { id: 'delivery', label: 'Gate & Deliveries', count: 5 },
          { id: 'bills', label: 'Bills & Invoices', count: 1 }
        ].map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as any)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer shrink-0 flex items-center gap-1.5 ${
                isActive
                  ? 'bg-gray-900 text-white shadow-2xs'
                  : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-100'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* ======================================================== */}
      {/* 3. MAIN SCROLLABLE LIST OF NOTIFICATIONS                 */}
      {/* ======================================================== */}
      <main
        className="flex-1 overflow-y-auto no-scrollbar divide-y divide-slate-100 pb-28"
        style={{ scrollbarWidth: 'none' }}
      >
        {filteredNotifications.length === 0 ? (
          <div className="py-20 text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <CheckCircle2 size={24} />
            </div>
            <p className="text-sm font-bold text-gray-900">No notifications in this filter</p>
            <p className="text-xs text-slate-400">All gate entries and updates are caught up</p>
          </div>
        ) : (
          filteredNotifications.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                if (item.type === 'invoice') {
                  setBillModalOpen(true);
                }
              }}
              className={`px-4 py-3.5 flex items-start gap-3.5 hover:bg-slate-50/70 transition-colors cursor-pointer ${
                !item.read ? 'bg-[#F0FAF7]/40' : 'bg-white'
              }`}
            >
              {/* Avatar Column */}
              <div className="relative shrink-0 mt-0.5">
                {item.avatarType === 'photo' && item.avatarUrl ? (
                  <img
                    src={item.avatarUrl}
                    alt={item.title}
                    className="w-11 h-11 rounded-full object-cover border border-slate-200 shadow-2xs"
                  />
                ) : item.avatarType === 'invoice' ? (
                  <div className="w-11 h-11 rounded-full bg-[#E2E8F0] flex items-center justify-center text-slate-500 shadow-2xs">
                    <User size={22} className="text-slate-400" />
                  </div>
                ) : (
                  <div className="w-11 h-11 rounded-full bg-[#E2E8F0] flex items-center justify-center text-slate-400 shadow-2xs">
                    <User size={22} className="text-slate-400" />
                  </div>
                )}

                {/* Subtle Unread Indicator Dot */}
                {!item.read && (
                  <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#E4002B] ring-2 ring-white" />
                )}
              </div>

              {/* Message Content */}
              <div className="flex-1 min-w-0 pr-1">
                {/* Title */}
                <h3 className="text-[13px] font-bold text-gray-900 leading-snug">
                  {item.title}
                </h3>

                {/* Message Body */}
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  {item.message}
                </p>

                {/* Timestamp */}
                <p className="text-[11px] text-slate-400 font-medium mt-1">
                  {item.time}
                </p>
              </div>

              {/* Right Action: Green Phone Call Icon OR Invoice Pay Chip */}
              <div className="shrink-0 pt-1">
                {item.contactPhone ? (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCall(item.contactName || item.title, item.contactPhone!);
                    }}
                    className="w-9 h-9 rounded-full hover:bg-emerald-50 active:scale-95 flex items-center justify-center text-[#0E9384] transition-all cursor-pointer"
                    title={`Call ${item.contactName || 'Delivery Partner'}`}
                  >
                    <Phone size={19} className="text-[#0E9384]" />
                  </button>
                ) : item.invoiceAmount ? (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setBillModalOpen(true);
                    }}
                    className="px-2.5 py-1 rounded-full bg-emerald-50 text-[#0E9384] border border-emerald-200/80 text-[11px] font-bold hover:bg-emerald-100 active:scale-95 transition-all cursor-pointer"
                  >
                    Pay Bill
                  </button>
                ) : null}
              </div>
            </div>
          ))
        )}
      </main>

      {/* ======================================================== */}
      {/* MODAL 1: CALL DELIVERY PARTNER CONFIRMATION              */}
      {/* ======================================================== */}
      <AnimatePresence>
        {callModalData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 10 }}
              className="bg-white rounded-3xl p-5 w-full max-w-sm space-y-4 shadow-2xl relative border border-slate-100 text-center"
            >
              <button
                onClick={() => setCallModalData(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors"
              >
                <X size={16} />
              </button>

              <div className="w-14 h-14 rounded-full bg-emerald-50 text-[#0E9384] flex items-center justify-center mx-auto border border-emerald-100 shadow-2xs">
                <Phone size={24} />
              </div>

              <div>
                <h3 className="text-base font-bold text-gray-900 leading-tight">
                  Call {callModalData.name}
                </h3>
                <p className="text-xs text-slate-500 mt-1 font-mono">
                  {callModalData.phone}
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  Connecting via secure Hunt Hood Gate VoIP line
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => setCallModalData(null)}
                  className="h-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setCallModalData(null);
                    showToast(`Calling ${callModalData.phone}...`);
                  }}
                  className="h-11 rounded-xl bg-[#0E9384] hover:bg-[#0b776a] text-white font-bold text-xs shadow-xs cursor-pointer transition-colors flex items-center justify-center gap-1.5"
                >
                  <Phone size={14} />
                  <span>Call Now</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* MODAL 2: MAINTENANCE BILL QUICK INVOICE MODAL            */}
      {/* ======================================================== */}
      <AnimatePresence>
        {billModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 10 }}
              className="bg-white rounded-3xl p-5 w-full max-w-sm space-y-4 shadow-2xl relative border border-slate-100 text-left"
            >
              <button
                onClick={() => setBillModalOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors"
              >
                <X size={16} />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-[#0E9384] flex items-center justify-center font-bold border border-emerald-100">
                  <Receipt size={18} strokeWidth={2.4} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 leading-tight">
                    Maintenance Invoice
                  </h3>
                  <p className="text-xs text-slate-400">TOWER-10-G003 · La Residentia</p>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Invoice Number</span>
                  <span className="font-mono font-bold text-gray-900">INV-2026-11-003</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Due Date</span>
                  <span className="font-bold text-[#E4002B]">07 Nov 2026</span>
                </div>
                <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-200">
                  <span className="font-bold text-gray-900">Total Amount Due</span>
                  <span className="text-base font-black text-gray-900 font-mono">₹6,145.09</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => {
                    setBillModalOpen(false);
                    navigate('/hunthood/payments');
                  }}
                  className="h-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer transition-colors"
                >
                  View Details
                </button>
                <button
                  onClick={() => {
                    setBillModalOpen(false);
                    showToast('Opening instant UPI payment gateway...');
                  }}
                  className="h-11 rounded-xl bg-[#0E9384] hover:bg-[#0b776a] text-white font-bold text-xs shadow-xs cursor-pointer transition-colors flex items-center justify-center gap-1.5"
                >
                  <CreditCard size={14} />
                  <span>Pay ₹6,145.09</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* TOAST NOTIFICATION                                       */}
      {/* ======================================================== */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-4 right-4 z-50 bg-slate-900/95 backdrop-blur-sm text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-semibold border border-slate-700"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Check size={11} strokeWidth={3} />
            </div>
            <span className="flex-1 leading-tight">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

