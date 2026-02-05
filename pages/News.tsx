
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../App';
import { MOCK_NEWS } from '../constants';
import { Facebook, Calendar, MessageCircle, Share2, ExternalLink, RefreshCw, Globe, AlertCircle } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface SocialPost {
  title: string;
  date: string;
  summary: string;
  link: string;
}

const News: React.FC = () => {
  const { t, lang } = useLanguage();
  const [socialNews, setSocialNews] = useState<SocialPost[]>([]);
  const [groundingLinks, setGroundingLinks] = useState<{title: string, uri: string}[]>([]);
  const [isLoadingSocial, setIsLoadingSocial] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSocialNews = async () => {
    setIsLoadingSocial(true);
    setError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // Strict prompt for structured output and translation logic
      const prompt = `
        Look up the 4 most recent public posts from the official Facebook page of the Addis Ababa Police (https://www.facebook.com/Addisababapolice).
        Most posts on this page are in Amharic. 
        
        REQUIRED LANGUAGE: ${lang === 'am' ? 'Amharic (አማርኛ)' : 'English'}.
        If the original post is in Amharic and the required language is English, provide an accurate and professional translation.
        If the required language is Amharic, preserve the original tone and vocabulary used by the Addis Ababa Police.

        Return the results in this EXACT format for each of the 4 posts, separated by "---":
        TITLE: [Short catchy title]
        DATE: [Date of post]
        SUMMARY: [2-3 sentence summary]
        LINK: [Direct URL to the Facebook post]
        ---
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });

      const text = response.text || "";
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      
      // Robust parsing logic using the "---" delimiter
      const postBlocks = text.split('---').filter(block => block.trim().length > 20);
      
      const items: SocialPost[] = postBlocks.map(block => {
        const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
        const findValue = (key: string) => {
          const line = lines.find(l => l.toUpperCase().startsWith(key));
          return line ? line.split(':')[1]?.trim() : '';
        };

        return {
          title: findValue('TITLE') || 'Latest Update',
          date: findValue('DATE') || 'Recently',
          summary: findValue('SUMMARY') || '',
          link: findValue('LINK') || 'https://www.facebook.com/Addisababapolice'
        };
      });

      if (items.length > 0) {
        setSocialNews(items);
      } else {
        // Fallback if parsing fails but text exists
        setError("Failed to parse social feed format.");
      }
      
      // Extract grounding links for mandatory display
      const links = chunks
        .filter(chunk => chunk.web)
        .map(chunk => ({ title: chunk.web!.title, uri: chunk.web!.uri }));
      setGroundingLinks(links);

    } catch (err) {
      console.error("Failed to fetch social news:", err);
      setError("Unable to sync with Facebook at this moment.");
    } finally {
      setIsLoadingSocial(false);
    }
  };

  useEffect(() => {
    fetchSocialNews();
  }, [lang]);

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-black text-gray-900 mb-6 tracking-tight">{t('newsTitle')}</h1>
            <p className="text-xl text-gray-600 leading-relaxed font-medium">
              {t('newsTagline')}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Feed: Local News & Press Releases */}
          <div className="lg:col-span-7 space-y-10">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black text-gray-900 border-l-4 border-police-blue pl-4">{t('localNews')}</h2>
            </div>

            {MOCK_NEWS.map((news) => (
              <article key={news.id} className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group">
                {news.imageUrl && (
                  <div className="h-64 overflow-hidden">
                    <img 
                      src={news.imageUrl} 
                      alt={news.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="p-10">
                  <div className="flex items-center gap-4 mb-4">
                    <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      news.category === 'Alert' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                      {news.category}
                    </span>
                    <div className="flex items-center gap-2 text-gray-400 text-xs font-bold">
                      <Calendar className="w-3 h-3" />
                      {news.date}
                    </div>
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-4 group-hover:text-police-blue transition-colors">
                    {news.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-8 line-clamp-3 font-medium">
                    {news.content}
                  </p>
                  <div className="flex items-center justify-between pt-8 border-t border-gray-100">
                    <button className="text-police-blue font-black text-sm flex items-center gap-2 group-hover:gap-4 transition-all">
                      {t('readMore')} <span>→</span>
                    </button>
                    <div className="flex gap-4 text-gray-400">
                      <Share2 className="w-5 h-5 cursor-pointer hover:text-police-blue transition-colors" />
                      <MessageCircle className="w-5 h-5 cursor-pointer hover:text-police-blue transition-colors" />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Sidebar: AI Live Social Feed */}
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <div className="bg-white rounded-[2.5rem] shadow-lg border border-gray-100 overflow-hidden">
                <div className="bg-[#1877F2] p-8 text-white relative overflow-hidden">
                  {/* Decorative icon */}
                  <Facebook className="absolute -bottom-4 -right-4 w-24 h-24 text-white/10" />
                  
                  <div className="relative z-10 flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <Facebook className="w-6 h-6" />
                      <h3 className="text-xl font-black uppercase tracking-tight">{t('facebookFeed')}</h3>
                    </div>
                    <button 
                      onClick={fetchSocialNews}
                      disabled={isLoadingSocial}
                      className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-colors disabled:opacity-50"
                    >
                      <RefreshCw className={`w-5 h-5 ${isLoadingSocial ? 'animate-spin' : ''}`} />
                    </button>
                  </div>
                  <div className="relative z-10 flex items-center gap-2 text-blue-100 text-xs font-bold">
                    <span className={`w-2 h-2 rounded-full ${isLoadingSocial ? 'bg-yellow-400 animate-pulse' : 'bg-green-400'}`}></span>
                    {isLoadingSocial ? t('syncing') : 'SYNCED LIVE'}
                  </div>
                </div>

                <div className="p-6 space-y-6 max-h-[700px] overflow-y-auto bg-gray-50/50">
                  {isLoadingSocial ? (
                    [1, 2, 3, 4].map(i => (
                      <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 animate-pulse">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                        <div className="h-3 bg-gray-100 rounded w-1/2 mb-6"></div>
                        <div className="space-y-2">
                          <div className="h-3 bg-gray-50 rounded w-full"></div>
                          <div className="h-3 bg-gray-50 rounded w-5/6"></div>
                        </div>
                      </div>
                    ))
                  ) : error ? (
                    <div className="text-center py-12 px-6">
                      <AlertCircle className="w-10 h-10 text-red-400 mx-auto mb-4" />
                      <p className="text-gray-500 text-sm font-bold mb-4">{error}</p>
                      <button 
                        onClick={fetchSocialNews}
                        className="text-police-blue font-black text-xs uppercase underline"
                      >
                        {t('refresh')}
                      </button>
                    </div>
                  ) : socialNews.length > 0 ? (
                    socialNews.map((post, i) => (
                      <div key={i} className="bg-white p-7 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-3.5 h-3.5 text-gray-300" />
                            <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">{post.date}</span>
                          </div>
                          <Facebook className="w-4 h-4 text-blue-100 group-hover:text-blue-200 transition-colors" />
                        </div>
                        <h4 className="font-black text-gray-900 text-lg mb-3 line-clamp-2 leading-tight group-hover:text-police-blue transition-colors">
                          {post.title}
                        </h4>
                        <p className="text-gray-500 text-sm leading-relaxed mb-8 line-clamp-4 font-medium">
                          {post.summary}
                        </p>
                        <a 
                          href={post.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-[#1877F2] text-xs font-black uppercase hover:opacity-80 transition-opacity bg-blue-50 px-4 py-2 rounded-xl"
                        >
                          {t('viewOnFb')} <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-20">
                      <Facebook className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                      <p className="text-gray-400 text-sm font-bold">{t('noSocialNews')}</p>
                    </div>
                  )}
                </div>

                {/* Grounding Links Section (Mandatory for Search Tool) */}
                {groundingLinks.length > 0 && (
                  <div className="p-6 border-t border-gray-100 bg-white">
                    <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <Globe className="w-3 h-3" /> {t('sourceLinks')}
                    </h5>
                    <div className="flex flex-col gap-2">
                      {groundingLinks.slice(0, 3).map((link, i) => (
                        <a 
                          key={i} 
                          href={link.uri} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-[10px] bg-gray-50 px-3 py-2 rounded-xl border border-gray-100 text-gray-500 hover:text-police-blue hover:bg-blue-50 transition-all truncate flex items-center justify-between group"
                        >
                          <span className="truncate">{link.title}</span>
                          <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="p-8 text-center bg-gray-50 border-t border-gray-100">
                  <p className="text-sm text-gray-500 mb-4 font-bold">{t('followFb')}</p>
                  <a 
                    href="https://facebook.com/Addisababapolice" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block px-10 py-4 bg-[#1877F2] text-white rounded-2xl font-black text-sm shadow-xl shadow-blue-200 hover:scale-105 transition-transform"
                  >
                    @AddisAbabaPolice
                  </a>
                </div>
              </div>

              {/* Telegram Promo */}
              <div className="mt-8 bg-police-blue p-8 rounded-[2.5rem] text-white shadow-2xl shadow-blue-900/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Globe className="w-20 h-20" />
                </div>
                <h4 className="text-xl font-bold mb-4 relative z-10">🔔 {lang === 'am' ? 'ማሳሰቢያ' : 'Public Notice'}</h4>
                <p className="text-blue-100 text-sm leading-relaxed mb-8 relative z-10 font-medium">
                  {lang === 'am' 
                    ? 'ለአፋጣኝ የደህንነት መረጃዎች እና የወንጀል ማስጠንቀቂያዎች የእኛን የቴሌግራም ቻናል ይቀላቀሉ።' 
                    : 'Join our official Telegram channel for instantaneous public safety alerts and criminal activity updates.'}
                </p>
                <button className="w-full py-4 bg-white/10 border border-white/20 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/20 transition-all relative z-10">
                  {lang === 'am' ? 'ቻናሉን ይቀላቀሉ' : 'Join Channel'}
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default News;
