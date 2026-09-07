import React from 'react';
import { SeverityLevel } from '@/types/emergency';
import { formatSeverity } from '@/lib/utils';

interface SeverityBadgeProps {
  severity: SeverityLevel;
  className?: string;
  showIcon?: boolean;
}

export const SeverityBadge: React.FC<SeverityBadgeProps> = ({ severity, className = '' }) => {
  const { label, bg } = formatSeverity(severity);

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${bg} ${className}`}
    >
      <span>{label}</span>
    </span>
  );
};
