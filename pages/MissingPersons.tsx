
import React, { useState } from 'react';
import { Search, MapPin, Calendar, HelpCircle, ArrowRight, X, Send, User, Phone, FileText, Camera } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MOCK_MISSING } from '../constants';
import { useLanguage } from '../App';

const MissingPersons: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPerson, setSelectedPerson] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [infoSent, setInfoSent] = useState<string | null>(null);
  const navigate = useNavigate();
  const { t } = useLanguage();

  const filtered = MOCK_MISSING.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleInfoClick = (name: string) => {
    setSelectedPerson(name);
    setShowForm(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInfoSent(selectedPerson);
    setShowForm(false);
    setSelectedPerson(null);
    setTimeout(() => setInfoSent(null), 6000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black text-gray-900 mb-2">{t('missing')}</h1>
          <p className="text-gray-500 max-w-xl text-lg">
            {t('missingSubText')}
          </p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder={t('searchPlaceholder')} 
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-police-blue transition-all shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {infoSent && (
        <div className="mb-8 p-6 bg-green-50 border border-green-200 text-green-800 rounded-3xl flex items-center justify-between animate-in slide-in-from-top-4 duration-300 shadow-lg shadow-green-100">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-green-200 rounded-full flex items-center justify-center">
              <Send className="w-5 h-5" />
            </div>
            <p className="font-bold">
              {t('infoReceived')} ({infoSent})
            </p>
          </div>
          <button onClick={() => setInfoSent(null)} className="text-green-600 font-bold hover:underline">{t('cancel')}</button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((person) => (
          <div key={person.id} className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col group">
            <div className="h-80 relative shrink-0 overflow-hidden">
              <img src={person.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={person.name} />
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-black text-police-blue shadow-md uppercase">
                {t('ageLabel')} {person.age}
              </div>
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-2xl font-black mb-4 text-gray-900">{person.name}</h3>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm text-gray-600 font-medium">
                  <MapPin className="w-4 h-4 text-police-blue" />
                  <span>{t('lastSeenLabel')}: {person.location}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600 font-medium">
                  <Calendar className="w-4 h-4 text-police-blue" />
                  <span>{t('dateLabel')}: {person.lastSeen}</span>
                </div>
              </div>
              <p className="text-gray-500 text-sm mb-8 leading-relaxed bg-gray-50/50 p-5 rounded-2xl italic flex-grow border border-gray-100">
                "{person.description}"
              </p>
              <button 
                onClick={() => handleInfoClick(person.name)}
                className="w-full py-4 bg-police-blue text-white rounded-2xl text-[13px] font-black hover:bg-blue-800 transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-3"
              >
                <HelpCircle className="w-4 h-4" /> {t('iHaveInfo')}
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <HelpCircle className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-gray-700">{t('noRecords')}</h3>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-[2.5rem] shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 md:p-12 relative">
            <button 
              onClick={() => setShowForm(false)}
              className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>

            <div className="mb-10">
              <div className="w-16 h-16 bg-blue-50 text-police-blue rounded-2xl flex items-center justify-center mb-6">
                <FileText className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-black text-gray-900 mb-2">{t('missingFormTitle')}</h2>
              <p className="text-gray-500 font-medium">{t('regarding')} <span className="text-police-blue font-bold">{selectedPerson}</span></p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-black mb-3 text-gray-700 flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-400" /> {t('fullName')}
                  </label>
                  <input required type="text" className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-police-blue transition-all outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-black mb-3 text-gray-700 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-400" /> {t('phone')}
                  </label>
                  <input required type="tel" className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-police-blue transition-all outline-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-black mb-3 text-gray-700">{t('relationship')}</label>
                <select className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-police-blue transition-all outline-none cursor-pointer">
                  <option>{t('eyewitness')}</option>
                  <option>{t('relative')}</option>
                  <option>{t('neighbor')}</option>
                  <option>{t('other')}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-black mb-3 text-gray-700">{t('details')}</label>
                <textarea required rows={4} className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-police-blue transition-all outline-none resize-none" placeholder={t('formPlaceholder')}></textarea>
              </div>

              <div className="p-8 bg-blue-50/50 rounded-3xl border-2 border-dashed border-blue-200 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-blue-50 transition-colors">
                <Camera className="w-10 h-10 text-blue-400 mb-4" />
                <p className="text-sm font-bold text-blue-900">{t('upload')}</p>
                <p className="text-xs text-blue-400 mt-2">JPG, PNG, PDF (Max 10MB)</p>
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  type="button" 
                  onClick={() => setShowForm(false)}
                  className="flex-1 py-4 px-6 border border-gray-200 text-gray-600 rounded-2xl font-bold hover:bg-gray-50 transition-colors"
                >
                  {t('cancel')}
                </button>
                <button 
                  type="submit" 
                  className="flex-[2] py-4 px-6 bg-police-blue text-white rounded-2xl font-black shadow-xl shadow-blue-100 hover:bg-blue-800 transition-all flex items-center justify-center gap-3"
                >
                  <Send className="w-5 h-5" /> {t('submit')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <section className="mt-32 bg-police-blue rounded-[3.5rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl shadow-blue-900/40">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-white/10 rounded-full blur-[120px]"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-xl text-center md:text-left">
            <h2 className="text-4xl font-black mb-6">{t('someoneMissing')}</h2>
            <p className="text-blue-100 mb-10 leading-relaxed text-xl">
              {t('someoneMissingSub')}
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <a href="tel:991" className="bg-white text-police-blue px-10 py-5 rounded-2xl font-black text-lg shadow-xl hover:scale-105 transition-transform flex items-center gap-3">
                <Phone className="w-5 h-5" /> {t('call991Now')}
              </a>
              <button 
                onClick={() => navigate('/services')}
                className="bg-white/10 border border-white/30 px-10 py-5 rounded-2xl font-bold hover:bg-white/20 transition-all flex items-center gap-2"
              >
                {t('reportCrime')} <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="hidden lg:block w-72 h-72 bg-white/5 rounded-full border-[10px] border-white/5 animate-pulse"></div>
        </div>
      </section>
    </div>
  );
};

export default MissingPersons;
