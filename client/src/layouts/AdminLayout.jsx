import { Outlet, NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LayoutDashboard, Users, Tags, ArrowLeft } from 'lucide-react';

export default function AdminLayout() {
  const { t } = useTranslation();
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-100'}`;

  return (
    <div className="min-h-screen bg-background flex">
      <aside className="w-64 bg-white border-r border-gray-100 p-4 hidden md:block">
        <h2 className="text-xl font-display font-bold text-primary mb-6 px-4">Admin Panel</h2>
        <nav className="space-y-1">
          <NavLink to="/admin" end className={linkClass}><LayoutDashboard size={20} /> Dashboard</NavLink>
          <NavLink to="/admin/users" className={linkClass}><Users size={20} /> Users</NavLink>
          <NavLink to="/admin/categories" className={linkClass}><Tags size={20} /> Categories</NavLink>
          <NavLink to="/" className={linkClass}><ArrowLeft size={20} /> Back to App</NavLink>
        </nav>
      </aside>
      <main className="flex-1 p-4 md:p-8 max-w-5xl">
        <Outlet />
      </main>
    </div>
  );
}
