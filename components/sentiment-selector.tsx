'use client';

import React from 'react';
import { SentimentLevel } from '@/lib/analysis';
import { motion } from 'framer-motion';
import { useWellness } from '@/lib/context';
import { translations, type TranslationKey } from '@/lib/translations';

interface SentimentSelectorProps {
  value: SentimentLevel;
  onChange: (sentiment: SentimentLevel) => void;
}

export const SentimentSelector: React.FC<SentimentSelectorProps> = ({ value, onChange }) => {
  const { language } = useWellness();
  const t = (key: TranslationKey) => translations[language][key];

  const sentiments: Array<{ value: SentimentLevel; label: string; icon: string; color: string }> = [
    { value: 'very_positive', label: t('veryPositive'), icon: '⬆️', color: '#14b8a6' },
    { value: 'positive', label: t('positive'), icon: '↗️', color: '#84cc16' },
    { value: 'mixed', label: t('mixed'), icon: '↔️', color: '#64748b' },
    { value: 'negative', label: t('negative'), icon: '↙️', color: '#f59e0b' },
    { value: 'very_negative', label: t('veryNegative'), icon: '⬇️', color: '#ef4444' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {sentiments.map((sentiment, i) => (
          <motion.button
            key={sentiment.value}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05, duration: 0.2 }}
            onClick={() => onChange(sentiment.value)}
            className={`glass-hover p-4 rounded-lg flex flex-col items-center gap-2 transition-all duration-300 ${
              value === sentiment.value ? 'ring-2 ring-offset-2 ring-offset-background' : ''
            }`}
            style={{
              ringColor: value === sentiment.value ? sentiment.color : 'transparent',
              backgroundColor: value === sentiment.value ? `${sentiment.color}20` : undefined,
              borderColor: value === sentiment.value ? sentiment.color : undefined,
            }}
          >
            <span className="text-4xl">{sentiment.icon}</span>
            <span className="text-xs text-center text-foreground/80">{sentiment.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};
