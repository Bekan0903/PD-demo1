
import React from 'react';
import { ShieldCheck, AlertCircle, Megaphone, Users } from 'lucide-react';
import { MOCK_NEWS } from '../constants';
import { useLanguage } from '../App';

const PublicSafety: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-white pb-24">
      {/* Hero */}
      <header className="bg-red-600 py-20 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 flex items-center justify-center">
          <AlertCircle className="w-[500px] h-[500px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-black mb-4">{t('safetyTitle')}</h1>
          <p className="text-red-100 max-w-2xl text-lg">{t('safetyTagline')}</p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <div className="flex items-center gap-3 mb-8 border-b border-gray-100 pb-4">
                <Megaphone className="w-6 h-6 text-red-600" />
                <h2 className="text-2xl font-bold">{t('latestAlerts')}</h2>
              </div>
              <div className="space-y-6">
                {MOCK_NEWS.filter(n => n.category === 'Alert').map((alert) => (
                  <div key={alert.id} className="bg-red-50 border-l-4 border-red-600 p-8 rounded-r-3xl flex gap-6 shadow-sm">
                    <AlertCircle className="w-8 h-8 text-red-600 shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-red-600 uppercase tracking-widest">{alert.date}</span>
                      <h3 className="text-xl font-bold text-red-900 mt-1 mb-3">{alert.title}</h3>
                      <p className="text-red-800/80 leading-relaxed mb-4">{alert.content}</p>
                      <button className="text-red-700 font-bold text-sm hover:underline">{t('viewDetails')}</button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-8 border-b border-gray-100 pb-4">
                <ShieldCheck className="w-6 h-6 text-police-blue" />
                <h2 className="text-2xl font-bold">{t('seasonalTips')}</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: t('homeSecurity'), text: t('homeSecurityDesc') },
                  { title: t('trafficAwareness'), text: t('trafficDesc') },
                  { title: t('onlineFraud'), text: t('fraudDesc') },
                  { title: t('neighborhoodWatch'), text: t('watchDesc') }
                ].map((tip, i) => (
                  <div key={i} className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                    <h4 className="font-bold text-police-blue mb-3">{tip.title}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{tip.text}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Programs */}
          <div className="space-y-12">
            <div className="bg-police-blue p-8 rounded-[2.5rem] text-white">
              <Users className="w-10 h-10 mb-6 text-blue-300" />
              <h3 className="text-2xl font-bold mb-4">{t('communityPrograms')}</h3>
              <p className="text-blue-100 text-sm mb-8 leading-relaxed">
                {t('communityTagline')}
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-sm font-medium">
                  <div className="w-1.5 h-1.5 bg-blue-300 rounded-full"></div>
                  {t('neighborhoodWatch')}
                </li>
                <li className="flex items-center gap-3 text-sm font-medium">
                  <div className="w-1.5 h-1.5 bg-blue-300 rounded-full"></div>
                  {t('youthOutreach')}
                </li>
                <li className="flex items-center gap-3 text-sm font-medium">
                  <div className="w-1.5 h-1.5 bg-blue-300 rounded-full"></div>
                  {t('trafficSafetyEd')}
                </li>
              </ul>
              <button className="w-full py-4 bg-white text-police-blue rounded-xl font-bold hover:bg-blue-50 transition-colors">
                {t('applyJoin')}
              </button>
            </div>

            <div className="p-8 bg-gray-50 rounded-[2.5rem] border border-gray-100">
              <h4 className="font-bold mb-4">{t('resources')}</h4>
              <div className="space-y-3">
                <a href="#" className="block p-4 bg-white rounded-2xl text-sm font-bold shadow-sm hover:shadow-md transition-shadow">
                  {t('safetyBrochure')}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicSafety;
