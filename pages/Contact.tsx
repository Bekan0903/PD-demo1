
import React from 'react';
import { Mail, Phone, MapPin, Clock, Facebook, Twitter, Instagram } from 'lucide-react';
import { useLanguage } from '../App';

const Contact: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gray-900 py-24 text-white text-center">
        <h1 className="text-5xl font-bold mb-6">{t('contactTitle')}</h1>
        <p className="text-gray-400 max-w-2xl mx-auto px-4">{t('contactTagline')}</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Details */}
          <div>
            <h2 className="text-3xl font-bold mb-12 text-gray-900">{t('deptInfo')}</h2>
            
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-blue-50 text-police-blue rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1 text-gray-900">{t('headquarters')}</h4>
                  <p className="text-gray-600">{t('hqAddress')}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center shrink-0">
                  <Phone className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1 text-gray-900">{t('directLines')}</h4>
                  <p className="text-gray-600">Emergency: 991</p>
                  <p className="text-gray-600">Office: +251 11 440 1212</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center shrink-0">
                  <Clock className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1 text-gray-900">{t('officeHours')}</h4>
                  <p className="text-gray-600">{t('monFri')}</p>
                  <p className="text-gray-600">{t('sat')}</p>
                  <p className="text-gray-400 text-sm mt-1">{t('patrolNote')}</p>
                </div>
              </div>
            </div>

            <div className="mt-16">
              <h4 className="font-bold mb-6 text-gray-900">{t('followUs')}</h4>
              <div className="flex gap-4">
                <a href="#" className="p-4 bg-gray-100 text-gray-700 rounded-2xl hover:bg-police-blue hover:text-white transition-all"><Facebook /></a>
                <a href="#" className="p-4 bg-gray-100 text-gray-700 rounded-2xl hover:bg-police-blue hover:text-white transition-all"><Twitter /></a>
                <a href="#" className="p-4 bg-gray-100 text-gray-700 rounded-2xl hover:bg-police-blue hover:text-white transition-all"><Instagram /></a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gray-50 p-10 rounded-[3rem] border border-gray-200">
            <h3 className="text-2xl font-bold mb-8 text-gray-900">{t('sendMsg')}</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2 text-gray-700">{t('firstName')}</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-police-blue bg-white text-gray-900 shadow-sm" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 text-gray-700">{t('lastName')}</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-police-blue bg-white text-gray-900 shadow-sm" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2 text-gray-700">{t('email')}</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-police-blue bg-white text-gray-900 shadow-sm" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2 text-gray-700">{t('reason')}</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-police-blue bg-white text-gray-900 shadow-sm">
                  <option>General Inquiry</option>
                  <option>Community Program Info</option>
                  <option>Career/Recruitment</option>
                  <option>Media/Press Inquiry</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2 text-gray-700">{t('message')}</label>
                <textarea rows={6} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-police-blue bg-white text-gray-900 shadow-sm"></textarea>
              </div>
              <button className="w-full py-4 bg-police-blue text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-900/10">
                {t('submit')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
