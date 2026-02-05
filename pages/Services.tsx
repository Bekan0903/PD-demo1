
import React, { useState } from 'react';
import { Shield, FileText, Send, CheckCircle, Search, Upload } from 'lucide-react';
import { useLanguage } from '../App';

const Services: React.FC = () => {
  const { t, lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<'report' | 'clearance' | 'verify'>('report');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      <div className="bg-white border-b border-gray-200 pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
            <div>
              <h1 className="text-4xl font-black text-gray-900 mb-2 tracking-tight">{t('digitalPrecinct')}</h1>
              <p className="text-gray-500">{t('servicesTagline')}</p>
            </div>
            <div className="flex bg-gray-100 p-1 rounded-xl">
              <button 
                onClick={() => setActiveTab('report')}
                className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'report' ? 'bg-white text-police-blue shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {t('reportCrime')}
              </button>
              <button 
                onClick={() => setActiveTab('clearance')}
                className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'clearance' ? 'bg-white text-police-blue shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {t('clearance')}
              </button>
              <button 
                onClick={() => setActiveTab('verify')}
                className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'verify' ? 'bg-white text-police-blue shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {t('verify')}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 pt-16">
        {submitted ? (
          <div className="bg-green-50 border-2 border-green-200 p-12 rounded-3xl text-center animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-bold text-green-800 mb-4">{t('successTitle')}</h2>
            <p className="text-green-700 mb-8">{t('successMsg')}</p>
            <button 
              onClick={() => setSubmitted(false)}
              className="bg-police-blue text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors"
            >
              {t('startAnother')}
            </button>
          </div>
        ) : (
          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100">
            {activeTab === 'report' && (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{t('nonEmergencyReport')}</h2>
                    <p className="text-gray-500 text-sm">{t('minorTheftDesc')}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold mb-2 text-gray-700">{t('fullName')}</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-police-blue transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2 text-gray-700">{t('crimeType')}</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-police-blue transition-all font-bold">
                      <option>{t('theft')}</option>
                      <option>{t('assault')}</option>
                      <option>{t('fraud')}</option>
                      <option>{t('other')}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2 text-gray-700">{t('incidentLocation')}</label>
                  <input placeholder={t('locationPlaceholder')} type="text" className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-police-blue transition-all" />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2 text-gray-700">{t('incidentDescription')}</label>
                  <textarea rows={5} className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-police-blue transition-all" placeholder={t('descriptionPlaceholder')}></textarea>
                </div>

                <div className="p-6 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-center">
                  <Upload className="w-8 h-8 text-gray-400 mb-3" />
                  <p className="text-sm font-bold text-gray-600">{t('uploadEvidence')}</p>
                  <p className="text-xs text-gray-400 mt-1">PNG, JPG or PDF up to 10MB</p>
                  <input type="file" className="hidden" id="file-upload" />
                  <label htmlFor="file-upload" className="mt-4 text-sm font-bold text-police-blue cursor-pointer hover:underline">{t('browseFiles')}</label>
                </div>

                <button type="submit" className="w-full py-4 bg-police-blue text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-3">
                  <Send className="w-5 h-5" /> {t('submitReport')}
                </button>
              </form>
            )}

            {activeTab === 'clearance' && (
              <div className="space-y-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-blue-50 text-police-blue rounded-xl flex items-center justify-center">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{t('clearanceTitle')}</h2>
                    <p className="text-gray-500 text-sm">{t('clearanceSub')}</p>
                  </div>
                </div>
                
                <div className="bg-yellow-50 p-6 rounded-2xl border border-yellow-100 mb-8">
                  <p className="text-sm text-yellow-800 font-medium">
                    {t('clearanceNote')}
                  </p>
                </div>

                <div className="space-y-4">
                  <button className="w-full p-6 text-left border border-gray-200 rounded-2xl hover:border-police-blue hover:bg-blue-50/30 transition-all flex items-center justify-between group">
                    <div>
                      <h4 className="font-bold text-lg text-gray-900">{t('startNewApp')}</h4>
                      <p className="text-sm text-gray-500">{t('startAppDesc')}</p>
                    </div>
                    <ArrowRightIcon className="w-5 h-5 text-gray-400 group-hover:text-police-blue transition-colors" />
                  </button>
                  <button className="w-full p-6 text-left border border-gray-200 rounded-2xl hover:border-police-blue hover:bg-blue-50/30 transition-all flex items-center justify-between group">
                    <div>
                      <h4 className="font-bold text-lg text-gray-900">{t('trackRequest')}</h4>
                      <p className="text-sm text-gray-500">{t('trackAppDesc')}</p>
                    </div>
                    <Search className="w-5 h-5 text-gray-400 group-hover:text-police-blue transition-colors" />
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'verify' && (
              <div className="space-y-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gray-50 text-gray-600 rounded-xl flex items-center justify-center">
                    <Search className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{t('vehicleVerify')}</h2>
                    <p className="text-gray-500 text-sm">{t('vehicleVerifySub')}</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
                  <label className="block text-sm font-bold mb-3 uppercase tracking-wider text-gray-500">{t('plateNumber')}</label>
                  <div className="flex gap-4">
                    <input type="text" placeholder="e.g. AA 2-B 12345" className="flex-grow px-4 py-4 rounded-xl border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-police-blue transition-all" />
                    <button className="bg-police-blue text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
                      {t('verify')}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const ArrowRightIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

export default Services;
