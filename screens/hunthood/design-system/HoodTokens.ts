// HoodTokens.ts — Hunt Lockdoor Master Design System Tokens
// 2026 UI/UX Pro Max Architecture:
// Minimalism & Swiss Style · Trust & Security · Organic Geometry

import {
  ShieldCheck,
  CreditCard,
  Wrench,
  Waves,
  Users,
  ShieldAlert,
  Car,
  Store,
  type LucideIcon
} from 'lucide-react';

export const LOCKDOOR = {
  // Brand Emerald & Forest (Signature Identity)
  primary:        '#00C058',
  primaryHover:   '#00A34A',
  primaryLight:   '#E8F8EE',
  primaryDark:    '#008A3E',
  forest:         '#062617',
  forestSurface:  '#0A3B24',
  forestBorder:   '#0E4D30',

  // Surfaces & Canvas
  canvas:         '#F4FAF8',
  card:           '#FFFFFF',
  cardSubtle:     '#F8FAFC',
  overlay:        'rgba(15, 23, 42, 0.65)',

  // Typography & Neutrals
  ink:            '#0F172A',
  ink2:           '#1E293B',
  slate:          '#334155',
  muted:          '#64748B',
  faint:          '#94A3B8',
  border:         '#E2E8F0',
  borderLight:    '#F1F5F9',

  // Semantics & Status
  success:        '#00C058',
  successBg:      '#ECFDF3',
  warning:        '#F59E0B',
  warningBg:      '#FFFBEB',
  danger:         '#EF4444',
  dangerBg:       '#FEF2F2',
  info:           '#2563EB',
  infoBg:         '#EFF6FF',
  gold:           '#D97706',
  goldBg:         '#FFFBEB',
  purple:         '#7C3AED',
  purpleBg:       '#F5F3FF',
};

// Backwards-compatible legacy token alias
export const C = {
  red:      LOCKDOOR.danger,
  redDark:  '#DC2626',
  redBg:    LOCKDOOR.dangerBg,
  ink:      LOCKDOOR.ink,
  ink2:     LOCKDOOR.ink2,
  slate:    LOCKDOOR.slate,
  muted:    LOCKDOOR.muted,
  faint:    LOCKDOOR.faint,
  line:     LOCKDOOR.border,
  line2:    LOCKDOOR.borderLight,
  canvas:   LOCKDOOR.canvas,
  card:     LOCKDOOR.card,
  green:    LOCKDOOR.primary,
  greenBg:  LOCKDOOR.primaryLight,
  blue:     LOCKDOOR.info,
  blueBg:   LOCKDOOR.infoBg,
  amber:    LOCKDOOR.warning,
  amberBg:  LOCKDOOR.warningBg,
  purple:   LOCKDOOR.purple,
  purpleBg: LOCKDOOR.purpleBg,
  orange:   '#EA580C',
  orangeBg: '#FFF7ED',
  teal:     '#0D9488',
  tealBg:   '#F0FDFA',
  primary:  LOCKDOOR.primary,
  primaryLight: LOCKDOOR.primaryLight,
  forest:   LOCKDOOR.forest,
};

export const SHADOW = {
  sh1: '0 1px 2px rgba(16, 24, 40, 0.05)',
  sh2: '0 4px 14px rgba(16, 24, 40, 0.06)',
  sh3: '0 18px 44px rgba(16, 24, 40, 0.12)',
  glowEmerald: '0 6px 20px rgba(0, 192, 88, 0.40)',
  glowForest: '0 4px 22px rgba(0, 255, 120, 0.45)',
};

export const RADIUS = {
  sm: 'rounded-lg',    // 8px
  md: 'rounded-xl',    // 12px
  lg: 'rounded-2xl',   // 16px
  xl: 'rounded-[24px]',// 24px
  xxl: 'rounded-[28px]', // 28px
  full: 'rounded-full'
};

