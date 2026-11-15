// HoodComponents.tsx — Production-Ready Reusable UI Components for Hunt Lockdoor
// Built with Tailwind CSS, Framer Motion, and Accessible Vector Semantics (UI/UX Pro Max)
import React from 'react';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  Star,
  AlertCircle,
  RotateCcw,
  Sparkles,
  type LucideIcon
} from 'lucide-react';
import { LOCKDOOR, triggerHaptic } from './HoodTokens';

// ─── 1. CHIP / BADGE ──────────────────────────────────────────────────────────
interface ChipProps {
  label: string;
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  size?: 'sm' | 'md';
  dot?: boolean;
  className?: string;
  icon?: LucideIcon;
}

export const HoodChip: React.FC<ChipProps> = ({
  label,
  variant = 'success',
  size = 'md',
  dot = false,
  className = '',
  icon: Icon
}) => {
  const variantStyles = {
    primary: 'bg-[#E8F8EE] text-[#00C058] border-emerald-200/80',
    success: 'bg-[#ECFDF3] text-[#027A48] border-emerald-200/80',
    warning: 'bg-[#FFFBEB] text-[#B54708] border-amber-200/80',
    danger:  'bg-[#FEF2F2] text-[#B42318] border-rose-200/80',
    info:    'bg-[#EFF8FF] text-[#175CD3] border-blue-200/80',
    neutral: 'bg-slate-100 text-slate-700 border-slate-200/80',
  };

  const dotColors = {
    primary: 'bg-[#00C058]',
    success: 'bg-[#027A48]',
    warning: 'bg-[#F79009]',
    danger:  'bg-[#F04438]',
    info:    'bg-[#2E90FA]',
    neutral: 'bg-slate-400',
  };

  const sizeStyles = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-bold border tracking-tight shrink-0 select-none ${sizeStyles} ${variantStyles[variant]} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColors[variant]}`} />}
      {Icon && <Icon size={size === 'sm' ? 10 : 12} strokeWidth={2.6} className="shrink-0" />}
      <span>{label}</span>
    </span>
  );
};

// ─── 2. SECTION HEADER ────────────────────────────────────────────────────────
interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  action?: string;
  onAction?: () => void;
  badge?: string;
  className?: string;
}

export const HoodSectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  action,
  onAction,
  badge,
  className = ''
}) => (
  <div className={`flex items-center justify-between mb-2.5 ${className}`}>
    <div>
      <div className="flex items-center gap-2">
        <h3 className="text-sm font-black text-gray-900 tracking-tight">{title}</h3>
        {badge && (
          <span className="px-1.5 py-0.2 rounded-md bg-[#E8F8EE] text-[#00C058] text-[9.5px] font-black border border-emerald-200/60">
            {badge}
          </span>
        )}
      </div>
      {subtitle && <p className="text-[11px] text-slate-500 font-medium mt-0.5">{subtitle}</p>}
    </div>
    {action && (
      <button
        onClick={onAction}
        className="text-xs font-bold text-[#00C058] hover:text-[#00A34A] flex items-center gap-0.5 cursor-pointer active:scale-95 transition-all"
      >
        <span>{action}</span>
        <ChevronRight size={13} strokeWidth={2.5} />
      </button>
    )}
  </div>
);

// ─── 3. CARD CONTAINER ────────────────────────────────────────────────────────
interface CardProps {
  children: React.ReactNode;
  className?: string;
  accentColor?: string;
  onClick?: () => void;
  hoverEffect?: boolean;
}

export const HoodCard: React.FC<CardProps> = ({
  children,
  className = '',
  accentColor,
  onClick,
  hoverEffect = false,
}) => (
  <div
    onClick={onClick}
    className={`bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden transition-all ${
      hoverEffect ? 'hover:shadow-xs hover:border-slate-300 active:scale-[0.99]' : ''
    } ${onClick ? 'cursor-pointer' : ''} ${className}`}
  >
    {accentColor && <div className="h-1 w-full shrink-0" style={{ backgroundColor: accentColor }} />}
    <div className="p-4">{children}</div>
  </div>
);

// ─── 4. ALERT & LIST ROW ──────────────────────────────────────────────────────
interface AlertRowProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  onClick?: () => void;
  badge?: string;
  badgeVariant?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  className?: string;
}

export const HoodAlertRow: React.FC<AlertRowProps> = ({
  icon,
  title,
  subtitle,
  right,
  onClick,
  badge,
  badgeVariant = 'neutral',
  className = ''
}) => (
  <div
    onClick={onClick}
    className={`p-3.5 flex items-center gap-3 bg-white rounded-2xl border border-slate-200/70 shadow-2xs transition-all ${
      onClick ? 'cursor-pointer hover:border-emerald-300 hover:bg-slate-50/50 active:scale-[0.99]' : ''
    } ${className}`}
  >
    <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-700 flex items-center justify-center shrink-0 border border-slate-100">
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex items-center gap-1.5">
        <h4 className="text-xs font-bold text-gray-900 truncate">{title}</h4>
        {badge && <HoodChip label={badge} variant={badgeVariant} size="sm" />}
      </div>
      {subtitle && <p className="text-[11px] text-slate-500 font-medium truncate mt-0.5">{subtitle}</p>}
    </div>
    {right ?? (
      <ChevronRight size={16} className="text-slate-400 shrink-0" />
    )}
  </div>
);

// ─── 5. ACTION BUTTON (Touch-Target & Accessible) ─────────────────────────────
interface BtnProps {
  label: string;
  onClick?: (e: React.MouseEvent) => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  icon?: LucideIcon;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export const HoodBtn: React.FC<BtnProps> = ({
  label,
  onClick,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  icon: Icon,
  className = '',
  type = 'button'
}) => {
  const variantStyles = {
    primary:   'bg-[#00C058] hover:bg-[#00A34A] text-white shadow-xs focus-visible:ring-2 focus-visible:ring-[#00C058]',
    secondary: 'bg-[#062617] hover:bg-[#03140C] text-white shadow-xs focus-visible:ring-2 focus-visible:ring-[#062617]',
    outline:   'bg-white hover:bg-slate-50 text-gray-900 border border-slate-200/90 shadow-2xs',
    danger:    'bg-[#EF4444] hover:bg-[#DC2626] text-white shadow-xs focus-visible:ring-2 focus-visible:ring-[#EF4444]',
    ghost:     'bg-transparent hover:bg-slate-100/70 text-slate-700',
  };

  const sizeStyles = {
    sm: 'h-9 px-3.5 text-xs rounded-xl min-h-[36px]',
    md: 'h-11 px-4 text-xs font-bold rounded-2xl min-h-[44px]',
    lg: 'h-12 px-5 text-sm font-black rounded-2xl min-h-[48px]',
  };

  return (
    <button
      type={type}
      onClick={(e) => {
        triggerHaptic('light');
        onClick?.(e);
      }}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 font-bold cursor-pointer transition-all active:scale-[0.98] select-none ${
        sizeStyles[size]
      } ${variantStyles[variant]} ${fullWidth ? 'w-full' : ''} ${
        disabled || loading ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''
      } ${className}`}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin shrink-0" />
      ) : Icon ? (
        <Icon size={size === 'sm' ? 14 : 16} strokeWidth={2.4} className="shrink-0" />
      ) : null}
      <span>{label}</span>
    </button>
  );
};

