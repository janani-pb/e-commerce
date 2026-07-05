import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';

// Layouts
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';
import AdminLayout from './layouts/AdminLayout';
import ProtectedRoute from './components/common/ProtectedRoute';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import LanguageSelect from './pages/auth/LanguageSelect';
import ForgotPassword from './pages/auth/ForgotPassword';

// Main Pages
import Home from './pages/feed/Home';
import Explore from './pages/feed/Explore';
import ProductDetail from './pages/product/ProductDetail';
import PostProduct from './pages/product/PostProduct';
import EditProduct from './pages/product/EditProduct';
import MyProducts from './pages/product/MyProducts';
import ShopProfile from './pages/shop/ShopProfile';
import MyShop from './pages/shop/MyShop';
import NearbyShops from './pages/shop/NearbyShops';
import SavedSuppliers from './pages/shop/SavedSuppliers';
import MyOrders from './pages/order/MyOrders';
import ReceivedOrders from './pages/order/ReceivedOrders';
import PlaceOrder from './pages/order/PlaceOrder';
import OrderDetail from './pages/order/OrderDetail';
import Conversations from './pages/chat/Conversations';
import ChatRoom from './pages/chat/ChatRoom';
import Settings from './pages/settings/Settings';
import EditProfile from './pages/settings/EditProfile';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ManageCategories from './pages/admin/ManageCategories';

export default function App() {
  const { user } = useAuth();
  const langSelected = localStorage.getItem('vc_langSelected');

  // First-time language selection
  if (!langSelected && !user) {
    return (
      <Routes>
        <Route path="*" element={<LanguageSelect />} />
      </Routes>
    );
  }

  return (
    <Routes>
      {/* Auth Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
        <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/select-language" element={<LanguageSelect />} />
      </Route>

      {/* Main App Routes */}
      <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/search" element={<Explore />} />
        <Route path="/product/:slug" element={<ProductDetail />} />
        <Route path="/post-product" element={<PostProduct />} />
        <Route path="/edit-product/:id" element={<EditProduct />} />
        <Route path="/my-products" element={<MyProducts />} />
        <Route path="/shop/:slug" element={<ShopProfile />} />
        <Route path="/my-shop" element={<MyShop />} />
        <Route path="/nearby" element={<NearbyShops />} />
        <Route path="/saved-suppliers" element={<SavedSuppliers />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/received-orders" element={<ReceivedOrders />} />
        <Route path="/place-order/:productId" element={<PlaceOrder />} />
        <Route path="/orders/:id" element={<OrderDetail />} />
        <Route path="/chat" element={<Conversations />} />
        <Route path="/chat/:id" element={<ChatRoom />} />
        <Route path="/profile" element={<Settings />} />
        <Route path="/edit-profile" element={<EditProfile />} />
      </Route>

      {/* Admin Routes */}
      <Route element={<ProtectedRoute adminOnly><AdminLayout /></ProtectedRoute>}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<ManageUsers />} />
        <Route path="/admin/categories" element={<ManageCategories />} />
      </Route>

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
