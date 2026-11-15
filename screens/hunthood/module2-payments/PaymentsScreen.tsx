// PaymentsScreen.tsx — My Bills Module (Exact Design & Parameters from 2026 High-Fidelity Specs)
// Covers all 4 Core Tabs: Due, Recharge, Ledger, Advance + Dedicated History View
import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronDown,
  RotateCcw,
  Filter,
  Check,
  Calendar,
  Zap,
  Plug,
  Gauge,
  User,
  Wallet,
  X,
  FileText,
  Upload,
  CreditCard,
  Building,
  Smartphone,
  ShieldCheck,
  ArrowRight,
  Receipt,
  Download,
  AlertCircle
} from 'lucide-react';
import { HoodStatusBar } from '../design-system/HoodStatusBar';
import { triggerHaptic } from '../design-system/HoodTokens';

type TabType = 'due' | 'recharge' | 'ledger' | 'advance';
type HistoryFilterType = 'all' | 'failed' | 'success';

export const PaymentsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Active Tab state
  const initialTab = (searchParams.get('tab') as TabType) || 'due';
  const initialHistory = searchParams.get('view') === 'history';

  const [activeTab, setActiveTab] = useState<TabType>(initialTab);
  const [showHistory, setShowHistory] = useState<boolean>(initialHistory);

  // Sync tab with URL
  useEffect(() => {
    const tabParam = searchParams.get('tab') as TabType;
    if (tabParam && ['due', 'recharge', 'ledger', 'advance'].includes(tabParam)) {
      setActiveTab(tabParam);
    }
    if (searchParams.get('view') === 'history') {
      setShowHistory(true);
    }
  }, [searchParams]);

  const handleTabChange = (tab: TabType) => {
    triggerHaptic('light');
    setActiveTab(tab);
    setShowHistory(false);
    setSearchParams({ tab });
  };

  const handleToggleHistory = () => {
    const nextState = !showHistory;
    setShowHistory(nextState);
    if (nextState) {
      setSearchParams({ view: 'history' });
    } else {
      setSearchParams({ tab: activeTab });
    }
  };

  // Due Tab States
  const [isMaintenanceChecked, setIsMaintenanceChecked] = useState(true);
  const [showBreakupModal, setShowBreakupModal] = useState(false);
  const [showUploadProofModal, setShowUploadProofModal] = useState(false);
  const [proofFile, setProofFile] = useState<string | null>(null);
  const [proofUtr, setProofUtr] = useState('');
  const [proofSubmitted, setProofSubmitted] = useState(false);

  // Recharge Tab States
  const [rechargeAmount, setRechargeAmount] = useState('');
  const [showRechargeDropdown, setShowRechargeDropdown] = useState(false);

  // Advance Tab States
  const [selectedBillType, setSelectedBillType] = useState('Electricity Advance');
  const [showBillTypeDropdown, setShowBillTypeDropdown] = useState(false);
  const [advanceAmount, setAdvanceAmount] = useState('');
  const [showAdvanceAmountDropdown, setShowAdvanceAmountDropdown] = useState(false);

  // History Filter
  const [historyFilter, setHistoryFilter] = useState<HistoryFilterType>('all');
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [selectedTxn, setSelectedTxn] = useState<any | null>(null);

  // Payment Gateway Modal State
  const [showPaymentGateway, setShowPaymentGateway] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState('₹6,124.09');
  const [paymentPurpose, setPaymentPurpose] = useState('Maintenance & Electricity');
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const BILL_TYPES = [
    'Electricity Advance',
    'Maintenance Advance',
    'Water Utility Advance',
    'DG Backup Advance',
    'Clubhouse / Amenity Advance'
  ];

  const PRESET_AMOUNTS = ['500', '1000', '2000', '5000'];

  // History Transactions matching screenshot
  const HISTORY_TRANSACTIONS = [
    { id: '656553', date: '10 Nov 2026', status: 'Failed', amount: '₹6,145.09', mode: 'UPI (GPay)', reason: 'Bank server timeout from issuing bank' },
    { id: '656552', date: '10 Nov 2026', status: 'Failed', amount: '₹6,145.09', mode: 'UPI (PhonePe)', reason: 'Resident canceled payment authentication' },
    { id: '656551', date: '10 Nov 2026', status: 'Failed', amount: '₹6,145.09', mode: 'NetBanking (HDFC)', reason: 'Payment gateway session expired' },
    { id: '656550', date: '10 Nov 2026', status: 'Failed', amount: '₹6,145.09', mode: 'Credit Card (Axis Bank)', reason: 'OTP verification timed out' },
    { id: '656549', date: '10 Nov 2026', status: 'Failed', amount: '₹6,145.09', mode: 'UPI (Paytm)', reason: 'Limit exceeded for merchant account' },
  ];

  const filteredHistory = HISTORY_TRANSACTIONS.filter((txn) => {
    if (historyFilter === 'failed') return txn.status === 'Failed';
    if (historyFilter === 'success') return txn.status === 'Success';
    return true;
  });

  const handleTriggerPay = (amount: string, purpose: string) => {
    triggerHaptic('light');
    setPaymentAmount(amount);
    setPaymentPurpose(purpose);
    setShowPaymentGateway(true);
    setPaymentSuccess(false);
  };

  const handleConfirmMockPayment = () => {
    triggerHaptic('success');
    setPaymentSuccess(true);
    setTimeout(() => {
      setShowPaymentGateway(false);
      setPaymentSuccess(false);
    }, 1800);
  };

  return (
    <div className="flex flex-col h-full bg-[#FFFFFF] select-none overflow-hidden relative font-sans text-gray-900">
      {/* Real Android/iOS Status Bar */}
      <HoodStatusBar />

      {/* ======================================================== */}
      {/* 1. TOP HEADER (Exact Screenshot Layout)                   */}
      {/* ======================================================== */}
      <header className="px-4 py-2.5 bg-white flex items-center justify-between shrink-0 z-20">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              if (showHistory) {
                setShowHistory(false);
                setSearchParams({ tab: activeTab });
              } else {
                navigate(-1);
              }
            }}
            className="w-8 h-8 -ml-1 rounded-full flex items-center justify-center text-gray-900 hover:bg-gray-100 active:scale-95 transition-all cursor-pointer"
            aria-label="Back"
          >
            <ChevronLeft size={24} strokeWidth={2.6} />
          </button>
          <h1 className="text-[19px] font-black tracking-tight text-gray-900">
            My Bills
          </h1>
        </div>

        {/* Right Action Button */}
        {!showHistory ? (
          <button
            onClick={handleToggleHistory}
            className="px-3.5 py-1.5 rounded-full border border-gray-300 bg-white hover:bg-gray-50 flex items-center gap-1.5 cursor-pointer shadow-2xs active:scale-95 transition-all"
          >
            <RotateCcw size={14} strokeWidth={2.4} className="text-[#00C058]" />
            <span className="text-xs font-bold text-gray-900">History</span>
          </button>
        ) : (
          <div className="relative">
            <button
              onClick={() => setShowFilterDropdown(!showFilterDropdown)}
              className="px-3.5 py-1.5 rounded-full border border-gray-300 bg-white hover:bg-gray-50 flex items-center gap-1.5 cursor-pointer shadow-2xs active:scale-95 transition-all"
            >
              <Filter size={13} strokeWidth={2.4} className="text-[#00C058]" />
              <span className="text-xs font-bold text-gray-900 capitalize">
                {historyFilter === 'all' ? 'Filter By' : historyFilter}
              </span>
              <ChevronDown size={14} className="text-gray-500" />
            </button>

            {/* Filter Dropdown */}
            {showFilterDropdown && (
              <div className="absolute right-0 mt-1.5 w-36 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50">
                {(['all', 'failed', 'success'] as HistoryFilterType[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => {
                      setHistoryFilter(f);
                      setShowFilterDropdown(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs font-bold capitalize flex items-center justify-between hover:bg-gray-50 cursor-pointer ${
                      historyFilter === f ? 'text-[#00C058] bg-emerald-50/50' : 'text-gray-700'
                    }`}
                  >
                    <span>{f === 'all' ? 'All Transactions' : f}</span>
                    {historyFilter === f && <Check size={12} strokeWidth={3} />}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </header>

      {/* ======================================================== */}
      {/* 2. TAB PILLS (Due | Recharge | Ledger | Advance)          */}
      {/* ======================================================== */}
      {!showHistory && (
        <div className="border-b border-gray-100 px-4 pt-1 pb-2 shrink-0 bg-white">
          <div className="flex items-center justify-between">
            {(
              [
                { id: 'due', label: 'Due' },
                { id: 'recharge', label: 'Recharge' },
                { id: 'ledger', label: 'Ledger' },
                { id: 'advance', label: 'Advance' },
              ] as { id: TabType; label: string }[]
            ).map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`relative py-1.5 px-4 text-xs font-bold transition-all cursor-pointer rounded-full ${
                    isActive
                      ? 'bg-[#00C058] text-white shadow-2xs'
                      : 'text-gray-800 hover:text-black'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 3. TAB CONTENT BODY                                      */}
      {/* ======================================================== */}
      <main
        className="flex-1 overflow-y-auto no-scrollbar px-4 py-3 space-y-4 pb-28"
        style={{ scrollbarWidth: 'none' }}
      >
        {/* ==================================================== */}
        {/* VIEW: HISTORY (All Transactions)                     */}
        {/* ==================================================== */}
        {showHistory ? (
          <div className="space-y-3">
            {/* Light Green Banner */}
            <div className="bg-gradient-to-r from-emerald-100/70 via-emerald-50/50 to-emerald-100/60 rounded-2xl p-4 flex items-center gap-3.5 relative overflow-hidden border border-emerald-100/60 shadow-2xs">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#00C058] shadow-2xs shrink-0">
                <Receipt size={22} strokeWidth={2.3} />
              </div>
              <div>
                <h3 className="text-base font-black text-gray-900 tracking-tight">
                  Payments
                </h3>
                <p className="text-xs text-gray-600 font-medium mt-0.5">
                  All your transactions
                </p>
              </div>

              {/* Translucent curved art in corner */}
              <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-emerald-200/30 pointer-events-none" />
            </div>

            {/* Transaction Cards List */}
            <div className="space-y-2.5">
              {filteredHistory.length === 0 ? (
                <div className="py-12 text-center text-gray-400 font-bold text-xs">
                  No transactions found for filter "{historyFilter}"
                </div>
              ) : (
                filteredHistory.map((txn, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedTxn(txn)}
                    className="bg-white rounded-2xl border border-gray-200/90 p-4 flex items-center justify-between shadow-2xs hover:border-gray-300 transition-all cursor-pointer active:scale-[0.99]"
                  >
                    {/* Left: Soft Mint Circle with Green Cross */}
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#E8F8EE] text-[#00C058] flex items-center justify-center shrink-0">
                        {txn.status === 'Failed' ? (
                          <X size={18} strokeWidth={2.6} />
                        ) : (
                          <Check size={18} strokeWidth={2.6} />
                        )}
                      </div>

                      {/* Middle: Transaction ID & Date */}
                      <div>
                        <h4 className="text-xs font-black text-gray-900">
                          Transaction: {txn.id}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[11px] font-semibold text-gray-500">
                            {txn.date}
                          </span>
                          <span className="bg-[#FFEBEF] text-[#E11D48] text-[9.5px] font-black px-2 py-0.5 rounded-full leading-none">
                            {txn.status}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Amount */}
                    <div className="text-right">
                      <span className="text-xs font-black text-gray-900">
                        {txn.amount}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          <>
            {/* ==================================================== */}
            {/* TAB 1: DUE (Exact Screenshot 2)                      */}
            {/* ==================================================== */}
            {activeTab === 'due' && (
              <div className="space-y-4">
                {/* Green Hero Electricity Card */}
                <div className="bg-[#00C058] rounded-[20px] p-4 text-white relative overflow-hidden shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-3.5 z-10">
                    {/* Circular Avatar with Document Icon */}
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0 shadow-inner">
                      <FileText size={22} strokeWidth={2.4} className="text-white" />
                    </div>

                    <div>
                      <span className="text-xs font-semibold text-white/95 block leading-tight">
                        Electricity
                      </span>
                      <div className="text-2xl font-black tracking-tight text-white mt-0.5">
                        ₹ 6,145.09
                      </div>
                    </div>
                  </div>

                  {/* Right Side Watermark Graphic: Energy Bolt & Plug */}
                  <div className="absolute -right-3 -bottom-3 w-28 h-28 opacity-25 pointer-events-none flex items-center justify-center">
                    <svg
                      viewBox="0 0 100 100"
                      className="w-full h-full fill-none stroke-white"
                      strokeWidth="5"
                    >
                      <circle cx="50" cy="50" r="40" strokeDasharray="6 4" />
                      <path d="M50 20 L40 50 L56 50 L46 80" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>

                {/* Section Header */}
                <div>
                  <h3 className="text-sm font-black text-gray-800 tracking-tight">
                    Invoice
                  </h3>
                </div>

                {/* Invoice Card */}
                <div className="bg-white rounded-2xl border border-gray-200/90 p-4 shadow-2xs space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <button
                        onClick={() => setIsMaintenanceChecked(!isMaintenanceChecked)}
                        className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors cursor-pointer ${
                          isMaintenanceChecked
                            ? 'bg-[#00C058] text-white'
                            : 'border border-gray-300 bg-white'
                        }`}
                      >
                        {isMaintenanceChecked && <Check size={14} strokeWidth={3.5} />}
                      </button>
                      <span className="text-sm font-black text-gray-900">
                        Maintenance
                      </span>
                    </div>

                    <button
                      onClick={() => setShowBreakupModal(true)}
                      className="text-xs font-bold text-[#00C058] flex items-center gap-0.5 hover:underline cursor-pointer"
                    >
                      <span>View Breakup</span>
                      <ChevronLeft size={14} className="rotate-180" />
                    </button>
                  </div>

                  <div className="pt-1">
                    <div className="text-xl font-black text-gray-900 tracking-tight">
                      ₹ 6,145.09
                    </div>
                  </div>

                  <div className="pt-0.5">
                    <div className="bg-[#FFF5EB] border border-[#FFE7D0]/60 rounded-full px-3 py-1 w-fit flex items-center gap-1.5">
                      <Calendar size={13} strokeWidth={2.4} className="text-[#00A34A]" />
                      <span className="text-xs font-bold text-[#00A34A]">
                        Due by 07 Nov
                      </span>
                    </div>
                  </div>
                </div>

                {/* Already Paid Your Dues Strip */}
                <div className="bg-white rounded-2xl border border-gray-200/90 p-3.5 flex items-center justify-between shadow-2xs">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#E8F8EE] flex items-center justify-center text-[#00C058]">
                      <Receipt size={17} strokeWidth={2.2} />
                    </div>
                    <span className="text-xs font-black text-gray-900">
                      Already Paid your dues?
                    </span>
                  </div>

                  <button
                    onClick={() => setShowUploadProofModal(true)}
                    className="text-xs font-bold text-[#00C058] flex items-center gap-0.5 hover:underline cursor-pointer"
                  >
                    <span>Upload Proof</span>
                    <ChevronLeft size={14} className="rotate-180" />
                  </button>
                </div>

                {/* Bottom Sticky Action Button */}
                <div className="pt-2">
                  <button
                    onClick={() =>
                      handleTriggerPay(
                        isMaintenanceChecked ? '₹6,124.09' : '₹0.00',
                        'Prestige Palm Heights Maintenance Dues'
                      )
                    }
                    className="w-full py-3.5 rounded-full bg-[#00C058] hover:bg-[#00B050] text-white font-black text-sm text-center shadow-md active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center"
                  >
                    Pay ₹6,124.09
                  </button>
                </div>
              </div>
            )}

            {/* ==================================================== */}
            {/* TAB 2: RECHARGE (Exact Screenshot 3)                 */}
            {/* ==================================================== */}
            {activeTab === 'recharge' && (
              <div className="bg-white rounded-3xl border border-gray-200/90 p-5 shadow-xs space-y-4">
                {/* Header with Mint Lightning Bolt */}
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full bg-[#E8F8EE] text-[#00C058] flex items-center justify-center shrink-0">
                    <Zap size={22} className="fill-[#00C058]" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-gray-900 tracking-tight">
                      Electricity
                    </h3>
                    <p className="text-xs text-gray-500 font-medium">
                      Consumption as on 13 Nov 2026, 06:35PM
                    </p>
                  </div>
                </div>

                {/* Soft Lavender Identifier Box */}
                <div className="bg-[#EFF5FE] rounded-2xl p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Gauge size={15} strokeWidth={2.4} />
                      <span className="text-xs font-bold">Meter ID</span>
                    </div>
                    <span className="text-sm font-black text-gray-900 font-mono">
                      495023
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-600">
                      <User size={15} strokeWidth={2.4} />
                      <span className="text-xs font-bold">Customer ID</span>
                    </div>
                    <span className="text-sm font-black text-gray-900 font-mono">
                      FEGF +151-52
                    </span>
                  </div>
                </div>

                {/* 2 Metric Cards: Grid & DG */}
                <div className="grid grid-cols-2 gap-3">
                  {/* Grid Card */}
                  <div className="bg-[#F9FAFB] rounded-2xl p-3.5 flex items-center gap-3 border border-gray-100">
                    <div className="w-9 h-9 rounded-full bg-[#E8F8EE] text-[#00C058] flex items-center justify-center shrink-0">
                      <Zap size={16} className="fill-[#00C058]" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-gray-600 block">
                        Grid
                      </span>
                      <span className="text-sm font-black text-gray-900">
                        8,582 kWh
                      </span>
                    </div>
                  </div>

                  {/* DG Card */}
                  <div className="bg-[#F9FAFB] rounded-2xl p-3.5 flex items-center gap-3 border border-gray-100">
                    <div className="w-9 h-9 rounded-full bg-[#E8F8EE] text-[#00C058] flex items-center justify-center shrink-0">
                      <Plug size={16} className="text-[#00C058]" strokeWidth={2.5} />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-gray-600 block">
                        DG
                      </span>
                      <span className="text-sm font-black text-gray-900">
                        88.4 kWh
                      </span>
                    </div>
                  </div>
                </div>

                {/* Recharge Amount Input */}
                <div className="space-y-2 pt-1">
                  <label className="text-xs font-black text-gray-800 uppercase tracking-wide block">
                    Recharge Amount
                  </label>

                  <div className="relative">
                    <div className="border border-gray-200 rounded-xl px-3.5 py-3 flex items-center justify-between bg-white focus-within:border-[#00C058] focus-within:ring-1 focus-within:ring-[#00C058]">
                      <div className="flex items-center gap-2 flex-1">
                        <span className="text-base font-black text-[#00C058]">
                          ₹
                        </span>
                        <div className="h-5 w-[1px] bg-gray-200" />
                        <input
                          type="number"
                          value={rechargeAmount}
                          onChange={(e) => setRechargeAmount(e.target.value)}
                          placeholder="Enter amount"
                          className="w-full text-sm font-bold text-gray-900 placeholder:text-gray-400 focus:outline-none"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => setShowRechargeDropdown(!showRechargeDropdown)}
                        className="text-gray-400 hover:text-gray-600 p-1 cursor-pointer"
                      >
                        <ChevronDown size={17} />
                      </button>
                    </div>

                    {/* Quick Amount Dropdown */}
                    {showRechargeDropdown && (
                      <div className="absolute right-0 top-full mt-1 w-full bg-white rounded-xl shadow-lg border border-gray-100 p-2 z-30 space-y-1">
                        <span className="text-[10px] font-bold text-gray-400 uppercase px-2">
                          Quick Presets
                        </span>
                        <div className="grid grid-cols-4 gap-1 pt-1">
                          {PRESET_AMOUNTS.map((amt) => (
                            <button
                              key={amt}
                              type="button"
                              onClick={() => {
                                setRechargeAmount(amt);
                                setShowRechargeDropdown(false);
                              }}
                              className="py-1.5 rounded-lg bg-gray-50 hover:bg-[#E8F8EE] hover:text-[#00C058] text-xs font-bold text-gray-800 transition-all cursor-pointer"
                            >
                              ₹{amt}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Preset Pills */}
                  <div className="flex items-center gap-2 pt-1">
                    {PRESET_AMOUNTS.map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setRechargeAmount(amt)}
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                          rechargeAmount === amt
                            ? 'bg-[#00C058] text-white border-[#00C058]'
                            : 'bg-gray-50 hover:bg-gray-100 text-gray-600 border-gray-200'
                        }`}
                      >
                        +₹{amt}
                      </button>
                    ))}
                  </div>

                  {/* Balance Line */}
                  <div className="pt-1">
                    <span className="text-xs font-bold text-gray-700">
                      Balance:{' '}
                    </span>
                    <span className="text-xs font-black text-[#00C058]">
                      2,070.88
                    </span>
                  </div>
                </div>

                {/* Recharge Button */}
                <div className="pt-2">
                  <button
                    onClick={() =>
                      handleTriggerPay(
                        rechargeAmount ? `₹${rechargeAmount}.00` : '₹1,000.00',
                        'Prestige Palm Heights Prepaid Electricity Meter'
                      )
                    }
                    className="w-full py-3.5 rounded-full bg-[#00C058] hover:bg-[#00B050] text-white font-black text-sm text-center shadow-md active:scale-[0.99] transition-all cursor-pointer"
                  >
                    Recharge
                  </button>
                </div>
              </div>
            )}

            {/* ==================================================== */}
            {/* TAB 3: LEDGER (Exact Screenshot 4)                   */}
            {/* ==================================================== */}
            {activeTab === 'ledger' && (
              <div className="space-y-3">
                {/* Date Range Selector */}
                <div className="bg-white rounded-xl border border-gray-200/90 px-3.5 py-3 flex items-center justify-between shadow-2xs cursor-pointer hover:border-gray-300 transition-all">
                  <div className="flex items-center gap-2.5">
                    <Calendar size={16} strokeWidth={2.4} className="text-gray-900" />
                    <span className="text-xs font-black text-gray-900">
                      15 Aug 2026 – 13 Nov 2026
                    </span>
                  </div>
                  <ChevronDown size={16} className="text-gray-500" />
                </div>

                {/* Opening Balance Card */}
                <div className="bg-[#F8FAFC] rounded-2xl p-4 flex items-center justify-between border border-gray-100 shadow-2xs">
                  <div className="flex items-center gap-2.5">
                    <Wallet size={17} strokeWidth={2.4} className="text-[#00C058]" />
                    <span className="text-xs font-black text-gray-900">
                      Opening Balance
                    </span>
                  </div>
                  <span className="text-sm font-black text-gray-900">
                    ₹ 2,963.42
                  </span>
                </div>

                {/* 5 Transaction Rows matching Screenshot 4 */}
                <div className="bg-white rounded-2xl border border-gray-200/80 p-2 shadow-2xs divide-y divide-gray-100">
                  {[1, 2, 3, 4, 5].map((item) => (
                    <div
                      key={item}
                      className="py-3 px-2 flex items-center justify-between hover:bg-gray-50/60 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#E8F8EE] text-[#00C058] flex items-center justify-center shrink-0">
                          <Zap size={18} className="fill-[#00C058]" />
                        </div>

                        <div>
                          <h4 className="text-xs font-black text-gray-900">
                            10 Sep 2026
                          </h4>
                          <p className="text-[11px] font-semibold text-gray-500 mt-0.5">
                            Payment received using Hunt Gateway
                          </p>
                          <p className="text-[10px] font-mono text-gray-400">
                            Ref: 8v8egvdv856vdvd8v5dv8dv5
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-black text-[#00C058]">
                          ₹ 1,000.00
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Closing Balance Card */}
                <div className="bg-[#F8FAFC] rounded-2xl p-4 flex items-center justify-between border border-gray-100 shadow-2xs">
                  <div className="flex items-center gap-2.5">
                    <Wallet size={17} strokeWidth={2.4} className="text-[#00C058]" />
                    <span className="text-xs font-black text-gray-900">
                      Closing Balance
                    </span>
                  </div>
                  <span className="text-sm font-black text-gray-900">
                    ₹ 99.88
                  </span>
                </div>
              </div>
            )}

            {/* ==================================================== */}
            {/* TAB 4: ADVANCE (Exact Screenshot 5)                  */}
            {/* ==================================================== */}
            {activeTab === 'advance' && (
              <div className="bg-white rounded-3xl border border-gray-200/90 p-5 shadow-xs space-y-4">
                {/* Header with Mint Lightning Bolt */}
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full bg-[#E8F8EE] text-[#00C058] flex items-center justify-center shrink-0">
                    <Zap size={22} className="fill-[#00C058]" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-gray-900 tracking-tight">
                      Add Advance
                    </h3>
                    <p className="text-xs text-gray-500 font-medium">
                      Add an advance amount to your account
                    </p>
                  </div>
                </div>

                {/* Soft Lavender Identifier Box */}
                <div className="bg-[#EFF5FE] rounded-2xl p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Gauge size={15} strokeWidth={2.4} />
                      <span className="text-xs font-bold">Meter ID</span>
                    </div>
                    <span className="text-sm font-black text-gray-900 font-mono">
                      495023
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-600">
                      <User size={15} strokeWidth={2.4} />
                      <span className="text-xs font-bold">Customer ID</span>
                    </div>
                    <span className="text-sm font-black text-gray-900 font-mono">
                      FEGF +151-52
                    </span>
                  </div>
                </div>

                {/* Select Bill Type Dropdown */}
                <div className="space-y-2 pt-1 relative">
                  <label className="text-xs font-black text-gray-800 uppercase tracking-wide block">
                    Select Bill Type
                  </label>

                  <button
                    type="button"
                    onClick={() => setShowBillTypeDropdown(!showBillTypeDropdown)}
                    className="w-full border border-gray-200 rounded-xl px-3.5 py-3 flex items-center justify-between bg-white text-left cursor-pointer hover:border-gray-300"
                  >
                    <span className="text-xs font-bold text-gray-900">
                      {selectedBillType || 'Choose bill type'}
                    </span>
                    <div className="flex items-center gap-2">
                      <div className="h-4 w-[1px] bg-gray-200" />
                      <ChevronDown size={16} className="text-gray-500" />
                    </div>
                  </button>

                  {/* Dropdown Menu */}
                  {showBillTypeDropdown && (
                    <div className="absolute left-0 top-full mt-1 w-full bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 z-30">
                      {BILL_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => {
                            setSelectedBillType(type);
                            setShowBillTypeDropdown(false);
                          }}
                          className={`w-full text-left px-3.5 py-2 text-xs font-bold flex items-center justify-between hover:bg-gray-50 cursor-pointer ${
                            selectedBillType === type
                              ? 'text-[#00C058] bg-emerald-50/50'
                              : 'text-gray-700'
                          }`}
                        >
                          <span>{type}</span>
                          {selectedBillType === type && (
                            <Check size={14} strokeWidth={3} />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Enter Amount Input */}
                <div className="space-y-2 pt-1">
                  <label className="text-xs font-black text-gray-800 uppercase tracking-wide block">
                    Enter Amount
                  </label>

                  <div className="relative">
                    <div className="border border-gray-200 rounded-xl px-3.5 py-3 flex items-center justify-between bg-white focus-within:border-[#00C058] focus-within:ring-1 focus-within:ring-[#00C058]">
                      <div className="flex items-center gap-2 flex-1">
                        <span className="text-base font-black text-[#00C058]">
                          ₹
                        </span>
                        <div className="h-5 w-[1px] bg-gray-200" />
                        <input
                          type="number"
                          value={advanceAmount}
                          onChange={(e) => setAdvanceAmount(e.target.value)}
                          placeholder="Enter amount"
                          className="w-full text-sm font-bold text-gray-900 placeholder:text-gray-400 focus:outline-none"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setShowAdvanceAmountDropdown(!showAdvanceAmountDropdown)
                        }
                        className="text-gray-400 hover:text-gray-600 p-1 cursor-pointer"
                      >
                        <ChevronDown size={17} />
                      </button>
                    </div>

                    {showAdvanceAmountDropdown && (
                      <div className="absolute right-0 top-full mt-1 w-full bg-white rounded-xl shadow-lg border border-gray-100 p-2 z-30 space-y-1">
                        <span className="text-[10px] font-bold text-gray-400 uppercase px-2">
                          Quick Presets
                        </span>
                        <div className="grid grid-cols-4 gap-1 pt-1">
                          {['1000', '2000', '3000', '5000'].map((amt) => (
                            <button
                              key={amt}
                              type="button"
                              onClick={() => {
                                setAdvanceAmount(amt);
                                setShowAdvanceAmountDropdown(false);
                              }}
                              className="py-1.5 rounded-lg bg-gray-50 hover:bg-[#E8F8EE] hover:text-[#00C058] text-xs font-bold text-gray-800 transition-all cursor-pointer"
                            >
                              ₹{amt}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Preset Pills */}
                  <div className="flex items-center gap-2 pt-1">
                    {['1000', '2000', '5000'].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setAdvanceAmount(amt)}
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                          advanceAmount === amt
                            ? 'bg-[#00C058] text-white border-[#00C058]'
                            : 'bg-gray-50 hover:bg-gray-100 text-gray-600 border-gray-200'
                        }`}
                      >
                        +₹{amt}
                      </button>
                    ))}
                  </div>

                  {/* Balance Line */}
                  <div className="pt-1">
                    <span className="text-xs font-bold text-gray-700">
                      Balance:{' '}
                    </span>
                    <span className="text-xs font-black text-[#00C058]">
                      2,070.88
                    </span>
                  </div>
                </div>

                {/* Recharge Button */}
                <div className="pt-2">
                  <button
                    onClick={() =>
                      handleTriggerPay(
                        advanceAmount ? `₹${advanceAmount}.00` : '₹2,000.00',
                        `${selectedBillType} Deposit`
                      )
                    }
                    className="w-full py-3.5 rounded-full bg-[#00C058] hover:bg-[#00B050] text-white font-black text-sm text-center shadow-md active:scale-[0.99] transition-all cursor-pointer"
                  >
                    Recharge
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* ======================================================== */}
      {/* 4. MODALS & DRAWERS                                      */}
      {/* ======================================================== */}

      {/* MODAL 1: VIEW BREAKUP MODAL */}
      <AnimatePresence>
        {showBreakupModal && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-sm bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div>
                  <h3 className="text-base font-black text-gray-900">
                    Maintenance Breakup
                  </h3>
                  <p className="text-xs text-gray-500 font-medium">
                    Invoice #NOV-2026-6145
                  </p>
                </div>
                <button
                  onClick={() => setShowBreakupModal(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Itemized Line Items */}
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between text-gray-700">
                  <span>Society Maintenance Charge (Sq.ft rate)</span>
                  <span className="font-bold text-gray-900">₹4,200.00</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Common Electricity & Lifts Backup</span>
                  <span className="font-bold text-gray-900">₹520.00</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Water Supply & Sewage Treatment</span>
                  <span className="font-bold text-gray-900">₹650.00</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Sinking / Capital Reserve Fund</span>
                  <span className="font-bold text-gray-900">₹450.00</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Security & Guard Operational Fund</span>
                  <span className="font-bold text-gray-900">₹250.00</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>GST (18% Applicable on Common Amenities)</span>
                  <span className="font-bold text-gray-900">₹75.09</span>
                </div>

                <div className="border-t border-dashed border-gray-200 pt-2 flex justify-between font-bold text-gray-900">
                  <span>Gross Invoice Total</span>
                  <span>₹6,145.09</span>
                </div>

                <div className="flex justify-between font-bold text-[#00C058] bg-emerald-50/60 p-2 rounded-xl">
                  <span>Early Bird Digital Payment Rebate</span>
                  <span>- ₹21.00</span>
                </div>

                <div className="border-t border-gray-200 pt-2 flex justify-between font-black text-sm text-gray-950">
                  <span>Net Payable Today</span>
                  <span className="text-[#00C058]">₹6,124.09</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setShowBreakupModal(false);
                  handleTriggerPay('₹6,124.09', 'Prestige Palm Heights Maintenance');
                }}
                className="w-full py-3 rounded-full bg-[#00C058] hover:bg-[#00B050] text-white font-black text-xs text-center shadow-md cursor-pointer"
              >
                Proceed to Pay ₹6,124.09
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 2: UPLOAD PROOF MODAL */}
      <AnimatePresence>
        {showUploadProofModal && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-sm bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div>
                  <h3 className="text-base font-black text-gray-900">
                    Upload Payment Proof
                  </h3>
                  <p className="text-xs text-gray-500 font-medium">
                    Bank Transfer, NEFT/RTGS, or Cheque
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowUploadProofModal(false);
                    setProofSubmitted(false);
                  }}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {proofSubmitted ? (
                <div className="py-6 text-center space-y-2">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-[#00C058] flex items-center justify-center mx-auto">
                    <Check size={28} strokeWidth={3} />
                  </div>
                  <h4 className="text-sm font-black text-gray-900">
                    Proof Submitted Successfully!
                  </h4>
                  <p className="text-xs text-gray-500 max-w-xs mx-auto">
                    Society accounts team will verify within 24 hours. Your ledger will update automatically.
                  </p>
                  <button
                    onClick={() => {
                      setShowUploadProofModal(false);
                      setProofSubmitted(false);
                    }}
                    className="mt-3 px-6 py-2 rounded-full bg-[#00C058] text-white font-bold text-xs cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      Bank Reference / UTR Number
                    </label>
                    <input
                      type="text"
                      value={proofUtr}
                      onChange={(e) => setProofUtr(e.target.value)}
                      placeholder="e.g. 431089274912"
                      className="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-gray-900 focus:outline-none focus:border-[#00C058]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      Upload Screenshot or Slip
                    </label>
                    <div
                      onClick={() => setProofFile('payment_receipt_nov.png')}
                      className={`border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-colors ${
                        proofFile
                          ? 'border-[#00C058] bg-[#E8F8EE]/40 text-[#00C058]'
                          : 'border-gray-200 hover:border-gray-300 text-gray-400'
                      }`}
                    >
                      <Upload size={22} className="mx-auto mb-1 text-gray-500" />
                      <span className="text-xs font-bold text-gray-700 block">
                        {proofFile ? proofFile : 'Tap to attach receipt image (PNG, JPG, PDF)'}
                      </span>
                      <span className="text-[10px] text-gray-400">
                        Max file size: 5MB
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setProofSubmitted(true)}
                    disabled={!proofUtr && !proofFile}
                    className="w-full py-3 rounded-full bg-[#00C058] hover:bg-[#00B050] disabled:bg-gray-200 disabled:cursor-not-allowed text-white font-black text-xs text-center shadow-md cursor-pointer transition-all"
                  >
                    Submit Proof for Verification
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 3: TRANSACTION DETAIL MODAL (from History) */}
      <AnimatePresence>
        {selectedTxn && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-sm bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#FFEBEF] text-[#E11D48] flex items-center justify-center">
                    <AlertCircle size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-gray-900">
                      Payment {selectedTxn.status}
                    </h3>
                    <p className="text-[10px] text-gray-400 font-mono">
                      Ref #{selectedTxn.id}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedTxn(null)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-2 text-xs">
                <div className="bg-gray-50 rounded-xl p-3 space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Attempted Amount:</span>
                    <span className="font-bold text-gray-900">{selectedTxn.amount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Date & Time:</span>
                    <span className="font-bold text-gray-900">{selectedTxn.date}, 09:30 AM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Payment Gateway:</span>
                    <span className="font-bold text-gray-900">{selectedTxn.mode}</span>
                  </div>
                </div>

                <div className="bg-[#FFEBEF]/60 rounded-xl p-3 border border-[#FFEBEF] text-[#E11D48]">
                  <span className="font-black block text-[11px] mb-0.5">Failure Reason:</span>
                  <span className="text-xs">{selectedTxn.reason}</span>
                </div>
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  onClick={() => {
                    setSelectedTxn(null);
                    setShowHistory(false);
                    handleTriggerPay(selectedTxn.amount, 'Retry Failed Transaction');
                  }}
                  className="flex-1 py-3 rounded-full bg-[#00C058] hover:bg-[#00B050] text-white font-black text-xs text-center shadow-md cursor-pointer"
                >
                  Retry Payment Now
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 4: PAYMENT GATEWAY POPUP (UPI, Cards, NetBanking) */}
      <AnimatePresence>
        {showPaymentGateway && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, y: 120 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 120 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-sm bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#E8F8EE] text-[#00C058] flex items-center justify-center">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-gray-900">
                      HuntPay Secure Gateway
                    </h3>
                    <p className="text-[10px] text-gray-500 font-medium">
                      256-bit Bank Grade Encryption
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowPaymentGateway(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {paymentSuccess ? (
                <div className="py-8 text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-[#00C058] text-white flex items-center justify-center mx-auto shadow-md">
                    <Check size={32} strokeWidth={3} />
                  </div>
                  <h4 className="text-base font-black text-gray-900">
                    Payment Successful!
                  </h4>
                  <p className="text-xs text-gray-500">
                    Received {paymentAmount} for {paymentPurpose}
                  </p>
                  <span className="text-[10px] font-mono text-gray-400 block">
                    Txn ID: HP-PAY-2026-9810
                  </span>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="bg-gray-50 rounded-2xl p-3 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase block">
                        Payable Amount
                      </span>
                      <span className="text-lg font-black text-gray-950 font-mono">
                        {paymentAmount}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-[#00C058] bg-[#E8F8EE] px-2.5 py-1 rounded-full">
                      Zero Surcharge
                    </span>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-bold text-gray-700 block">
                      Choose Instant UPI
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        {
                          name: 'Google Pay',
                          brandColor: 'bg-emerald-500',
                          vector: (
                            <svg className="w-5 h-5 mx-auto" viewBox="0 0 24 24" fill="none">
                              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                            </svg>
                          )
                        },
                        {
                          name: 'PhonePe',
                          brandColor: 'bg-purple-600',
                          vector: (
                            <div className="w-5 h-5 mx-auto rounded-full bg-[#5f259f] flex items-center justify-center text-white font-black text-[10px]">
                              पे
                            </div>
                          )
                        },
                        {
                          name: 'Paytm UPI',
                          brandColor: 'bg-sky-500',
                          vector: (
                            <div className="w-5 h-5 mx-auto rounded-full bg-[#002e6e] flex items-center justify-center text-[#00baf2] font-black text-[9px]">
                              Pay
                            </div>
                          )
                        },
                      ].map((app) => (
                        <button
                          key={app.name}
                          onClick={handleConfirmMockPayment}
                          className="p-2.5 rounded-xl border border-gray-200 hover:border-[#00C058] hover:bg-[#E8F8EE]/30 text-center cursor-pointer transition-all active:scale-95"
                        >
                          <span className="block">{app.vector}</span>
                          <span className="text-[10.5px] font-bold text-gray-900 block mt-1">
                            {app.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={handleConfirmMockPayment}
                      className="w-full py-3.5 rounded-full bg-[#00C058] hover:bg-[#00B050] text-white font-black text-xs text-center shadow-md active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <span>Pay {paymentAmount} Instantly</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
