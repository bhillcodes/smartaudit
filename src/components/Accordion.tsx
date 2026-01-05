'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  id?: string;
}

export function AccordionItem({ title, children, defaultOpen = false, id }: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-[#e2e8f0] last:border-b-0">
      <button
        id={id}
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-4 text-left focus-visible:outline-2 focus-visible:outline-[#2563eb] focus-visible:outline-offset-2 rounded"
        aria-expanded={isOpen}
      >
        <h3 className="text-lg font-semibold text-[#1a1f2e] pr-4">{title}</h3>
        <svg
          className={cn(
            'w-5 h-5 text-[#4a5568] transition-transform flex-shrink-0',
            isOpen && 'rotate-180'
          )}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="pb-4 text-[#4a5568] prose prose-sm max-w-none">
          {children}
        </div>
      )}
    </div>
  );
}

interface AccordionProps {
  children: React.ReactNode;
  className?: string;
}

export function Accordion({ children, className }: AccordionProps) {
  return (
    <div className={cn('bg-white border border-[#e2e8f0] rounded-xl overflow-hidden', className)}>
      {children}
    </div>
  );
}

