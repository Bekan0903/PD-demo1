
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LineChart, Line } from 'recharts';
import { Download, Info, TrendingDown, TrendingUp } from 'lucide-react';
import { CRIME_STATS } from '../constants';
import { useLanguage } from '../App';

const Statistics: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
            <div>
              <h1 className="text-4xl font-black text-gray-900 mb-4">{t('statsTitle')}</h1>
              <p className="text-gray-600 max-w-2xl leading-relaxed">
                {t('statsSub')}
              </p>
            </div>
            <button className="flex items-center gap-2 bg-police-blue text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
              <Download className="w-5 h-5" /> {t('downloadPdf')}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        {/* Trend Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-500 font-bold text-xs uppercase tracking-widest">{t('theftTrend')}</span>
              <TrendingDown className="text-green-500 w-5 h-5" />
            </div>
            <div className="text-4xl font-black text-gray-900 mb-1">-12%</div>
            <p className="text-sm text-gray-500">{t('comparedToQuarter')}</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-500 font-bold text-xs uppercase tracking-widest">{t('satisfactionRate')}</span>
              <TrendingUp className="text-blue-500 w-5 h-5" />
            </div>
            <div className="text-4xl font-black text-gray-900 mb-1">94%</div>
            <p className="text-sm text-gray-500">{t('citizenSatisfaction')}</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-500 font-bold text-xs uppercase tracking-widest">{t('resolvedCases')}</span>
              <TrendingUp className="text-green-500 w-5 h-5" />
            </div>
            <div className="text-4xl font-black text-gray-900 mb-1">2,410</div>
            <p className="text-sm text-gray-500">{t('solvedInNsl')}</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Monthly Crime Distribution */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold mb-8">{t('distributionTitle')}</h3>
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={CRIME_STATS}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} 
                  />
                  <Legend iconType="circle" />
                  <Bar dataKey="theft" fill="#1e3a8a" radius={[4, 4, 0, 0]} name={t('theft')} />
                  <Bar dataKey="assault" fill="#3b82f6" radius={[4, 4, 0, 0]} name={t('assault')} />
                  <Bar dataKey="fraud" fill="#93c5fd" radius={[4, 4, 0, 0]} name={t('fraud')} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Incident Trends */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold mb-8">{t('incidentTrend')}</h3>
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={CRIME_STATS}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} 
                  />
                  <Legend iconType="circle" />
                  <Line type="monotone" dataKey="theft" stroke="#1e3a8a" strokeWidth={4} dot={{ r: 6, fill: '#1e3a8a' }} name={t('totalIncidents')} />
                  <Line type="monotone" dataKey="other" stroke="#eab308" strokeWidth={2} strokeDasharray="5 5" name={t('projected')} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Data Disclaimer */}
        <div className="mt-16 bg-blue-50 p-8 rounded-3xl flex gap-6 border border-blue-100">
          <Info className="w-8 h-8 text-police-blue shrink-0" />
          <p className="text-blue-800 text-sm leading-relaxed">
            <strong>{t('disclaimerTitle')}:</strong> {t('disclaimerText')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
