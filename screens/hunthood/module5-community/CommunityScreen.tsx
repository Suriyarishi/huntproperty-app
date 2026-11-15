// CommunityScreen.tsx — Module 5: Community & Communication (2026 High-Fidelity UI/UX)
// 5 Core Tools (Zero Horizontal Scroll):
// 5.1 Digital Notice Board, 5.2 Community Feed & Forum, 5.3 Society Polls & Voting, 5.4 Resident & Committee Directory, 5.5 SOS Quick Contacts
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Megaphone,
  MessageSquare,
  BarChart3,
  Users,
  PhoneCall,
  Heart,
  Share2,
  Send,
  Droplet,
  Sparkles,
  AlertCircle,
  Calendar,
  Check,
  ChevronRight,
  Phone,
  MessageCircle,
  ShieldAlert,
  Download,
  CheckCircle2,
  X,
  FileText,
  Clock,
  ThumbsUp,
  Image,
  Paperclip
} from 'lucide-react';
import { HoodStatusBar } from '../design-system/HoodStatusBar';
import { HoodHeader } from '../design-system/HoodHeader';
import { HoodBottomNav } from '../design-system/HoodBottomNav';
import { triggerHaptic } from '../design-system/HoodTokens';

interface NoticeItem {
  id: string;
  title: string;
  desc: string;
  date: string;
  tag: string;
  tagColor: string;
  tagBg: string;
  author: string;
  hasAttachment?: boolean;
  attachmentName?: string;
  isAcknowledged?: boolean;
}

const TOOLS = [
  { id: 'notices', num: '5.1', title: 'Notices', subtitle: 'Circulars & AGM', icon: Megaphone, color: '#D97706', bg: '#FEF3C7', badge: '3 Active' },
  { id: 'feed', num: '5.2', title: 'Forum', subtitle: 'Resident feed', icon: MessageSquare, color: '#2563EB', bg: '#EFF6FF', badge: '12 Posts' },
  { id: 'polls', num: '5.3', title: 'Polls', subtitle: 'Voting & decisions', icon: BarChart3, color: '#00C058', bg: '#E8F8EE', badge: 'Vote' },
  { id: 'directory', num: '5.4', title: 'Directory', subtitle: 'Committee & flats', icon: Users, color: '#7C3AED', bg: '#F5F3FF', badge: 'Contacts' },
  { id: 'emergency', num: '5.5', title: 'Helplines', subtitle: 'Society SOS numbers', icon: PhoneCall, color: '#EF4444', bg: '#FEE2E2', badge: '24x7' },
];

