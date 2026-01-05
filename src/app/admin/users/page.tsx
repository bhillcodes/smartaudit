import { SectionHeader, Card, Breadcrumbs } from '@/components';
import { requireRole } from '@/lib/auth';
import { mockUsers, getDaysActive } from '@/lib/mockAdminData';

export default async function AdminUsersPage() {
  await requireRole('admin');
  
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Admin', href: '/admin' },
            { label: 'Users' },
          ]}
        />
        
        <SectionHeader
          title="Users"
          subtitle="Manage user accounts and monitor activity"
        />
        
        <Card className="mt-8">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e2e8f0]">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-[#1a1f2e]">Name</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-[#1a1f2e]">Email</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-[#1a1f2e]">Joined Date</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-[#1a1f2e]">Days Active</th>
                </tr>
              </thead>
              <tbody>
                {mockUsers.map((user, index) => {
                  const daysActive = getDaysActive(user);
                  const joinedDateStr = user.joinedDate.toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  });
                  
                  return (
                    <tr
                      key={user.id}
                      className={`border-b border-[#e2e8f0] ${
                        index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'
                      } hover:bg-[#f5f7fa] transition-colors`}
                    >
                      <td className="py-3 px-4 text-sm text-[#1a1f2e] font-medium">
                        {user.name}
                      </td>
                      <td className="py-3 px-4 text-sm text-[#4a5568]">
                        {user.email}
                      </td>
                      <td className="py-3 px-4 text-sm text-[#4a5568]">
                        {joinedDateStr}
                      </td>
                      <td className="py-3 px-4 text-sm text-[#4a5568]">
                        {daysActive} days
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          
          <div className="mt-4 pt-4 border-t border-[#e2e8f0]">
            <p className="text-sm text-[#4a5568]">
              Showing {mockUsers.length} users
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

