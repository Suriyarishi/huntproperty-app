// HoodHeader.tsx — Clean 2026 Modern Native App Header with back, title, subtitle & action pills
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

interface Props {
  title: string;
  onBack?: () => void;
  backRoute?: string;
  rightIcons?: React.ReactNode;
  dark?: boolean;
  subtitle?: string;
}

export const HoodHeader: React.FC<Props> = ({
  title,
  onBack,
  backRoute,
  rightIcons,
  dark = false,
  subtitle,
}) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) onBack();
    else if (backRoute) navigate(backRoute);
    else navigate(-1);
  };

  return (
    <header
      className={`px-4 py-2.5 flex items-center justify-between shrink-0 z-20 border-b select-none transition-colors ${
        dark
          ? 'bg-gray-900 border-gray-800 text-white'
          : 'bg-white border-gray-100 text-gray-900'
      }`}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          onClick={handleBack}
          className={`w-8 h-8 -ml-1 rounded-full flex items-center justify-center transition-all cursor-pointer active:scale-95 ${
            dark
              ? 'text-white hover:bg-white/10'
              : 'text-gray-900 hover:bg-gray-100'
          }`}
          aria-label="Back"
        >
          <ChevronLeft size={22} strokeWidth={2.6} />
        </button>

        <div className="min-w-0">
          <h1 className="text-[17px] font-black tracking-tight leading-tight truncate">
            {title}
          </h1>
          {subtitle && (
            <p className={`text-[11px] font-semibold truncate ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {rightIcons}
      </div>
    </header>
  );
};
