import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { supportedLanguages } from '../../i18n/config';
import { Check } from 'lucide-react';

export default function LanguageSelect() {
  const { i18n, t } = useTranslation('auth');
  const navigate = useNavigate();

  const handleSelect = (code) => {
    i18n.changeLanguage(code);
    localStorage.setItem('vc_langSelected', 'true');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6">
      <h1 className="text-4xl font-display font-bold text-primary mb-1">VyaparConnect</h1>
      <p className="text-gray-500 text-sm mb-10">{t('choose_language')}</p>
      <div className="w-full max-w-sm space-y-2">
        {Object.entries(supportedLanguages).map(([code, { label, nativeLabel }]) => (
          <button key={code} onClick={() => handleSelect(code)}
            className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl border-2 transition-all ${
              i18n.language === code ? 'border-primary bg-primary-light' : 'border-gray-100 hover:border-gray-200'
            }`}>
            <div className="text-left">
              <span className="text-lg font-display font-semibold">{nativeLabel}</span>
              <span className="text-gray-400 text-sm ml-3">{label}</span>
            </div>
            {i18n.language === code && <Check size={20} className="text-primary" />}
          </button>
        ))}
      </div>
      <button onClick={() => { localStorage.setItem('vc_langSelected', 'true'); navigate('/login'); }}
        className="btn-primary mt-8 px-12">{t('continue')}</button>
    </div>
  );
}