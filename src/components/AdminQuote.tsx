'use client';

import { useState, useEffect } from 'react';
import { Card } from './Card';
import { getQuote, type Quote } from '@/lib/quotes';

export function AdminQuote() {
  const [quote, setQuote] = useState<Quote | null>(null);

  useEffect(() => {
    setQuote(getQuote());
  }, []);

  if (!quote) {
    return null;
  }

  return (
    <Card className="mt-12 bg-gradient-to-r from-[#dbeafe] to-[#e0e7ff] border-[#93c5fd]">
      <div className="text-center py-6">
        <p className="text-lg text-[#1a1f2e] italic mb-2">
          &ldquo;{quote.text}&rdquo;
        </p>
        <p className="text-sm text-[#4a5568] font-medium">
          — {quote.author}
        </p>
      </div>
    </Card>
  );
}

