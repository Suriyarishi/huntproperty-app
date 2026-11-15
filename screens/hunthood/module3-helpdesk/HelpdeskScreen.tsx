// HelpdeskScreen.tsx — Module 3: Helpdesk & Home Services (2026 UI/UX Pro Max Redesign)
// 4 Core Tools:
// 3.1 Raise Society Ticket, 3.2 Doorstep Home Services (15m Express), 3.3 Live SLA Ticket Tracker, 3.4 Rate & Review
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wrench,
  Zap,
  Sparkles,
  Paintbrush,
  Fan,
  ShieldAlert,
  Ticket,
  Clock,
  CheckCircle2,
  Star,
  Plus,
  Camera,
  ChevronRight,
  Phone,
  AlertCircle,
  Check,
  X,
  Upload,
  Calendar,
  Layers,
  ArrowRight
} from 'lucide-react';
import { HoodStatusBar } from '../design-system/HoodStatusBar';
import { HoodHeader } from '../design-system/HoodHeader';
import { HoodBottomNav } from '../design-system/HoodBottomNav';
import { HoodChip, HoodBtn, HoodEmpty, HoodStars } from '../design-system/HoodComponents';
import { LOCKDOOR, triggerHaptic } from '../design-system/HoodTokens';

interface ServiceItem {
  id: string;
  title: string;
  tag: string;
  price: string;
  rating: number;
  icon: any;
  color: string;
  bg: string;
  desc: string;
  eta: string;
}

interface TicketItem {
  id: string;
  code: string;
  title: string;
  category: string;
  status: 'In Progress' | 'Pending Review' | 'Resolved';
  priority: 'Urgent' | 'Normal' | 'Low';
  technician: string;
  slaRemaining: string;
  progressPercent: number;
  timeLogged: string;
  steps: { label: string; done: boolean }[];
}

