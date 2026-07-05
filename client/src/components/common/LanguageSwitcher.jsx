import { useTranslation } from 'react-i18next';
import { supportedLanguages } from '../../i18n/config';
import { Check, X } from 'lucide-react';
import toast from 'react-hot-toast';

export default function LanguageSwitcher({ onClose, fullScreen = false }) {
  const { i18n, t } = useTranslation();

  const handleChange = (code) => {
    i18n.changeLanguage(code);
    toast.success(t('language_changed'));
    onClose?.();
  };

  const content = (
    <div className={fullScreen ? '' : 'absolute right-4 top-14 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 min-w-[200px]'}>
      {!fullScreen && (
        <div className="flex items-center justify-between px-3 py-2 border-b border-gray-100 mb-1">
          <span className="font-display font-semibold text-sm">{t('select_language')}</span>
          <button onClick={onClose}><X size={18} className="text-gray-400" /></button>
        </div>
      )}
      {Object.entries(supportedLanguages).map(([code, { label, nativeLabel }]) => (
        <button
          key={code}
          onClick={() => handleChange(code)}
          className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left transition-colors ${
            i18n.language === code ? 'bg-primary-light text-primary' : 'hover:bg-gray-50'
          }`}
        >
          <div>
            <span className="font-medium">{nativeLabel}</span>
            <span className="text-gray-400 text-sm ml-2">{label}</span>
          </div>
          {i18n.language === code && <Check size={18} className="text-primary" />}
        </button>
      ))}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6">
        <h1 className="text-3xl font-display font-bold text-primary mb-2">VyaparConnect</h1>
        <p className="text-gray-500 mb-8">{t('auth:choose_language')}</p>
        <div className="w-full max-w-sm space-y-2">{content}</div>
      </div>
    );
  }

  return content;
}
