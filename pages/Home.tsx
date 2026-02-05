
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, ShieldAlert, FileText, Users, Phone } from 'lucide-react';
import { useLanguage } from '../App';

const Home: React.FC = () => {
  const { t, lang } = useLanguage();

  const quickServices = [
    { title: t('quickReport'), icon: <Shield className="w-6 h-6" />, description: t('quickReportDesc'), path: '/services' },
    { title: t('quickClearance'), icon: <FileText className="w-6 h-6" />, description: t('quickClearanceDesc'), path: '/services' },
    { title: t('quickMissing'), icon: <Users className="w-6 h-6" />, description: t('quickMissingDesc'), path: '/missing' },
    { title: t('quickEmergency'), icon: <Phone className="w-6 h-6" />, description: t('quickEmergencyDesc'), path: '/contact' },
  ];

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?q=80&w=2070&auto=format&fit=crop" 
            className="w-full h-full object-cover brightness-[0.3]"
            alt="Addis Ababa Cityscape"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 backdrop-blur-sm text-blue-300 text-xs font-bold uppercase tracking-widest mb-8">
              <ShieldAlert className="w-4 h-4" />
              {t('protectingNsl')}
            </div>
            <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tight">
              {t('heroTitle')}
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed font-light">
              {t('heroSub')}
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <Link 
                to="/services" 
                className="px-10 py-5 bg-police-blue hover:bg-blue-700 text-white rounded-2xl font-black shadow-2xl shadow-blue-900/40 transition-all flex items-center justify-center gap-3 text-lg"
              >
                {t('onlineServices')} <ArrowRight className="w-6 h-6" />
              </Link>
              <Link 
                to="/about" 
                className="px-10 py-5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 rounded-2xl font-bold transition-all flex items-center justify-center text-lg"
              >
                {t('about')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white py-14 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {[
              { label: t('patrol'), value: '24/7' },
              { label: t('stations'), value: '12' },
              { label: t('integrity'), value: '100%' },
              { label: lang === 'am' ? 'አዲስ አበባ' : 'Addis Ababa', value: lang === 'am' ? 'አዲስ አበባ' : 'Addis Ababa' }
            ].map((stat, i) => (
              <div key={i} className="text-center md:text-left">
                <div className="text-5xl font-black text-police-blue mb-2">{stat.value}</div>
                <div className="text-gray-400 text-xs font-black uppercase tracking-[0.2em]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Services Grid */}
      <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">{t('howCanHelp')}</h2>
          <div className="w-24 h-2 bg-police-blue mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {quickServices.map((service, i) => (
            <Link 
              key={i} 
              to={service.path}
              className="group p-10 bg-white rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              <div className="w-16 h-16 bg-blue-50 text-police-blue rounded-3xl flex items-center justify-center mb-8 group-hover:bg-police-blue group-hover:text-white transition-colors duration-500">
                {service.icon}
              </div>
              <h3 className="text-2xl font-black mb-4 text-gray-900">{service.title}</h3>
              <p className="text-gray-500 text-base mb-8 leading-relaxed font-medium">
                {service.description}
              </p>
              <div className="text-police-blue text-sm font-black flex items-center gap-2 group-hover:gap-4 transition-all uppercase tracking-wider">
                {t('submit')} <ArrowRight className="w-5 h-5" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
