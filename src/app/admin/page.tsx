import { SectionHeader, Card, Button, SimpleChart } from '@/components';
import { AdminQuote } from '@/components/AdminQuote';
import { requireRole } from '@/lib/auth';
import { getPastelCardVariants } from '@/lib/pastel-variants';
import { mockSubscriberCounts } from '@/lib/mockAdminData';

export default async function AdminPage() {
  await requireRole('admin');
  
  // Graph data: Users by Plan
  const usersByPlanData = [
    { label: 'Starter', value: mockSubscriberCounts.starter },
    { label: 'Professional', value: mockSubscriberCounts.professional },
  ];
  
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeader
          title="Admin Dashboard"
          subtitle="Manage users, revenue, and system feedback"
        />
        
        {/* Graph at the top */}
        <Card className="mt-8">
          <h3 className="text-lg font-semibold text-[#1a1f2e] mb-4">Users by Plan</h3>
          <SimpleChart
            data={usersByPlanData}
            height={200}
            color="#2563eb"
            showGrid={true}
          />
        </Card>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          <Card hover className={getPastelCardVariants(0)}>
            <h3 className="text-lg font-semibold text-[#1a1f2e] mb-2">Users</h3>
            <p className="text-sm text-[#4a5568] mb-4">
              View and manage user accounts, track activity, and monitor user engagement across the platform.
            </p>
            <Button variant="primary" size="sm" href="/admin/users" className="w-full">
              View Users
            </Button>
          </Card>
          
          <Card hover className={getPastelCardVariants(1)}>
            <h3 className="text-lg font-semibold text-[#1a1f2e] mb-2">Profits</h3>
            <p className="text-sm text-[#4a5568] mb-4">
              Monitor revenue metrics, subscription trends, and financial performance with detailed analytics.
            </p>
            <Button variant="primary" size="sm" href="/admin/profit" className="w-full">
              View Profits
            </Button>
          </Card>
          
          <Card hover className={getPastelCardVariants(2)}>
            <h3 className="text-lg font-semibold text-[#1a1f2e] mb-2">Feedback</h3>
            <p className="text-sm text-[#4a5568] mb-4">
              Review user feedback, comments, and feature requests to improve the platform experience.
            </p>
            <Button variant="primary" size="sm" href="/admin/feedback" className="w-full">
              View Feedback
            </Button>
          </Card>
        </div>

        {/* Rotating quote at the bottom */}
        <AdminQuote />
      </div>
    </div>
  );
}

