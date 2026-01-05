import { SectionHeader, Card } from '@/components';
import { requireRole } from '@/lib/auth';

export default async function AdminPage() {
  await requireRole('admin');
  
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeader
          title="Admin Dashboard"
          subtitle="Manage users, settings, and system configuration"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          <Card hover>
            <h3 className="text-lg font-semibold text-[#1a1f2e] mb-2">User Management</h3>
            <p className="text-sm text-[#4a5568]">
              Manage user accounts, roles, and permissions.
            </p>
          </Card>
          
          <Card hover>
            <h3 className="text-lg font-semibold text-[#1a1f2e] mb-2">System Settings</h3>
            <p className="text-sm text-[#4a5568]">
              Configure system-wide settings and preferences.
            </p>
          </Card>
          
          <Card hover>
            <h3 className="text-lg font-semibold text-[#1a1f2e] mb-2">Audit Logs</h3>
            <p className="text-sm text-[#4a5568]">
              View system activity and audit logs.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}

