
import React from 'react';
import { Target, Eye, Users, ShieldCheck, MapPin } from 'lucide-react';
import { useLanguage } from '../App';

const About: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-white">
      {/* Header */}
      <header className="bg-police-blue py-20 text-white text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('aboutTitle')}</h1>
        <p className="text-blue-100 max-w-2xl mx-auto px-4">{t('aboutSub')}</p>
      </header>

      {/* Mission/Vision */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="bg-blue-50 p-12 rounded-[3rem]">
            <div className="w-16 h-16 bg-police-blue rounded-2xl flex items-center justify-center text-white mb-8">
              <Target className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold mb-6">{t('missionTitle')}</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              {t('missionText')}
            </p>
          </div>
          <div className="bg-gray-50 p-12 rounded-[3rem]">
            <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center text-white mb-8">
              <Eye className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold mb-6">{t('visionTitle')}</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              {t('visionText')}
            </p>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">{t('leadershipTitle')}</h2>
            <p className="text-gray-600">{t('leadershipSub')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="text-center">
                <div className="w-48 h-48 bg-gray-200 rounded-full mx-auto mb-6 overflow-hidden border-4 border-white shadow-lg">
                  <img src={`https://picsum.photos/seed/commander${i}/300/300`} className="w-full h-full object-cover" alt="Officer" />
                </div>
                <h3 className="text-xl font-bold mb-1">Cmdr. Tefera Mamo</h3>
                <p className="text-police-blue font-semibold text-sm uppercase">{t('chiefTitle')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { title: t('integrity'), icon: <ShieldCheck /> },
            { title: t('community'), icon: <Users /> },
            { title: t('accountability'), icon: <Target /> },
            { title: t('service'), icon: <MapPin /> },
          ].map((val, i) => (
            <div key={i} className="text-center p-8 border border-gray-100 rounded-3xl hover:bg-white hover:shadow-xl transition-all">
              <div className="w-12 h-12 bg-blue-50 text-police-blue rounded-full flex items-center justify-center mx-auto mb-4">
                {val.icon}
              </div>
              <h4 className="font-bold text-lg">{val.title}</h4>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