export const CommunityScreen: React.FC = () => {
  const [activeTool, setActiveTool] = useState('notices');
  const [votedPolls, setVotedPolls] = useState<Record<string, number>>({});
  const [postText, setPostText] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeCallItem, setActiveCallItem] = useState<{ name: string; phone: string; role?: string } | null>(null);

  // Notices State with Acknowledge Toggle
  const [notices, setNotices] = useState<NoticeItem[]>([
    {
      id: '1',
      title: 'Annual General Meeting (AGM) 2026',
      desc: 'Discussion on 120kW solar rooftop installation, clubhouse renovation budget, and financial audit review. Physical attendance or proxy vote mandatory for all flat owners.',
      date: '15 Nov 2026 · 10:00 AM',
      tag: 'High Priority',
      tagColor: '#EF4444',
      tagBg: '#FEE2E2',
      author: 'Secretary Office',
      hasAttachment: true,
      attachmentName: 'AGM_Agenda_2026_Audit_Report.pdf',
      isAcknowledged: false,
    },
    {
      id: '2',
      title: 'Overhead Water Tank Deep Cleaning Schedule',
      desc: 'Water supply to Tower A and Tower B will be temporarily paused between 1:00 PM and 5:00 PM this Wednesday for high-pressure chemical sanitization.',
      date: '08 Nov 2026 · 1:00 PM',
      tag: 'Maintenance',
      tagColor: '#2563EB',
      tagBg: '#EFF6FF',
      author: 'Estate Manager',
      hasAttachment: false,
      isAcknowledged: true,
    },
    {
      id: '3',
      title: 'Diwali Festive Lights & Cultural Evening',
      desc: 'Grand lighting inauguration across all 4 towers. Musical band performance, food stalls, and rangoli competition at Central Lawn from 6:30 PM onwards.',
      date: '10 Nov 2026 · 6:30 PM',
      tag: 'Celebration',
      tagColor: '#D97706',
      tagBg: '#FEF3C7',
      author: 'Cultural Committee',
      hasAttachment: true,
      attachmentName: 'Diwali_Schedule_Coupons.pdf',
      isAcknowledged: true,
    },
  ]);

  // Forum Feed State
  const [feedPosts, setFeedPosts] = useState([
    {
      id: '1',
      author: 'Dr. Suresh Nair',
      unit: 'Tower A · 1204',
      text: 'Diwali fireworks display scheduled for 8:00 PM at Central Lawn. Please ensure household pets are safely indoors with windows shut.',
      likes: 18,
      liked: false,
      time: '2 hours ago',
      comments: 4
    },
    {
      id: '2',
      author: 'Pooja Mehta',
      unit: 'Tower B · 502',
      text: 'Morning yoga and pranayama sessions starting from Tuesday 6:30 AM at the Clubhouse terrace. Open to all residents free of charge!',
      likes: 24,
      liked: true,
      time: '5 hours ago',
      comments: 7
    },
    {
      id: '3',
      author: 'Vikram Joshi',
      unit: 'Tower C · 301',
      text: 'Found a set of motorcycle keys near Basement 2 EV charging station. Handed over to Gate 1 security supervisor.',
      likes: 12,
      liked: false,
      time: 'Yesterday',
      comments: 2
    }
  ]);

  const POLLS = [
    {
      id: 'p1',
      question: 'Should we install 2 additional 60kW DC Fast EV Chargers in Basement 1?',
      desc: 'Funded via society green energy reserve fund without ad-hoc maintenance fee increase.',
      options: ['Yes, highly required for EV owners', 'No, existing 4 AC slow chargers are sufficient', 'Prioritize 2-wheeler charging spots first'],
      votes: [84, 16, 11],
    },
    {
      id: 'p2',
      question: 'Proposed Gym timings extension for weekends till 11:00 PM?',
      desc: 'Security guard stationed at clubhouse lobby during extended hours.',
      options: ['Approve 11:00 PM extension', 'Keep current 10:00 PM closing time'],
      votes: [92, 12],
    },
  ];

  const COMMITTEE = [
    { name: 'Karthik Ramanathan', role: 'Society President', unit: 'A-901', phone: '+91 98765 00011', email: 'president@prestigeheights.com' },
    { name: 'Sunita Deshmukh', role: 'Treasurer & Accounts', unit: 'B-304', phone: '+91 98765 00022', email: 'accounts@prestigeheights.com' },
    { name: 'Lt. Col. Verma (Retd)', role: 'Head of Security & Safety', unit: 'C-102', phone: '+91 98765 00033', email: 'safety@prestigeheights.com' },
    { name: 'Ramesh K.', role: 'Estate & Facility Manager', unit: 'Estate Office', phone: '+91 98765 43210', email: 'facilities@prestigeheights.com' },
  ];

  const HELPLINES = [
    { name: 'Gate 1 Main Guard Booth', phone: '080-2345-6789', desc: 'Round-the-clock emergency barrier & dispatch', badge: 'Primary' },
    { name: 'Fire Station Rapid Response', phone: '101', desc: 'Nearest fire station: Marathahalli (2.2 km away)', badge: 'Urgent' },
    { name: 'City Police Emergency Control', phone: '112', desc: 'Dial 112 for immediate squad dispatch', badge: '24x7' },
    { name: 'Apollo Emergency Ambulance', phone: '1066', desc: 'Direct society hospital corridor tie-up', badge: 'Medical' },
    { name: 'Lift & Elevator Breakdown Helpline', phone: '1800-419-8888', desc: 'Schindler 24x7 technician callout', badge: 'Lifeline' },
  ];

  const showToast = (msg: string) => {
    triggerHaptic('light'); // 15ms tactile tap
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postText.trim()) return;
    triggerHaptic('success');
    setFeedPosts([
      {
        id: Date.now().toString(),
        author: 'Vinay (You)',
        unit: 'Tower B · 402',
        text: postText.trim(),
        likes: 0,
        liked: false,
        time: 'Just now',
        comments: 0
      },
      ...feedPosts,
    ]);
    setPostText('');
    showToast('Your post is published to the society forum!');
  };

  const handleToggleLike = (postId: string) => {
    triggerHaptic('light');
    setFeedPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          const nextLiked = !p.liked;
          return {
            ...p,
            liked: nextLiked,
            likes: nextLiked ? p.likes + 1 : p.likes - 1
          };
        }
        return p;
      })
    );
  };

  const handleAcknowledgeNotice = (noticeId: string) => {
    triggerHaptic('success');
    setNotices(prev =>
      prev.map(n => (n.id === noticeId ? { ...n, isAcknowledged: true } : n))
    );
    showToast('Notice marked as acknowledged.');
  };

  const handleVote = (pollId: string, optionIndex: number) => {
    triggerHaptic('success');
    setVotedPolls(prev => ({ ...prev, [pollId]: optionIndex }));
    showToast('Vote cast successfully! Your response is registered.');
  };

  return (
    <div className="flex flex-col h-full bg-[#F4FAF8] select-none overflow-hidden relative font-sans">
      <HoodStatusBar />

      <HoodHeader
        title="Community & Forum"
        subtitle="Notices, Resident Polls & Helplines"
        backRoute="/hunthood"
      />

      {/* 5-Tool Selector Grid (Zero Horizontal Scroll - Fitts's Law Target) */}
      <div className="px-4 pt-3 pb-2 shrink-0 bg-white border-b border-emerald-100/60 shadow-2xs">
        <div className="grid grid-cols-5 gap-1.5">
          {TOOLS.map((tool) => {
            const isSelected = activeTool === tool.id;
            return (
              <button
                key={tool.id}
                onClick={() => {
                  triggerHaptic('selection');
                  setActiveTool(tool.id);
                }}
                className={`p-1.5 rounded-2xl text-center border transition-all cursor-pointer flex flex-col items-center justify-between group ${
                  isSelected
                    ? 'bg-white border-[#00C058] shadow-xs ring-2 ring-[#00C058]/20'
                    : 'bg-slate-50/70 hover:bg-white border-slate-100 hover:border-slate-200'
                }`}
                style={{ height: '74px' }}
              >
                <div
                  className="w-7 h-7 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 shrink-0"
                  style={{ background: tool.bg, color: tool.color }}
                >
                  <tool.icon size={14} strokeWidth={2.4} />
                </div>
                <div className="w-full">
                  <h4 className="text-[10px] font-black text-slate-900 truncate leading-tight">
                    {tool.title}
                  </h4>
                  <span className={`text-[7.5px] font-black px-1.5 py-0.2 rounded-md block mt-0.5 ${
                    isSelected ? 'bg-[#00C058] text-white' : 'bg-slate-200/70 text-slate-600'
                  }`}>
                    {tool.badge}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-4 pb-28" style={{ scrollbarWidth: 'none' }}>
        
        {/* ============================================================ */}
        {/* 5.1 NOTICES VIEW                                             */}
        {/* ============================================================ */}
        {activeTool === 'notices' && (
          <div className="space-y-3.5">
            <div className="flex items-center justify-between px-0.5">
              <h4 className="text-xs font-black text-slate-900">Official RWA Circulars</h4>
              <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
                3 New Notices
              </span>
            </div>

            <div className="space-y-3">
              {notices.map(notice => (
                <div
                  key={notice.id}
                  className="bg-white rounded-3xl border border-slate-100 p-4 shadow-xs space-y-2.5 transition-all hover:border-emerald-100"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[9px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                      style={{ color: notice.tagColor, backgroundColor: notice.tagBg }}
                    >
                      {notice.tag}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1">
                      <Clock size={11} />
                      {notice.date}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm font-black text-slate-900 leading-snug">{notice.title}</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{notice.desc}</p>
                  </div>

                  {/* Attachment Bar if present */}
                  {notice.hasAttachment && (
                    <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-2 overflow-hidden">
                        <FileText size={14} className="text-rose-500 shrink-0" />
                        <span className="text-xs font-medium text-slate-700 truncate">{notice.attachmentName}</span>
                      </div>
                      <button
                        onClick={() => showToast(`Downloaded ${notice.attachmentName}`)}
                        className="p-1 text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 rounded-md cursor-pointer shrink-0"
                      >
                        <Download size={14} />
                      </button>
                    </div>
                  )}

                  {/* Footer Action Bar */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-[10px] text-slate-400">Issued by: <strong className="text-slate-700">{notice.author}</strong></span>
                    
                    {notice.isAcknowledged ? (
                      <span className="text-[10px] font-bold text-emerald-700 flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded-full">
                        <CheckCircle2 size={12} className="text-[#00C058]" />
                        Acknowledged
                      </span>
                    ) : (
                      <button
                        onClick={() => handleAcknowledgeNotice(notice.id)}
                        className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-[#00C058] rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
                      >
                        <Check size={12} />
                        <span>Acknowledge</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* 5.2 FORUM / RESIDENT FEED VIEW                               */}
        {/* ============================================================ */}
        {activeTool === 'feed' && (
          <div className="space-y-4">
            {/* Create Post Card */}
            <form onSubmit={handlePost} className="bg-white rounded-3xl border border-slate-100 p-4 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                <MessageSquare size={14} className="text-[#2563EB]" />
                <span>Share with Society Neighbors</span>
              </div>

              <textarea
                rows={3}
                placeholder="Ask for recommendations, report lost items, or share society updates..."
                value={postText}
                onChange={e => setPostText(e.target.value)}
                className="w-full p-3 bg-slate-50/70 border border-slate-200 rounded-2xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-emerald-500 transition-all resize-none"
              />

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => showToast('Photo attachment simulation')}
                    className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                  >
                    <Image size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => showToast('Document attachment simulation')}
                    className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                  >
                    <Paperclip size={16} />
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={!postText.trim()}
                  className="h-8 px-4 bg-gradient-to-r from-[#00C058] to-[#009643] hover:brightness-105 disabled:opacity-40 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-xs cursor-pointer transition-all active:scale-95"
                >
                  <Send size={12} />
                  <span>Post to Feed</span>
                </button>
              </div>
            </form>

            {/* Resident Feed Posts */}
            <div className="space-y-3">
              {feedPosts.map(post => (
                <div key={post.id} className="bg-white rounded-3xl border border-slate-100 p-4 shadow-xs space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 text-[#00C058] font-black text-xs flex items-center justify-center">
                        {post.author.slice(0, 1)}
                      </div>
                      <div>
                        <h5 className="text-xs font-black text-slate-900">{post.author}</h5>
                        <p className="text-[10px] text-slate-400">{post.unit} · {post.time}</p>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed">{post.text}</p>

                  <div className="pt-2 border-t border-slate-100 flex items-center gap-4 text-xs">
                    <button
                      onClick={() => handleToggleLike(post.id)}
                      className={`flex items-center gap-1.5 transition-colors cursor-pointer ${
                        post.liked ? 'text-rose-600 font-bold' : 'text-slate-500 hover:text-rose-600'
                      }`}
                    >
                      <Heart size={14} className={post.liked ? 'fill-rose-600 text-rose-600' : ''} />
                      <span>{post.likes}</span>
                    </button>

                    <button
                      onClick={() => showToast('Opening discussion thread...')}
                      className="flex items-center gap-1.5 text-slate-500 hover:text-blue-600 transition-colors cursor-pointer"
                    >
                      <MessageCircle size={14} />
                      <span>{post.comments} Replies</span>
                    </button>

                    <button
                      onClick={() => showToast('Post link copied!')}
                      className="flex items-center gap-1 text-slate-400 hover:text-slate-700 ml-auto cursor-pointer"
                    >
                      <Share2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* 5.3 POLLS & DECISION VOTING                                  */}
        {/* ============================================================ */}
        {activeTool === 'polls' && (
          <div className="space-y-3.5">
            <div className="flex items-center justify-between px-0.5">
              <h4 className="text-xs font-black text-slate-900">Active Resident Ballots</h4>
              <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
                1 Flat = 1 Vote
              </span>
            </div>

            <div className="space-y-3">
              {POLLS.map(poll => {
                const totalVotes = poll.votes.reduce((a, b) => a + b, 0);
                const userVotedIndex = votedPolls[poll.id];
                const currentTotal = totalVotes + (userVotedIndex !== undefined ? 1 : 0);

                return (
                  <div key={poll.id} className="bg-white rounded-3xl border border-slate-100 p-4 shadow-xs space-y-3">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                          Verified Society Vote
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium">Closes in 3 days</span>
                      </div>
                      <h4 className="text-sm font-black text-slate-900 mt-2 leading-snug">{poll.question}</h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">{poll.desc}</p>
                    </div>

                    <div className="space-y-2">
                      {poll.options.map((opt, i) => {
                        const votes = poll.votes[i] + (userVotedIndex === i ? 1 : 0);
                        const pct = Math.round((votes / currentTotal) * 100);
                        const isSelected = userVotedIndex === i;

                        return (
                          <button
                            key={i}
                            type="button"
                            onClick={() => handleVote(poll.id, i)}
                            className={`w-full p-3 rounded-2xl border text-left relative overflow-hidden transition-all cursor-pointer ${
                              isSelected
                                ? 'border-[#00C058] bg-emerald-50/40 ring-1 ring-[#00C058]'
                                : 'border-slate-100 hover:border-slate-200 bg-slate-50/60'
                            }`}
                          >
                            {/* Animated Progress Bar fill */}
                            <div
                              className={`absolute left-0 top-0 bottom-0 transition-all duration-700 ${
                                isSelected ? 'bg-emerald-200/60' : 'bg-slate-200/50'
                              }`}
                              style={{ width: `${pct}%` }}
                            />

                            <div className="relative z-10 flex items-center justify-between text-xs">
                              <span className={`font-semibold ${isSelected ? 'text-emerald-950 font-bold' : 'text-slate-800'}`}>
                                {opt}
                              </span>
                              <div className="flex items-center gap-2">
                                <span className="font-mono font-black text-slate-900">{pct}%</span>
                                {isSelected && <CheckCircle2 size={14} className="text-[#00C058]" />}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="text-[10px] text-slate-400 font-medium pt-1 flex items-center justify-between border-t border-slate-100">
                      <span>{currentTotal} total verified votes cast</span>
                      <span className="text-emerald-700 font-bold">
                        {userVotedIndex !== undefined ? '✓ Your vote is counted' : 'Tap option to vote'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* 5.4 DIRECTORY VIEW                                           */}
        {/* ============================================================ */}
        {activeTool === 'directory' && (
          <div className="space-y-3.5">
            <div className="flex items-center justify-between px-0.5">
              <h4 className="text-xs font-black text-slate-900">Elected RWA Committee</h4>
              <span className="text-[10px] text-slate-400 font-bold">2026–2028 Term</span>
            </div>

            <div className="space-y-2.5">
              {COMMITTEE.map((m, i) => (
                <div key={i} className="bg-white rounded-3xl border border-slate-100 p-4 shadow-xs flex items-center justify-between">
                  <div className="space-y-0.5">
                    <h5 className="text-xs font-black text-slate-900">{m.name}</h5>
                    <p className="text-[11px] text-emerald-800 font-bold">{m.role}</p>
                    <p className="text-[10px] text-slate-400">{m.unit} · {m.phone}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveCallItem({ name: m.name, phone: m.phone, role: m.role })}
                      className="w-9 h-9 rounded-xl bg-emerald-50 text-[#00C058] flex items-center justify-center hover:bg-emerald-100 transition-all cursor-pointer"
                    >
                      <Phone size={15} />
                    </button>
                    <button
                      onClick={() => showToast(`Starting chat with ${m.name}`)}
                      className="w-9 h-9 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center hover:bg-blue-100 transition-all cursor-pointer"
                    >
                      <MessageCircle size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* 5.5 EMERGENCY HELPLINES VIEW                                 */}
        {/* ============================================================ */}
        {activeTool === 'emergency' && (
          <div className="space-y-3.5">
            <div className="bg-rose-50 border border-rose-200 rounded-3xl p-3.5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-500 text-white flex items-center justify-center shrink-0 shadow-xs">
                <ShieldAlert size={20} />
              </div>
              <div>
                <h5 className="text-xs font-black text-rose-950">Campus Crisis Helplines</h5>
                <p className="text-[11px] text-rose-700 mt-0.5">
                  1-tap instant dialing directly connects to society gate & city emergency services.
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              {HELPLINES.map((h, i) => (
                <div key={i} className="bg-white rounded-3xl border border-slate-100 p-4 shadow-xs flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] font-black uppercase bg-slate-100 text-slate-700 px-2 py-0.2 rounded-md">
                        {h.badge}
                      </span>
                    </div>
                    <h5 className="text-xs font-black text-slate-900 mt-1">{h.name}</h5>
                    <p className="text-[10px] text-slate-400 mt-0.5">{h.desc}</p>
                    <span className="font-mono font-black text-xs text-rose-600 block mt-1">{h.phone}</span>
                  </div>

                  <button
                    onClick={() => setActiveCallItem({ name: h.name, phone: h.phone, role: 'Emergency Helpline' })}
                    className="h-9 px-3.5 bg-rose-600 hover:bg-rose-700 text-white font-black text-xs rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    <Phone size={13} />
                    <span>Call Now</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* ============================================================ */}
      {/* CALL CONFIRMATION MODAL                                      */}
      {/* ============================================================ */}
      <AnimatePresence>
        {activeCallItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCallItem(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 text-center space-y-4 max-w-xs w-full relative z-10 shadow-2xl border border-slate-100"
            >
              <div className="w-14 h-14 bg-emerald-100 text-[#00C058] rounded-2xl mx-auto flex items-center justify-center ring-4 ring-emerald-50">
                <PhoneCall size={28} />
              </div>

              <div>
                <h4 className="text-base font-black text-slate-900">{activeCallItem.name}</h4>
                {activeCallItem.role && (
                  <p className="text-xs text-emerald-800 font-bold mt-0.5">{activeCallItem.role}</p>
                )}
                <p className="text-sm font-mono font-black text-slate-700 mt-1">{activeCallItem.phone}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={() => setActiveCallItem(null)}
                  className="h-10 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    showToast(`Calling ${activeCallItem.phone}...`);
                    setActiveCallItem(null);
                  }}
                  className="h-10 rounded-xl bg-gradient-to-r from-[#00C058] to-[#009643] text-white font-black text-xs hover:brightness-105 cursor-pointer shadow-xs"
                >
                  Dial Now
                </button>
              </div>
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
