import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useAuth } from '../../hooks/useAuth';
import { logout } from '../../features/authSlice';
import VerifiedBadge from '../../components/common/VerifiedBadge';
import { Store, Package, ShoppingBag, PackageCheck, Heart, Globe, LogOut, ChevronRight, Shield } from 'lucide-react';
import { useState } from 'react';
import LanguageSwitcher from '../../components/common/LanguageSwitcher';

export default function Settings() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showLang, setShowLang] = useState(false);

  const handleLogout = () => { dispatch(logout()); navigate('/login'); };

  const menuItems = [
    { to: `/shop/${user?.shopSlug}`, icon: Store, label: t('my_shop') },
    { to: '/my-products', icon: Package, label: t('my_products') },
    { to: '/my-orders', icon: ShoppingBag, label: t('my_orders') },
    { to: '/received-orders', icon: PackageCheck, label: t('received_orders') },
    { to: '/saved-suppliers', icon: Heart, label: t('saved_suppliers') },
  ];

  return (
    <div className="py-4">
      <div className="card p-5 mb-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-primary-light flex items-center justify-center">
            <Store size={24} className="text-primary" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display font-bold text-lg">{user?.shopName}</h2>
              {user?.isVerified && <VerifiedBadge size={18} />}
            </div>
            <p className="text-sm text-gray-500">{user?.name}</p>
          </div>
        </div>
      </div>
      <div className="card divide-y divide-gray-50">
        {menuItems.map(({ to, icon: Icon, label }) => (
          <Link key={to} to={to} className="flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition">
            <div className="flex items-center gap-3"><Icon size={20} className="text-gray-400" /><span className="text-sm font-medium">{label}</span></div>
            <ChevronRight size={16} className="text-gray-300" />
          </Link>
        ))}
        <button onClick={() => setShowLang(!showLang)} className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition">
          <div className="flex items-center gap-3"><Globe size={20} className="text-gray-400" /><span className="text-sm font-medium">{t('select_language')}</span></div>
          <ChevronRight size={16} className="text-gray-300" />
        </button>
        {user?.role === 'admin' && (
          <Link to="/admin" className="flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition">
            <div className="flex items-center gap-3"><Shield size={20} className="text-gray-400" /><span className="text-sm font-medium">Admin Panel</span></div>
            <ChevronRight size={16} className="text-gray-300" />
          </Link>
        )}
      </div>
      {showLang && <div className="mt-3"><LanguageSwitcher onClose={() => setShowLang(false)} /></div>}
      <button onClick={handleLogout} className="w-full mt-4 card flex items-center justify-center gap-2 px-5 py-4 text-red-500 font-medium hover:bg-red-50 transition">
        <LogOut size={18} /> {t('logout')}
      </button>
    </div>
  );
}