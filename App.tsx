
import React, { useState, useEffect, createContext, useContext } from 'react';
import { MemoryRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import PublicSafety from './pages/PublicSafety';
import MissingPersons from './pages/MissingPersons';
import Statistics from './pages/Statistics';
import Contact from './pages/Contact';
import News from './pages/News';
import AIChatBot from './components/AIChatBot';
import { Language, translations } from './translations';

interface LanguageContextType {
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: keyof typeof translations['en']) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('am'); 
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);

  const t = (key: keyof typeof translations['en']) => {
    return translations[lang][key] || translations['en'][key];
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900">
          <Navbar onEmergencyClick={() => setIsEmergencyOpen(true)} />
          
          <main className="flex-grow pt-16">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/safety" element={<PublicSafety />} />
              <Route path="/missing" element={<MissingPersons />} />
              <Route path="/stats" element={<Statistics />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/news" element={<News />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <Footer />
          <AIChatBot />

          {isEmergencyOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center animate-in fade-in zoom-in duration-300">
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-red-600 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-red-700 mb-2">{t('emergencyQuery')}</h2>
                <p className="text-gray-600 mb-8">{t('emergencyNote')}</p>
                <div className="space-y-4">
                  <a href="tel:991" className="block w-full py-4 bg-red-600 text-white text-2xl font-bold rounded-xl hover:bg-red-700 transition-colors">
                    {t('dial991')}
                  </a>
                  <a href="tel:0114401212" className="block w-full py-4 border-2 border-red-600 text-red-600 text-xl font-bold rounded-xl hover:bg-red-50 transition-colors">
                    0114 40 12 12
                  </a>
                </div>
                <button 
                  onClick={() => setIsEmergencyOpen(false)}
                  className="mt-8 text-gray-500 underline text-sm hover:text-gray-700"
                >
                  {t('cancel')}
                </button>
              </div>
            </div>
          )}
        </div>
      </Router>
    </LanguageContext.Provider>
  );
};

export default App;
