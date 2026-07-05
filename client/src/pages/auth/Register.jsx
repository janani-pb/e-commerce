import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useRegisterMutation } from '../../features/api/apiSlice';
import { setCredentials } from '../../features/authSlice';
import { INDIAN_STATES } from '../../utils/constants';
import { UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Register() {
  const { t } = useTranslation('auth');
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [register, { isLoading }] = useRegisterMutation();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '',
    shopName: '', businessCategories: [],
    address: { city: '', state: '', pincode: '' },
  });

  const update = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setForm({ ...form, [parent]: { ...form[parent], [child]: value } });
    } else {
      setForm({ ...form, [field]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step === 1) return setStep(2);
    try {
      const res = await register(form).unwrap();
      dispatch(setCredentials(res));
      toast.success('Welcome to VyaparConnect!');
      navigate('/');
    } catch (err) {
      toast.error(err?.data?.message || 'Registration failed');
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-display font-bold text-gray-900">{t('register')}</h2>
      <p className="text-gray-500 text-sm mt-1 mb-6">{t('register_subtitle')}</p>
      <div className="flex gap-2 mb-6">
        <div className={`flex-1 h-1 rounded-full ${step >= 1 ? 'bg-primary' : 'bg-gray-200'}`} />
        <div className={`flex-1 h-1 rounded-full ${step >= 2 ? 'bg-primary' : 'bg-gray-200'}`} />
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        {step === 1 ? (<>
          <div><label className="text-sm font-medium text-gray-700 mb-1 block">{t('name')}</label>
            <input required className="input-field" value={form.name} onChange={e => update('name', e.target.value)} /></div>
          <div><label className="text-sm font-medium text-gray-700 mb-1 block">{t('email')}</label>
            <input type="email" required className="input-field" value={form.email} onChange={e => update('email', e.target.value)} /></div>
          <div><label className="text-sm font-medium text-gray-700 mb-1 block">{t('phone')}</label>
            <input type="tel" required className="input-field" value={form.phone} onChange={e => update('phone', e.target.value)} /></div>
          <div><label className="text-sm font-medium text-gray-700 mb-1 block">{t('password')}</label>
            <input type="password" required minLength={6} className="input-field" value={form.password} onChange={e => update('password', e.target.value)} /></div>
          <button type="submit" className="btn-primary w-full">{t('common:next')}</button>
        </>) : (<>
          <div><label className="text-sm font-medium text-gray-700 mb-1 block">{t('shop_name')}</label>
            <input required className="input-field" value={form.shopName} onChange={e => update('shopName', e.target.value)} /></div>
          <div><label className="text-sm font-medium text-gray-700 mb-1 block">{t('city')}</label>
            <input required className="input-field" value={form.address.city} onChange={e => update('address.city', e.target.value)} /></div>
          <div><label className="text-sm font-medium text-gray-700 mb-1 block">{t('state')}</label>
            <select required className="input-field" value={form.address.state} onChange={e => update('address.state', e.target.value)}>
              <option value="">{t('state')}</option>
              {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
            </select></div>
          <div className="flex gap-3">
            <button type="button" onClick={() => setStep(1)} className="btn-secondary flex-1">{t('common:back')}</button>
            <button type="submit" disabled={isLoading} className="btn-primary flex-1 flex items-center justify-center gap-2">
              <UserPlus size={18} /> {isLoading ? '...' : t('register')}
            </button>
          </div>
        </>)}
      </form>
      <p className="text-center text-sm text-gray-500 mt-6">
        {t('have_account')} <Link to="/login" className="text-primary font-medium hover:underline">{t('login')}</Link>
      </p>
    </div>
  );
}