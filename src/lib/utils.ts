import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatSeverity(severity: string): { label: string; bg: string; text: string; border: string; dotColor: string } {
  switch (severity) {
    case 'critical':
      return {
        label: '🔴 ACT NOW',
        bg: 'bg-red-50 text-red-900 border-red-200',
        text: 'text-red-800',
        border: 'border-red-300',
        dotColor: 'bg-red-500',
      };
    case 'high':
      return {
        label: '🟠 ACT SOON',
        bg: 'bg-amber-50 text-amber-900 border-amber-200',
        text: 'text-amber-800',
        border: 'border-amber-300',
        dotColor: 'bg-amber-500',
      };
    case 'moderate':
      return {
        label: '🟡 HANDLE TODAY',
        bg: 'bg-yellow-50 text-yellow-900 border-yellow-200',
        text: 'text-yellow-800',
        border: 'border-yellow-300',
        dotColor: 'bg-yellow-500',
      };
    case 'normal':
    default:
      return {
        label: '🟢 WHEN YOU CAN',
        bg: 'bg-emerald-50 text-emerald-900 border-emerald-200',
        text: 'text-emerald-800',
        border: 'border-emerald-300',
        dotColor: 'bg-emerald-500',
      };
  }
}
