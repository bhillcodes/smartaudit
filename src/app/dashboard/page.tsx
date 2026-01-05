import { DashboardClient } from '@/components/DashboardClient';
import { requireAuth } from '@/lib/auth';

export default async function Dashboard() {
  await requireAuth();
  return <DashboardClient />;
}