// ─── 6. EMPTY STATE (Clean & Vector-Driven) ───────────────────────────────────
interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const HoodEmpty: React.FC<EmptyStateProps> = ({
  icon: Icon = Sparkles,
  title,
  subtitle,
  actionLabel,
  onAction,
  className = ''
}) => (
  <div className={`p-8 text-center flex flex-col items-center justify-center space-y-3 ${className}`}>
    <div className="w-14 h-14 rounded-2xl bg-[#E8F8EE] text-[#00C058] flex items-center justify-center shadow-2xs border border-emerald-100">
      <Icon size={26} strokeWidth={2.2} />
    </div>
    <div className="max-w-xs">
      <h4 className="text-sm font-black text-gray-900 tracking-tight">{title}</h4>
      {subtitle && <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed">{subtitle}</p>}
    </div>
    {actionLabel && onAction && (
      <HoodBtn label={actionLabel} onClick={onAction} variant="primary" size="sm" className="mt-2" />
    )}
  </div>
);

// ─── 7. SHIMMER SKELETON (Loading State) ──────────────────────────────────────
export const HoodSkeleton: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`animate-pulse bg-slate-200/70 rounded-xl ${className}`} />
);

// ─── 8. ERROR FALLBACK STATE ──────────────────────────────────────────────────
interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export const HoodErrorState: React.FC<ErrorStateProps> = ({
  message = 'Failed to load details. Please check your connection.',
  onRetry,
  className = ''
}) => (
  <div className={`p-5 rounded-2xl bg-rose-50/70 border border-rose-200/80 text-center space-y-2.5 ${className}`}>
    <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
      <AlertCircle size={20} strokeWidth={2.4} />
    </div>
    <div>
      <h4 className="text-xs font-bold text-rose-900">Something went wrong</h4>
      <p className="text-[11px] text-rose-700/90 font-medium mt-0.5">{message}</p>
    </div>
    {onRetry && (
      <button
        onClick={onRetry}
        className="px-3 py-1.5 rounded-xl bg-white text-rose-700 text-xs font-bold border border-rose-200 shadow-2xs hover:bg-rose-50 flex items-center justify-center gap-1.5 mx-auto cursor-pointer"
      >
        <RotateCcw size={12} strokeWidth={2.4} />
        <span>Try Again</span>
      </button>
    )}
  </div>
);