export const HelpdeskScreen: React.FC = () => {
  const [activeTool, setActiveTool] = useState<'raise' | 'services' | 'tracker' | 'feedback'>('raise');

  // Raise Ticket Form State
  const [category, setCategory] = useState('Plumbing');
  const [desc, setDesc] = useState('');
  const [priority, setPriority] = useState<'Normal' | 'Urgent' | 'Low'>('Normal');
  const [attachedFiles, setAttachedFiles] = useState<string[]>([]);
  const [ticketSubmitted, setTicketSubmitted] = useState<string | null>(null);

  // Home Services State
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [bookingSlot, setBookingSlot] = useState('Today, 02:00 PM - 04:00 PM');
  const [serviceBookedToast, setServiceBookedToast] = useState<string | null>(null);

  // Review State
  const [userRating, setUserRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [selectedReviewTags, setSelectedReviewTags] = useState<string[]>(['On Time', 'Clean Work']);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    triggerHaptic('light'); // 15ms tactile tap
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const TOOLS = [
    { id: 'raise' as const, num: '3.1', title: 'Raise Ticket', subtitle: 'Society repairs & common', icon: Ticket, color: '#D97706', bg: '#FFFBEB', badge: 'New' },
    { id: 'services' as const, num: '3.2', title: 'Home Services', subtitle: 'Plumber, electrician, AC', icon: Wrench, color: '#00C058', bg: '#E8F8EE', badge: '15m⚡' },
    { id: 'tracker' as const, num: '3.3', title: 'SLA Tracker', subtitle: 'Live countdown', icon: Clock, color: '#2563EB', bg: '#EFF6FF', badge: '2 Active' },
    { id: 'feedback' as const, num: '3.4', title: 'Rate Service', subtitle: 'Review technician', icon: Star, color: '#7C3AED', bg: '#F5F3FF', badge: 'Rate' },
  ];

  const CATEGORIES = [
    { label: 'Plumbing', icon: Wrench },
    { label: 'Electrical', icon: Zap },
    { label: 'Lift Issue', icon: ShieldAlert },
    { label: 'Cleanliness', icon: Sparkles },
    { label: 'Carpentry', icon: Paintbrush },
    { label: 'Security', icon: ShieldAlert },
  ];

  const HOME_SERVICES: ServiceItem[] = [
    { id: '1', title: 'Certified Electrician', tag: 'Fast 15m Arrival', price: '₹299', rating: 4.9, icon: Zap, color: '#D97706', bg: '#FFFBEB', desc: 'Short circuits, switchboards, fan & chandelier installation with zero ladder hassle.', eta: '15 mins' },
    { id: '2', title: 'Expert Plumber', tag: 'Leakage & Taps', price: '₹249', rating: 4.8, icon: Wrench, color: '#2563EB', bg: '#EFF6FF', desc: 'Pipe repairs, bathroom fitting descaling, water heater installation & blockage removal.', eta: '20 mins' },
    { id: '3', title: 'AC Deep Service', tag: 'Gas & Filter Clean', price: '₹599', rating: 4.9, icon: Fan, color: '#0284C7', bg: '#E0F2FE', desc: 'Foam wash, condenser coil treatment, airflow optimization & refrigerant gas recharge.', eta: '30 mins' },
    { id: '4', title: 'Deep Home Cleaning', tag: 'Balcony & Kitchen', price: '₹899', rating: 4.7, icon: Sparkles, color: '#00C058', bg: '#E8F8EE', desc: 'Industrial floor scrubbing, tile grout cleaning, sanitization & odor neutralization.', eta: '45 mins' },
  ];

  const TRACKED_TICKETS: TicketItem[] = [
    {
      id: 'tkt-1',
      code: '#TKT-2024',
      title: 'Block B Lift 2 Button Panel Stuck',
      category: 'Lift Issue',
      status: 'In Progress',
      priority: 'Urgent',
      technician: 'Ramesh (OTIS Elevator Specialist)',
      slaRemaining: '01h : 42m',
      progressPercent: 68,
      timeLogged: 'Today at 11:20 AM',
      steps: [
        { label: 'Ticket Logged by Resident', done: true },
        { label: 'Technician Dispatched to Tower B', done: true },
        { label: 'Fault Diagnosed & Part Arrived', done: true },
        { label: 'Final Testing & Gate Clearance', done: false }
      ]
    },
    {
      id: 'tkt-2',
      code: '#TKT-2018',
      title: 'Corridor Sensor Light Replacement',
      category: 'Electrical',
      status: 'Pending Review',
      priority: 'Normal',
      technician: 'Suresh (Facility Electrician)',
      slaRemaining: '03h : 15m',
      progressPercent: 40,
      timeLogged: 'Today at 09:45 AM',
      steps: [
        { label: 'Inspection Completed', done: true },
        { label: 'Waiting for New LED Driver', done: false },
        { label: 'Resolution', done: false }
      ]
    }
  ];

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc.trim()) return;
    const newId = `#TKT-${Math.floor(2025 + Math.random() * 50)}`;
    setTicketSubmitted(newId);
    showToast(`Ticket ${newId} logged with 4-hour SLA guarantee!`);
  };

  const handleSimulatePhotoUpload = () => {
    setAttachedFiles(prev => [...prev, `photo_${prev.length + 1}.jpg`]);
    showToast('Photo attachment added');
  };

  const handleConfirmServiceBooking = () => {
    if (!selectedService) return;
    triggerHaptic('success');
    setServiceBookedToast(selectedService.title);
    setSelectedService(null);
    showToast(`${selectedService.title} booked for ${bookingSlot}`);
  };

  const REVIEW_TAG_OPTIONS = ['On Time', 'Clean Work', 'Polite Staff', 'Affordable', 'Quick Fix', 'High Quality'];

  const toggleReviewTag = (tag: string) => {
    setSelectedReviewTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="flex flex-col h-full bg-[#F4FAF8] select-none overflow-hidden relative font-sans text-slate-800">
      <HoodStatusBar />

      <HoodHeader
        title="Helpdesk & Home Services"
        subtitle="Module 03 · Complaints, Repairs & 15m Express"
        backRoute="/hunthood"
      />

      {/* 4-Tool Selector Grid (Minimalist & High-Contrast) */}
      <div className="px-4 pt-3 pb-2 bg-white border-b border-slate-100 shrink-0">
        <div className="grid grid-cols-4 gap-2">
          {TOOLS.map((tool) => {
            const isSelected = activeTool === tool.id;
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                onClick={() => {
                  triggerHaptic('selection');
                  setActiveTool(tool.id);
                }}
                className={`p-2 rounded-2xl text-center border transition-all cursor-pointer flex flex-col items-center justify-between group active:scale-95 ${
                  isSelected
                    ? 'bg-white border-[#00C058] shadow-xs ring-2 ring-[#00C058]/20'
                    : 'bg-slate-50/70 hover:bg-slate-100 border-slate-200/80'
                }`}
                style={{ height: '78px' }}
              >
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105"
                  style={{ background: tool.bg, color: tool.color }}
                >
                  <Icon size={16} strokeWidth={2.4} />
                </div>
                <div className="w-full">
                  <h4 className="text-[10px] font-black text-gray-900 truncate leading-tight">
                    {tool.title}
                  </h4>
                  <span
                    className={`text-[8.5px] font-black px-1.5 py-0.2 rounded-md block mt-0.5 ${
                      isSelected
                        ? 'bg-[#00C058] text-white shadow-2xs'
                        : 'bg-slate-200/80 text-slate-600'
                    }`}
                  >
                    {tool.badge}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Scrollable Viewport */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-4 py-3 space-y-4 pb-28" style={{ scrollbarWidth: 'none' }}>

        {/* ======================================================== */}
        {/* TOOL 1: RAISE TICKET                                     */}
        {/* ======================================================== */}
        {activeTool === 'raise' && (
          <div className="space-y-4">
            {ticketSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-[28px] border border-emerald-200 p-6 text-center space-y-4 shadow-xs"
              >
                <div className="w-16 h-16 bg-[#E8F8EE] text-[#00C058] rounded-2xl mx-auto flex items-center justify-center border border-emerald-100 shadow-2xs">
                  <CheckCircle2 size={36} strokeWidth={2.4} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    SLA CLOCK STARTED
                  </span>
                  <h3 className="text-lg font-black text-gray-900 mt-2">
                    {ticketSubmitted} Logged Successfully
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed max-w-xs mx-auto">
                    Assigned to Facility Supervisor Ramesh. Guaranteed resolution SLA: <strong>Within 4 Hours</strong>.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    onClick={() => {
                      setTicketSubmitted(null);
                      setDesc('');
                    }}
                    className="h-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs cursor-pointer transition-colors"
                  >
                    Log Another
                  </button>
                  <button
                    onClick={() => {
                      setTicketSubmitted(null);
                      setActiveTool('tracker');
                    }}
                    className="h-11 rounded-xl bg-[#00C058] hover:bg-[#00A34A] text-white font-black text-xs shadow-xs cursor-pointer transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Track Ticket</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleTicketSubmit} className="bg-white rounded-[28px] border border-slate-200/80 p-5 shadow-xs space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold text-gray-900">Issue Category</label>
                    <span className="text-[10.5px] font-semibold text-slate-400">Common & Flat Repairs</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {CATEGORIES.map(c => {
                      const isSel = category === c.label;
                      const Icon = c.icon;
                      return (
                        <button
                          key={c.label}
                          type="button"
                          onClick={() => setCategory(c.label)}
                          className={`p-2.5 rounded-2xl border flex items-center gap-2 transition-all cursor-pointer active:scale-95 ${
                            isSel
                              ? 'border-[#00C058] bg-[#E8F8EE] text-[#00A34A] font-black shadow-2xs'
                              : 'border-slate-200/80 bg-slate-50/70 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <Icon size={15} strokeWidth={2.4} />
                          <span className="text-[11px] font-bold truncate">{c.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Priority Selection */}
                <div>
                  <label className="text-xs font-bold text-gray-900 block mb-1.5">Priority Level</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Normal', 'Urgent', 'Low'] as const).map(p => {
                      const isSel = priority === p;
                      const colors = {
                        Normal: 'border-blue-200 text-blue-700 bg-blue-50',
                        Urgent: 'border-rose-200 text-rose-700 bg-rose-50',
                        Low:    'border-slate-200 text-slate-700 bg-slate-50'
                      };
                      return (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setPriority(p)}
                          className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer text-center ${
                            isSel ? `${colors[p]} font-black ring-2 ring-current/20 shadow-2xs` : 'border-slate-200 bg-slate-50 text-slate-600'
                          }`}
                        >
                          {p === 'Urgent' ? '🔥 Urgent' : p}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="text-xs font-bold text-gray-900 block mb-1">Issue Description *</label>
                  <textarea
                    rows={3}
                    placeholder="Describe the issue (e.g. Corridor light flickering, Block B Lift 2 door stuck, low water pressure)..."
                    value={desc}
                    onChange={e => setDesc(e.target.value)}
                    className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-gray-900 placeholder:text-slate-400 focus:outline-none focus:border-[#00C058] focus:bg-white resize-none transition-all shadow-inner"
                    required
                  />
                </div>

                {/* Photo attachment */}
                <div>
                  <div
                    onClick={handleSimulatePhotoUpload}
                    className="border-2 border-dashed border-slate-200 hover:border-[#00C058] rounded-2xl p-3.5 text-center bg-slate-50/60 hover:bg-emerald-50/20 cursor-pointer transition-all"
                  >
                    <div className="flex items-center justify-center gap-2 text-slate-600">
                      <Camera size={16} className="text-[#00C058]" />
                      <span className="text-xs font-bold">Attach Photos / Video</span>
                    </div>
                  </div>

                  {attachedFiles.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {attachedFiles.map((f, i) => (
                        <span key={i} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 text-slate-700 text-[11px] font-semibold border border-slate-200">
                          <span>{f}</span>
                          <button
                            type="button"
                            onClick={() => setAttachedFiles(prev => prev.filter((_, idx) => idx !== i))}
                            className="text-slate-400 hover:text-slate-700 ml-1"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <HoodBtn
                  type="submit"
                  label="Submit Ticket (4h SLA Guaranteed)"
                  variant="primary"
                  fullWidth
                  size="lg"
                  icon={Ticket}
                />
              </form>
            )}
          </div>
        )}

        {/* ======================================================== */}
        {/* TOOL 2: DOORSTEP HOME SERVICES (15m Express)             */}
        {/* ======================================================== */}
        {activeTool === 'services' && (
          <div className="space-y-3.5">
            <div className="bg-gradient-to-r from-[#E8F8EE] via-[#F0FDF4] to-[#E8F8EE] p-4 rounded-[24px] border border-emerald-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-black uppercase text-emerald-800 bg-white/80 px-2 py-0.5 rounded-full border border-emerald-200">
                  SOCIETY RESIDENT PRIVILEGE
                </span>
                <h3 className="text-sm font-black text-gray-900 mt-1">15-Min Express Home Repairs</h3>
                <p className="text-[11px] text-slate-600 font-medium">Pre-screened, police-verified technicians on campus</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#00C058] text-white flex items-center justify-center shadow-xs shrink-0">
                <Wrench size={20} strokeWidth={2.4} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {HOME_SERVICES.map(srv => {
                const Icon = srv.icon;
                return (
                  <div
                    key={srv.id}
                    onClick={() => setSelectedService(srv)}
                    className="bg-white rounded-2xl border border-slate-200/80 p-3.5 shadow-2xs flex flex-col justify-between space-y-2 hover:border-[#00C058] hover:shadow-xs transition-all cursor-pointer group active:scale-[0.99]"
                  >
                    <div className="flex justify-between items-start">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105"
                        style={{ backgroundColor: srv.bg, color: srv.color }}
                      >
                        <Icon size={18} strokeWidth={2.4} />
                      </div>
                      <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-700 text-[10px] font-bold">
                        <Star size={10} className="fill-amber-400 text-amber-400" />
                        <span>{srv.rating}</span>
                      </div>
                    </div>

                    <div>
                      <h5 className="text-xs font-black text-gray-900 leading-tight">{srv.title}</h5>
                      <p className="text-[10px] text-slate-500 font-medium mt-0.5">{srv.tag}</p>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                      <span className="font-mono font-black text-xs text-gray-900">{srv.price}</span>
                      <span className="text-[10.5px] font-bold text-[#00C058] group-hover:underline flex items-center gap-0.5">
                        <span>Book</span>
                        <ChevronRight size={12} />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TOOL 3: TICKET TRACKER & SLA COUNTDOWN                   */}
        {/* ======================================================== */}
        {activeTool === 'tracker' && (
          <div className="space-y-3.5">
            <div className="flex items-center justify-between px-1">
              <h4 className="text-xs font-black text-gray-900">Active Campus Service Requests (2)</h4>
              <span className="text-[10.5px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                Live Status
              </span>
            </div>

            {TRACKED_TICKETS.map(ticket => (
              <div key={ticket.id} className="bg-white rounded-[24px] border border-slate-200/80 p-4 shadow-2xs space-y-3.5">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9.5px] font-black uppercase text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                        {ticket.status}
                      </span>
                      {ticket.priority === 'Urgent' && (
                        <span className="text-[9px] font-black px-1.5 py-0.2 rounded-full bg-rose-50 text-rose-600 border border-rose-200">
                          Urgent
                        </span>
                      )}
                    </div>
                    <h4 className="text-xs font-black text-gray-900 mt-1">{ticket.code}: {ticket.title}</h4>
                    <p className="text-[11px] text-slate-500 font-medium mt-0.5">{ticket.technician}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[9.5px] text-blue-600 font-bold block uppercase tracking-wider">SLA Target</span>
                    <span className="font-mono font-black text-xs text-gray-900">{ticket.slaRemaining}</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-1.5">
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${ticket.progressPercent}%` }}
                      transition={{ duration: 0.8 }}
                      className="h-full bg-blue-600 rounded-full"
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                    <span>Logged</span>
                    <span>In Diagnosis</span>
                    <span>Resolution</span>
                  </div>
                </div>

                {/* Steps Timeline */}
                <div className="pt-2 border-t border-slate-100 space-y-1.5">
                  {ticket.steps.map((st, i) => (
                    <div key={i} className="flex items-center gap-2 text-[11px]">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${st.done ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400'}`}>
                        {st.done ? <Check size={10} strokeWidth={3} /> : <span className="text-[9px]">•</span>}
                      </div>
                      <span className={st.done ? 'text-gray-900 font-bold' : 'text-slate-400'}>{st.label}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-slate-100 text-[11px]">
                  <span className="text-slate-400">{ticket.timeLogged}</span>
                  <button
                    onClick={() => showToast(`Calling ${ticket.technician}...`)}
                    className="px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Phone size={11} />
                    <span>Call Technician</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ======================================================== */}
        {/* TOOL 4: RATE & REVIEW SERVICE                            */}
        {/* ======================================================== */}
        {activeTool === 'feedback' && (
          <div className="bg-white rounded-[28px] border border-slate-200/80 p-5 text-center space-y-4 shadow-xs">
            <div className="w-14 h-14 bg-amber-50 text-amber-500 rounded-2xl mx-auto flex items-center justify-center border border-amber-100 shadow-2xs">
              <Star size={28} className="fill-amber-400" />
            </div>
            <div>
              <h4 className="text-sm font-black text-gray-900">How was the resolution for #TKT-2019?</h4>
              <p className="text-xs text-slate-500 font-medium mt-0.5">Corridor water valve repair · Resolved yesterday by Ramesh</p>
            </div>

            {/* Star Selector */}
            <div className="flex justify-center gap-2.5 py-1">
              {[1, 2, 3, 4, 5].map(st => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setUserRating(st)}
                  className="p-1 cursor-pointer hover:scale-110 active:scale-95 transition-transform"
                >
                  <Star
                    size={32}
                    className={st <= userRating ? 'text-amber-400 fill-amber-400 drop-shadow-2xs' : 'text-slate-200'}
                    strokeWidth={1.5}
                  />
                </button>
              ))}
            </div>

            {/* Quick Tag Pills */}
            <div className="space-y-1.5 text-left">
              <label className="text-[11px] font-bold text-slate-700 block">What went well?</label>
              <div className="flex flex-wrap gap-1.5">
                {REVIEW_TAG_OPTIONS.map(tg => {
                  const isSel = selectedReviewTags.includes(tg);
                  return (
                    <button
                      key={tg}
                      type="button"
                      onClick={() => toggleReviewTag(tg)}
                      className={`px-3 py-1 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                        isSel ? 'bg-amber-50 border-amber-300 text-amber-800' : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      {tg}
                    </button>
                  );
                })}
              </div>
            </div>

            <textarea
              rows={2}
              placeholder="Leave a short comment for the society committee and maintenance log..."
              value={reviewComment}
              onChange={e => setReviewComment(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-gray-900 focus:outline-none focus:bg-white resize-none"
            />

            <HoodBtn
              label="Submit Rating & Feedback"
              variant="primary"
              fullWidth
              size="lg"
              onClick={() => {
                showToast('Thank you for rating! 50 Resident Coins credited.');
                setReviewComment('');
              }}
            />
          </div>
        )}
      </main>

      {/* ======================================================== */}
      {/* DRAWER: SERVICE BOOKING CONFIRMATION                     */}
      {/* ======================================================== */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 300 }}
              className="w-full bg-white rounded-t-[32px] p-5 pb-8 space-y-4 shadow-2xl border-t border-slate-100 max-w-md mx-auto"
            >
              <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto -mt-1 mb-1" />
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-black text-gray-900">{selectedService.title}</h3>
                  <p className="text-xs text-slate-500 font-medium">Arrival ETA: {selectedService.eta}</p>
                </div>
                <button
                  onClick={() => setSelectedService(null)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
                {selectedService.desc}
              </div>

              <div>
                <label className="text-xs font-bold text-gray-900 block mb-1">Select Arrival Time Slot</label>
                <select
                  value={bookingSlot}
                  onChange={e => setBookingSlot(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-gray-900"
                >
                  <option>Today, 02:00 PM - 04:00 PM</option>
                  <option>Today, 04:00 PM - 06:00 PM</option>
                  <option>Tomorrow, 10:00 AM - 12:00 PM</option>
                  <option>Tomorrow, 02:00 PM - 04:00 PM</option>
                </select>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block">TOTAL ESTIMATE</span>
                  <span className="text-base font-mono font-black text-gray-900">{selectedService.price}</span>
                </div>
                <HoodBtn
                  label="Confirm Booking"
                  variant="primary"
                  size="md"
                  onClick={handleConfirmServiceBooking}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-20 left-4 right-4 z-50 bg-slate-900/95 backdrop-blur-sm text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-semibold border border-slate-700"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Check size={11} strokeWidth={3} />
            </div>
            <span className="flex-1 leading-tight">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <HoodBottomNav />
    </div>
  );
};
