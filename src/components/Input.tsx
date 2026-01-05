import React, { useId } from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, id, ...props }: InputProps) {
  const generatedId = useId();
  const inputId = id || generatedId;
  
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-[#1a1f2e] mb-2"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={cn(
          'w-full px-4 py-2.5 bg-white border border-[#e2e8f0] rounded-lg',
          'text-[#1a1f2e] placeholder:text-[#718096]',
          'focus:outline-none focus:ring-2 focus:ring-[#2563eb] focus:border-[#2563eb]',
          'transition-all duration-200',
          'hover:border-[#cbd5e1]',
          error && 'border-[#ef4444] focus:ring-[#ef4444] focus:border-[#ef4444]',
          className
        )}
        {...props}
      />
      {error && (
        <p className="mt-1.5 text-sm text-[#ef4444]">{error}</p>
      )}
    </div>
  );
}

