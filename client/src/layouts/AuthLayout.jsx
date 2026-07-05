import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex-1 flex flex-col justify-center px-6 py-8 max-w-md mx-auto w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-display font-bold text-primary">VyaparConnect</h1>
          <p className="text-sm text-gray-500 mt-1">B2B Direct Trade Platform</p>
        </div>
        <Outlet />
      </div>
    </div>
  );
}
