'use client';

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useWellness } from '@/lib/context';
import { translations, type TranslationKey } from '@/lib/translations';

interface InfluenceFactorsProps {
  influenceFactors: {
    moodInfluence: number;
    sentimentInfluence: number;
    behaviorInfluence: number;
  };
}

export const InfluenceFactors: React.FC<InfluenceFactorsProps> = ({ influenceFactors }) => {
  const { language } = useWellness();
  const t = (key: TranslationKey) => translations[language][key];

  const data = [
    {
      name: t('moodInfluence'),
      value: Math.round(influenceFactors.moodInfluence * 100),
      color: '#6366f1'
    },
    {
      name: t('sentimentInfluence'),
      value: Math.round(influenceFactors.sentimentInfluence * 100),
      color: '#ec4899'
    },
    {
      name: t('behaviorInfluence'),
      value: Math.round(influenceFactors.behaviorInfluence * 100),
      color: '#14b8a6'
    },
  ];

  return (
    <div className="glass p-6 rounded-lg">
      <h3 className="text-xl font-semibold mb-6 gradient-text">{t('whatInfluenced')}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
          <XAxis dataKey="name" stroke="#a0a0c0" />
          <YAxis stroke="#a0a0c0" />
          <Tooltip 
            formatter={(value) => `${value}%`}
            contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #404060' }}
          />
          <Bar dataKey="value" radius={[8, 8, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-4 space-y-2 text-sm">
        <p className="text-foreground/70">
          {language === 'en'
            ? 'These percentages show how much each factor (mood, sentiment, behavior) contributed to your overall wellness score.'
            : 'ये प्रतिशत दिखाते हैं कि प्रत्येक कारक (मनोदशा, भावना, व्यवहार) आपके समग्र स्वास्थ्य स्कोर में कितना योगदान देता है।'}
        </p>
      </div>
    </div>
  );
};
