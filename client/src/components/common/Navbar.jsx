import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Search, Globe } from 'lucide-react';
import { useState } from 'react';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar() {
  const { t } = useTranslation();
  const [showLang, setShowLang] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 h-14">
      <div className="max-w-2xl mx-auto px-4 h-full flex items-center justify-between">
        <Link to="/" className="text-xl font-display font-bold text-primary">
          Vyapar<span className="text-secondary">Connect</span>
        </Link>
        <div className="flex items-center gap-2">
          <Link to="/search" className="p-2 rounded-full hover:bg-gray-100 transition">
            <Search size={20} className="text-gray-600" />
          </Link>
          <button onClick={() => setShowLang(!showLang)} className="p-2 rounded-full hover:bg-gray-100 transition">
            <Globe size={20} className="text-gray-600" />
          </button>
        </div>
      </div>
      {showLang && <LanguageSwitcher onClose={() => setShowLang(false)} />}
    </header>
  );
}
