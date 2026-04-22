'use client';

import React from 'react';
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import { EmotionBreakdown } from '@/lib/analysis';
import { useWellness } from '@/lib/context';
import { translations, type TranslationKey } from '@/lib/translations';

interface EmotionBreakdownProps {
  emotionBreakdown: EmotionBreakdown;
}

export const EmotionBreakdownChart: React.FC<EmotionBreakdownProps> = ({ emotionBreakdown }) => {
  const { language } = useWellness();
  const t = (key: TranslationKey) => translations[language][key];

  const data = [
    { name: t('stress'), value: emotionBreakdown.stress, color: '#ef4444' },
    { name: t('sadness'), value: emotionBreakdown.sadness, color: '#8b5cf6' },
    { name: t('fatigue'), value: emotionBreakdown.fatigue, color: '#f59e0b' },
    { name: t('motivation'), value: emotionBreakdown.motivation, color: '#14b8a6' },
  ];

  return (
    <div className="glass p-6 rounded-lg">
      <h3 className="text-xl font-semibold mb-6 gradient-text">{t('emotionBreakdown')}</h3>
      <ResponsiveContainer width="100%" height={400}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: ${value}%`}
            outerRadius={120}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `${value}%`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
      <p className="text-sm text-foreground/70 mt-4">{t('emotionBreakdownDesc')}</p>
    </div>
  );
};
