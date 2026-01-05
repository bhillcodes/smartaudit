import { SectionHeader, Card, Button, Badge } from '@/components';
import { requireRole } from '@/lib/auth';
import { getAllFeedback, type FeedbackCategory, type FeedbackStatus } from '@/lib/feedback-store';
import Link from 'next/link';

export default async function AdminFeedbackPage() {
  await requireRole('admin');
  
  const feedbackList = getAllFeedback();

  const getCategoryBadge = (category: FeedbackCategory) => {
    switch (category) {
      case 'Bug':
        return <Badge variant="error">Bug</Badge>;
      case 'Feature Request':
        return <Badge variant="info">Feature</Badge>;
      case 'Content Issue':
        return <Badge variant="warning">Content</Badge>;
      default:
        return <Badge variant="default">Other</Badge>;
    }
  };

  const getStatusBadge = (status: FeedbackStatus) => {
    switch (status) {
      case 'new':
        return <Badge variant="error">New</Badge>;
      case 'reviewed':
        return <Badge variant="warning">Reviewed</Badge>;
      case 'resolved':
        return <Badge variant="success">Resolved</Badge>;
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getSnippet = (message: string, maxLength: number = 80) => {
    if (message.length <= maxLength) return message;
    return message.substring(0, maxLength) + '...';
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeader
          title="Feedback"
          subtitle="Review user feedback, comments, and feature requests"
        />

        <Card className="mt-8">
          {feedbackList.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-[#4a5568]">No feedback submitted yet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#e2e8f0]">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#1a1f2e]">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#1a1f2e]">Subject</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#1a1f2e]">Category</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#1a1f2e]">Snippet</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#1a1f2e]">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#1a1f2e]">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {feedbackList.map((feedback) => (
                    <tr
                      key={feedback.id}
                      className="border-b border-[#e2e8f0] hover:bg-[#f5f7fa] transition-colors"
                    >
                      <td className="py-3 px-4 text-sm text-[#4a5568]">
                        {formatDate(feedback.submittedAt)}
                      </td>
                      <td className="py-3 px-4 text-sm font-medium text-[#1a1f2e]">
                        {feedback.subject}
                      </td>
                      <td className="py-3 px-4">
                        {getCategoryBadge(feedback.category)}
                      </td>
                      <td className="py-3 px-4 text-sm text-[#4a5568]">
                        {getSnippet(feedback.message)}
                      </td>
                      <td className="py-3 px-4">
                        {getStatusBadge(feedback.status)}
                      </td>
                      <td className="py-3 px-4">
                        <Link href={`/admin/feedback/${feedback.id}`}>
                          <Button variant="ghost" size="sm">
                            View
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
