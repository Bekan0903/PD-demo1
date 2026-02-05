
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShieldAlert, Globe } from 'lucide-react';
import { useLanguage } from '../App';
import { Language } from '../translations';

interface NavbarProps {
  onEmergencyClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onEmergencyClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const location = useLocation();

  const handleLangChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLang(e.target.value as Language);
  };

  const navLinks = [
    { label: t('home'), path: '/' },
    { label: t('news'), path: '/news' },
    { label: t('about'), path: '/about' },
    { label: t('services'), path: '/services' },
    { label: t('safety'), path: '/safety' },
    { label: t('missing'), path: '/missing' },
    { label: t('stats'), path: '/stats' },
    { label: t('contact'), path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              <div className="bg-police-blue p-2 rounded-lg">
                <ShieldAlert className="w-8 h-8 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-police-blue leading-tight uppercase tracking-wider">
                  {lang === 'am' ? 'ንፋስ ስልክ ላፍቶ' : 'Nifas Silk Lafto'}
                </span>
                <span className="text-[10px] text-gray-500 font-medium uppercase">
                  {lang === 'am' ? 'ፖሊስ መምሪያ' : 'Police Department'}
                </span>
              </div>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[13px] font-bold transition-colors hover:text-police-blue ${
                  location.pathname === link.path ? 'text-police-blue border-b-2 border-police-blue pb-1' : 'text-gray-600'
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-200">
              <Globe className="w-4 h-4 text-gray-400" />
              <select 
                value={lang} 
                onChange={handleLangChange}
                className="bg-transparent text-xs font-bold text-gray-700 outline-none cursor-pointer"
              >
                <option value="am">አማርኛ</option>
                <option value="en">English</option>
              </select>
            </div>

            <button
              onClick={onEmergencyClick}
              className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-full text-[13px] font-black shadow-lg shadow-red-200 transition-all flex items-center gap-2"
            >
              {t('emergency')}
            </button>
          </div>

          <div className="md:hidden flex items-center space-x-3">
            <select 
              value={lang} 
              onChange={handleLangChange}
              className="text-xs font-bold bg-gray-100 p-2 rounded-lg outline-none"
            >
              <option value="am">አማ</option>
              <option value="en">EN</option>
            </select>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-police-blue"
            >
              {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl">
          <div className="px-4 pt-4 pb-8 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-xl text-base font-bold ${
                  location.pathname === link.path ? 'bg-blue-50 text-police-blue' : 'text-gray-700'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => { setIsOpen(false); onEmergencyClick(); }}
              className="w-full mt-4 bg-red-600 text-white p-4 rounded-xl font-bold"
            >
              {t('emergency')}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
