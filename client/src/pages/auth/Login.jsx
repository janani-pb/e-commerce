import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useLoginMutation } from '../../features/api/apiSlice';
import { setCredentials } from '../../features/authSlice';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Login() {
  const { t } = useTranslation('auth');
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(form).unwrap();
      dispatch(setCredentials(res));
      toast.success(t('common:welcome_back') + ', ' + res.user.name);
      navigate('/');
    } catch (err) {
      toast.error(err?.data?.message || 'Login failed');
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-display font-bold text-gray-900">{t('login')}</h2>
      <p className="text-gray-500 text-sm mt-1 mb-6">{t('login_subtitle')}</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 block">{t('email')}</label>
          <input type="email" required className="input-field" value={form.email}
            onChange={e => setForm({...form, email: e.target.value})} />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 block">{t('password')}</label>
          <div className="relative">
            <input type={showPass ? 'text' : 'password'} required className="input-field pr-10"
              value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
            <button type="button" onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>
        <div className="text-right">
          <Link to="/forgot-password" className="text-sm text-primary hover:underline">{t('forgot_password')}</Link>
        </div>
        <button type="submit" disabled={isLoading} className="btn-primary w-full flex items-center justify-center gap-2">
          <LogIn size={18} /> {isLoading ? '...' : t('login')}
        </button>
      </form>
      <p className="text-center text-sm text-gray-500 mt-6">
        {t('no_account')} <Link to="/register" className="text-primary font-medium hover:underline">{t('register')}</Link>
      </p>
    </div>
  );
}