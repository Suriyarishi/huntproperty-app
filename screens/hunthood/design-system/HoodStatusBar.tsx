// HoodStatusBar.tsx — Safe-area spacer for Android/iOS frame status bar
import React from 'react';

interface Props {
  dark?: boolean;
  time?: string;
}

export const HoodStatusBar: React.FC<Props> = ({ dark = false }) => {
  return (
    <div className="h-[34px] bg-transparent shrink-0 pointer-events-none" />
  );
};