export interface ModuleItem {
  id: string;
  num: string;
  name: string;
  subtitle: string;
  route: string;
  color: string;
  colorBg: string;
  features: number;
  badge: string | null;
  icon: LucideIcon;
}

export const MODULES: ModuleItem[] = [
  {
    id: 'gate',
    num: '01',
    name: 'Gate & Security',
    subtitle: 'Visitor Management & Safety Hub',
    route: '/hunthood/gate',
    color: '#7C3AED',
    colorBg: '#F5F3FF',
    features: 6,
    badge: 'Protected',
    icon: ShieldCheck,
  },
  {
    id: 'payments',
    num: '02',
    name: 'Society Payments',
    subtitle: 'Bills, Dues & Payment History',
    route: '/hunthood/payments',
    color: '#2563EB',
    colorBg: '#EFF6FF',
    features: 4,
    badge: '₹3,072 Due',
    icon: CreditCard,
  },
  {
    id: 'helpdesk',
    num: '03',
    name: 'Helpdesk & Services',
    subtitle: 'Raise Tickets & Home Services',
    route: '/hunthood/helpdesk',
    color: '#D97706',
    colorBg: '#FFFBEB',
    features: 4,
    badge: '15m⚡',
    icon: Wrench,
  },
  {
    id: 'amenities',
    num: '04',
    name: 'Amenity Booking',
    subtitle: 'Reserve Club, Pool & More',
    route: '/hunthood/amenities',
    color: '#00C058',
    colorBg: '#E8F8EE',
    features: 3,
    badge: null,
    icon: Waves,
  },
  {
    id: 'community',
    num: '05',
    name: 'Community',
    subtitle: 'Notice Board, Polls & Directory',
    route: '/hunthood/community',
    color: '#EA580C',
    colorBg: '#FFF7ED',
    features: 5,
    badge: '3 New',
    icon: Users,
  },
  {
    id: 'sos',
    num: '06',
    name: 'SOS & Emergency',
    subtitle: 'One-Touch Alert & Family Safety',
    route: '/hunthood/sos',
    color: '#EF4444',
    colorBg: '#FEF2F2',
    features: 2,
    badge: null,
    icon: ShieldAlert,
  },
  {
    id: 'vehicles',
    num: '07',
    name: 'Vehicles & Parking',
    subtitle: 'Registry, EV Charging & Alerts',
    route: '/hunthood/vehicles',
    color: '#0D9488',
    colorBg: '#F0FDFA',
    features: 3,
    badge: '2 Registered',
    icon: Car,
  },
  {
    id: 'marketplace',
    num: '08',
    name: 'Society Marketplace',
    subtitle: 'Buy, Sell & Flatmate Finder',
    route: '/hunthood/marketplace',
    color: '#475569',
    colorBg: '#F8FAFC',
    features: 2,
    badge: '5 New',
    icon: Store,
  },
];

// ──────────────────────────────────────────────────────────────────────────────
// Mobile Haptic Feedback Helper (Web Vibration API)
// ──────────────────────────────────────────────────────────────────────────────
export type HapticType = 'light' | 'medium' | 'heavy' | 'success' | 'warning' | 'error' | 'selection';

export const triggerHaptic = (type: HapticType = 'light'): void => {
  if (typeof window === 'undefined' || typeof navigator === 'undefined' || !navigator.vibrate) {
    return;
  }
  try {
    switch (type) {
      case 'light':
      case 'selection':
        navigator.vibrate(15); // 15ms light tactile tap
        break;
      case 'medium':
        navigator.vibrate(30);
        break;
      case 'heavy':
        navigator.vibrate(50);
        break;
      case 'success':
        navigator.vibrate([15, 40, 25]);
        break;
      case 'warning':
        navigator.vibrate([30, 50, 30]);
        break;
      case 'error':
        navigator.vibrate([50, 60, 50, 60, 50]);
        break;
    }
  } catch {
    // Graceful fallback if device permissions restrict vibration
  }
};

