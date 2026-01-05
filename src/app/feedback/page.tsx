'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SectionHeader, Card, Input, Button } from '@/components';
import { useAuth } from '@/lib/use-auth';
import { createFeedback, saveFeedbackToLocalStorage, type FeedbackCategory } from '@/lib/feedback-store';

export default function FeedbackPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState<FeedbackCategory>('Other');
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState<number | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      const feedback = {
        subject,
        category,
        message,
        rating,
      };

      // Save to in-memory store (server-side would handle this via API)
      const newFeedback = createFeedback(feedback);
      
      // Also save to localStorage as backup
      saveFeedbackToLocalStorage(newFeedback);

      // Show success message
      setSuccess(true);
      
      // Reset form
      setSubject('');
      setCategory('Other');
      setMessage('');
      setRating(undefined);

      // Hide success message after 3 seconds
      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    } catch (error) {
      console.error('Error submitting feedback:', error);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-[#4a5568]">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeader
          title="Feedback"
          subtitle="We'd love to hear your thoughts, suggestions, or report any issues"
        />

        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-800 text-sm">
              Thank you for your feedback! We've received your submission and will review it soon.
            </p>
          </div>
        )}

        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Subject"
              type="text"
              placeholder="Brief description of your feedback"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />

            <div>
              <label className="block text-sm font-medium text-[#1a1f2e] mb-2">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as FeedbackCategory)}
                className="w-full px-4 py-2 border border-[#e2e8f0] rounded-lg bg-white text-[#1a1f2e] focus:outline-none focus:ring-2 focus:ring-[#2563eb] focus:border-transparent"
                required
              >
                <option value="Bug">Bug</option>
                <option value="Feature Request">Feature Request</option>
                <option value="Content Issue">Content Issue</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1a1f2e] mb-2">
                Message
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Please provide details about your feedback..."
                rows={6}
                className="w-full px-4 py-2 border border-[#e2e8f0] rounded-lg bg-white text-[#1a1f2e] focus:outline-none focus:ring-2 focus:ring-[#2563eb] focus:border-transparent resize-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1a1f2e] mb-2">
                Rating (Optional)
              </label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setRating(rating === num ? undefined : num)}
                    className={`w-10 h-10 rounded-lg border-2 transition-colors ${
                      rating === num
                        ? 'bg-[#2563eb] border-[#2563eb] text-white'
                        : 'bg-white border-[#e2e8f0] text-[#4a5568] hover:border-[#2563eb]'
                    }`}
                  >
                    {num}
                  </button>
                ))}
                {rating && (
                  <span className="text-sm text-[#4a5568] ml-2">
                    {rating === 5 ? 'Excellent' : rating === 4 ? 'Good' : rating === 3 ? 'Average' : rating === 2 ? 'Poor' : 'Very Poor'}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4">
              <Button
                variant="secondary"
                size="md"
                type="button"
                onClick={() => router.back()}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="md"
                type="submit"
                disabled={loading}
              >
                {loading ? 'Submitting...' : 'Submit Feedback'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}

