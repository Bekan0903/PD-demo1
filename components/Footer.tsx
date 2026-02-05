
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../App';

const Footer: React.FC = () => {
  const { t, lang } = useLanguage();

  return (
    <footer className="bg-gray-950 text-gray-400 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-3 text-white mb-8">
              <ShieldCheck className="w-10 h-10 text-blue-500" />
              <span className="text-2xl font-black uppercase tracking-tighter">
                {lang === 'am' ? 'ንፋስ ስልክ ላፍቶ' : 'NSL Sub-City Police'}
              </span>
            </Link>
            <p className="text-lg leading-relaxed max-w-md mb-10">
              {t('footerMission')}
            </p>
            <div className="flex space-x-5">
              {[Facebook, Twitter, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 bg-gray-900 rounded-2xl flex items-center justify-center text-white hover:bg-police-blue hover:-translate-y-1 transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-black mb-8 uppercase tracking-widest text-sm">{t('onlineServices')}</h4>
            <ul className="space-y-5 text-base font-medium">
              <li><Link to="/services" className="hover:text-white transition-colors">{t('reportCrime')}</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">{t('clearance')}</Link></li>
              <li><Link to="/missing" className="hover:text-white transition-colors">{t('missing')}</Link></li>
              <li><Link to="/safety" className="hover:text-white transition-colors">{t('safety')}</Link></li>
              <li><Link to="/stats" className="hover:text-white transition-colors">{t('stats')}</Link></li>
            </ul>
          </div>

          {/* Location */}
          <div>
            <h4 className="text-white font-black mb-8 uppercase tracking-widest text-sm">{t('headquarters')}</h4>
            <ul className="space-y-6 text-sm leading-relaxed">
              <li className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-blue-500 shrink-0" />
                <span>{t('hqAddress')}</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-6 h-6 text-blue-500 shrink-0" />
                <span>991 / 011-440-1212</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-6 h-6 text-blue-500 shrink-0" />
                <span>contact@nslpolice.gov.et</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-900 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-bold uppercase tracking-widest text-gray-600">
          <p>© {new Date().getFullYear()} {t('allRightsReserved')}</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">{t('privacyPolicy')}</a>
            <a href="#" className="hover:text-white transition-colors">{t('terms')}</a>
            <a href="#" className="hover:text-white transition-colors">{t('accessibility')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
