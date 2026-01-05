import React from 'react';
import { cn } from '@/lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hover?: boolean;
  glow?: boolean;
}

export function Card({ children, className, hover = false, glow = false, ...props }: CardProps) {
  // Check if className contains a custom background color or hover background
  const classNameStr = typeof className === 'string' ? className : '';
  const hasCustomBg = classNameStr && (
    classNameStr.includes('bg-[') || 
    classNameStr.includes('bg-blue-') || 
    classNameStr.includes('bg-pink-') || 
    classNameStr.includes('bg-green-') ||
    classNameStr.includes('bg-purple-') ||
    classNameStr.includes('bg-orange-') ||
    classNameStr.includes('bg-teal-') ||
    classNameStr.includes('bg-yellow-') ||
    classNameStr.includes('bg-indigo-') ||
    classNameStr.includes('bg-mint-') ||
    classNameStr.includes('bg-lavender-') ||
    classNameStr.includes('bg-peach-') ||
    classNameStr.includes('hover:bg-')
  );

  return (
    <div
      className={cn(
        'border border-[#e2e8f0] rounded-xl p-6 transition-all duration-200',
        // Only apply default white bg if no custom background is provided
        !hasCustomBg && 'bg-white',
        // Only apply default hover styles if no custom background is provided
        hover && !hasCustomBg && 'hover:border-[#cbd5e1] hover:bg-[#fafbfc] hover:shadow-lg',
        hover && hasCustomBg && 'hover:border-[#cbd5e1] hover:shadow-lg',
        glow && 'shadow-md shadow-[rgba(37,99,235,0.05)] hover:shadow-[rgba(37,99,235,0.1)]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

