import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  children: React.ReactNode;
}

export function Badge({ variant = 'default', className, children, ...props }: BadgeProps) {
  const variants = {
    default: 'bg-[#f5f7fa] text-[#1a1f2e] border-[#e2e8f0]',
    success: 'bg-[#d1fae5] text-[#065f46] border-[#10b981]/30',
    warning: 'bg-[#fef3c7] text-[#92400e] border-[#f59e0b]/30',
    error: 'bg-[#fee2e2] text-[#991b1b] border-[#ef4444]/30',
    info: 'bg-[#dbeafe] text-[#1e40af] border-[#2563eb]/30',
  };
  
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

