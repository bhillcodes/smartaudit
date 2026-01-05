import { SectionHeader, Card, Badge, Breadcrumbs } from '@/components';
import { requireRole } from '@/lib/auth';
import { getFeedbackById } from '@/lib/feedback-store';
import { notFound } from 'next/navigation';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function AdminFeedbackDetailPage({ params }: PageProps) {
  await requireRole('admin');
  
  const { id } = await params;
  const feedback = getFeedbackById(id);

  if (!feedback) {
    notFound();
  }

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'Bug':
        return <Badge variant="error">Bug</Badge>;
      case 'Feature Request':
        return <Badge variant="info">Feature Request</Badge>;
      case 'Content Issue':
        return <Badge variant="warning">Content Issue</Badge>;
      default:
        return <Badge variant="default">Other</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'new':
        return <Badge variant="error">New</Badge>;
      case 'reviewed':
        return <Badge variant="warning">Reviewed</Badge>;
      case 'resolved':
        return <Badge variant="success">Resolved</Badge>;
    }
  };

  const getRatingText = (rating?: number) => {
    if (!rating) return 'Not provided';
    switch (rating) {
      case 5:
        return 'Excellent (5/5)';
      case 4:
        return 'Good (4/5)';
      case 3:
        return 'Average (3/5)';
      case 2:
        return 'Poor (2/5)';
      case 1:
        return 'Very Poor (1/5)';
      default:
        return `${rating}/5`;
    }
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Admin', href: '/admin' },
            { label: 'Feedback', href: '/admin/feedback' },
            { label: 'Details' },
          ]}
        />

        <div className="mt-6 flex items-center justify-between">
          <SectionHeader
            title="Feedback Details"
            subtitle="View full feedback submission"
          />
          <Link href="/admin/feedback">
            <Badge variant="default" className="cursor-pointer hover:bg-[#e2e8f0]">
              ← Back to List
            </Badge>
          </Link>
        </div>

        <Card className="mt-8">
          <div className="space-y-6">
            <div className="flex items-start justify-between pb-4 border-b border-[#e2e8f0]">
              <div>
                <h2 className="text-2xl font-semibold text-[#1a1f2e] mb-2">
                  {feedback.subject}
                </h2>
                <div className="flex items-center gap-3">
                  {getCategoryBadge(feedback.category)}
                  {getStatusBadge(feedback.status)}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-[#718096]">Submitted:</span>
                <span className="ml-2 text-[#1a1f2e] font-medium">
                  {formatDate(feedback.submittedAt)}
                </span>
              </div>
              {feedback.submittedBy && (
                <div>
                  <span className="text-[#718096]">Submitted by:</span>
                  <span className="ml-2 text-[#1a1f2e] font-medium">
                    {feedback.submittedBy}
                  </span>
                </div>
              )}
              <div>
                <span className="text-[#718096]">Rating:</span>
                <span className="ml-2 text-[#1a1f2e] font-medium">
                  {getRatingText(feedback.rating)}
                </span>
              </div>
              <div>
                <span className="text-[#718096]">Feedback ID:</span>
                <span className="ml-2 text-[#1a1f2e] font-mono text-xs">
                  {feedback.id}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#e2e8f0]">
              <h3 className="text-lg font-semibold text-[#1a1f2e] mb-3">Message</h3>
              <div className="p-4 bg-[#f5f7fa] rounded-lg border border-[#e2e8f0]">
                <p className="text-[#1a1f2e] whitespace-pre-wrap">{feedback.message}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#e2e8f0]">
              <p className="text-sm text-[#718096] italic">
                Note: Reply functionality will be available in a future update.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

