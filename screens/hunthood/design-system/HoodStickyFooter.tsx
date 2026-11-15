// HoodStickyFooter.tsx — Sticky action bar at screen bottom
import React from 'react';
import { C } from './HoodTokens';
import { HoodBtn } from './HoodComponents';

interface FooterProps {
  primaryLabel: string;
  onPrimary: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
  primaryDisabled?: boolean;
}

export const HoodStickyFooter: React.FC<FooterProps> = ({
  primaryLabel,
  onPrimary,
  secondaryLabel,
  onSecondary,
  primaryDisabled = false,
}) => {
  return (
    <div
      style={{
        padding: '12px 16px 20px',
        background: C.card,
        borderTop: `1px solid ${C.line}`,
        display: 'flex',
        gap: 12,
        flexShrink: 0,
      }}
    >
      {secondaryLabel && (
        <HoodBtn label={secondaryLabel} onClick={onSecondary} variant="ghost" fullWidth />
      )}
      <HoodBtn label={primaryLabel} onClick={onPrimary} variant="primary" fullWidth disabled={primaryDisabled} />
    </div>
  );
};