// ─── 9. TOGGLE SWITCH (Accessible iOS/Android Control) ────────────────────────
export const HoodToggle: React.FC<{
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
  disabled?: boolean;
}> = ({ checked, onChange, label, disabled = false }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label || 'Toggle switch'}
    disabled={disabled}
    onClick={() => {
      triggerHaptic('light');
      onChange(!checked);
    }}
    className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#00C058] focus:ring-offset-1 shrink-0 ${
      checked ? 'bg-[#00C058]' : 'bg-slate-300'
    } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
  >
    <motion.span
      layout
      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
      className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-2xs"
      animate={{ x: checked ? 20 : 0 }}
    />
  </button>
);

// ─── 10. VECTOR STAR RATING ───────────────────────────────────────────────────
export const HoodStars: React.FC<{ rating: number; size?: number }> = ({ rating, size = 13 }) => (
  <div className="flex items-center gap-0.5" aria-label={`Rating: ${rating} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        size={size}
        className={star <= rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'}
        strokeWidth={1.5}
      />
    ))}
  </div>
);

// ─── 11. INFO METRIC ROW ──────────────────────────────────────────────────────
export const HoodInfoRow: React.FC<{
  label: string;
  value: string;
  valueColor?: string;
  icon?: LucideIcon;
  copyable?: boolean;
  onCopy?: () => void;
}> = ({ label, value, valueColor = 'text-gray-900', icon: Icon, copyable = false, onCopy }) => (
  <div className="flex items-center justify-between py-2 border-b border-slate-100 last:border-b-0">
    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
      {Icon && <Icon size={13} className="text-slate-400 shrink-0" />}
      <span>{label}</span>
    </div>
    <div className="flex items-center gap-1">
      <span className={`text-xs font-bold ${valueColor}`}>{value}</span>
      {copyable && onCopy && (
        <button
          onClick={onCopy}
          className="p-1 rounded-md text-slate-400 hover:text-slate-700 cursor-pointer"
          title="Copy value"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
          </svg>
        </button>
      )}
    </div>
  </div>
);
