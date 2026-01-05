'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface TocItem {
  id: string;
  title: string;
  level: number;
}

interface TableOfContentsProps {
  items: TocItem[];
  className?: string;
}

export function TableOfContents({ items, className }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0% -35% 0%' }
    );

    items.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => {
      items.forEach((item) => {
        const element = document.getElementById(item.id);
        if (element) observer.unobserve(element);
      });
    };
  }, [items]);

  return (
    <nav
      className={cn(
        'hidden lg:block sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto',
        className
      )}
      aria-label="Table of contents"
    >
      <div className="bg-white border border-[#e2e8f0] rounded-xl p-4">
        <h3 className="text-sm font-semibold text-[#1a1f2e] mb-3 uppercase tracking-wide">
          On this page
        </h3>
        <ul className="space-y-1.5">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                href={`#${item.id}`}
                className={cn(
                  'block text-sm py-1 px-2 rounded transition-colors',
                  item.level === 1 && 'font-medium',
                  item.level === 2 && 'pl-4',
                  item.level === 3 && 'pl-6 text-xs',
                  activeId === item.id
                    ? 'text-[#2563eb] bg-[#dbeafe]'
                    : 'text-[#4a5568] hover:text-[#2563eb] hover:bg-[#f5f7fa]'
                )}
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById(item.id);
                  if (element) {
                    const offset = 100;
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - offset;
                    window.scrollTo({
                      top: offsetPosition,
                      behavior: 'smooth',
                    });
                  }
                }}
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

