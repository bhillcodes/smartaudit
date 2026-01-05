import { SectionHeader, Card, Breadcrumbs, SimpleChart, StackedBarChart } from '@/components';
import { requireRole } from '@/lib/auth';
import {
  mockSubscriberCounts,
  calculateMRR,
  revenueThisMonth,
  newUsersThisWeek,
  mockRevenueSeries,
  mockSignupTrend,
} from '@/lib/mockAdminData';
import { getPastelVariant } from '@/lib/pastel-variants';

export default async function AdminProfitsPage() {
  await requireRole('admin');

  const mrr = calculateMRR();

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Admin', href: '/admin' },
            { label: 'Profits' },
          ]}
        />

        <SectionHeader
          title="Profits & Revenue"
          subtitle="Monitor subscription metrics and financial performance"
        />

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mt-8">
          <Card className={getPastelVariant(0)}>
            <h3 className="text-sm font-medium text-[#4a5568] mb-1">Starter Subscribers</h3>
            <p className="text-2xl font-bold text-[#1a1f2e]">{mockSubscriberCounts.starter}</p>
          </Card>

          <Card className={getPastelVariant(1)}>
            <h3 className="text-sm font-medium text-[#4a5568] mb-1">Professional Subscribers</h3>
            <p className="text-2xl font-bold text-[#1a1f2e]">{mockSubscriberCounts.professional}</p>
          </Card>

          <Card className={getPastelVariant(2)}>
            <h3 className="text-sm font-medium text-[#4a5568] mb-1">Estimated MRR</h3>
            <p className="text-2xl font-bold text-[#1a1f2e]">${mrr.toLocaleString()}</p>
          </Card>

          <Card className={getPastelVariant(3)}>
            <h3 className="text-sm font-medium text-[#4a5568] mb-1">Revenue This Month</h3>
            <p className="text-2xl font-bold text-[#1a1f2e]">${revenueThisMonth.toLocaleString()}</p>
          </Card>

          <Card className={getPastelVariant(4)}>
            <h3 className="text-sm font-medium text-[#4a5568] mb-1">New Users This Week</h3>
            <p className="text-2xl font-bold text-[#1a1f2e]">{newUsersThisWeek}</p>
          </Card>
        </div>

        {/* Revenue Chart */}
        <Card className="mt-8">
          <h3 className="text-lg font-semibold text-[#1a1f2e] mb-4">Revenue Over Time</h3>
          <SimpleChart
            data={mockRevenueSeries.map((point) => ({
              label: point.week,
              value: point.revenue,
            }))}
            height={200}
            color="#2563eb"
          />
        </Card>

        {/* Signup Trend Chart */}
        <Card className="mt-8">
          <h3 className="text-lg font-semibold text-[#1a1f2e] mb-4">Starter vs Professional Signups</h3>
          <StackedBarChart
            data={mockSignupTrend.map((item) => ({
              label: item.week,
              starter: item.starter,
              professional: item.professional,
            }))}
            height={200}
          />
        </Card>
      </div>
    </div>
  );
}

