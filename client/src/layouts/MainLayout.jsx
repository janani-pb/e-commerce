import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import BottomNav from '../components/common/BottomNav';

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 pt-16">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
