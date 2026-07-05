import { useGetAdminStatsQuery } from '../../features/api/apiSlice';
import { Users, Package, ShoppingBag, BadgeCheck } from 'lucide-react';

export default function AdminDashboard() {
  const { data: stats, isLoading } = useGetAdminStatsQuery();
  if (isLoading) return <div className="animate-pulse space-y-4"><div className="h-24 bg-gray-200 rounded-2xl" /></div>;

  const cards = [
    { label: 'Total Users', value: stats?.totalUsers, icon: Users, color: 'bg-blue-50 text-blue-600' },
    { label: 'Products', value: stats?.totalProducts, icon: Package, color: 'bg-green-50 text-green-600' },
    { label: 'Orders', value: stats?.totalOrders, icon: ShoppingBag, color: 'bg-purple-50 text-purple-600' },
    { label: 'Pending Verify', value: stats?.pendingVerifications, icon: BadgeCheck, color: 'bg-orange-50 text-orange-600' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-display font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card p-5">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}><Icon size={20} /></div>
            <p className="text-2xl font-display font-bold">{value || 0}</p>
            <p className="text-sm text-gray-500">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}