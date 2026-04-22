'use client';

import React from 'react';
import { MoodLevel } from '@/lib/analysis';
import { motion } from 'framer-motion';
import { useWellness } from '@/lib/context';
import { translations, type TranslationKey } from '@/lib/translations';

interface MoodSelectorProps {
  value: MoodLevel;
  onChange: (mood: MoodLevel) => void;
}

export const MoodSelector: React.FC<MoodSelectorProps> = ({ value, onChange }) => {
  const { language } = useWellness();
  const t = (key: TranslationKey) => translations[language][key];

  const moods: Array<{ value: MoodLevel; label: string; emoji: string; color: string }> = [
    { value: 'very_happy', label: t('veryHappy'), emoji: '😄', color: '#14b8a6' },
    { value: 'happy', label: t('happy'), emoji: '🙂', color: '#84cc16' },
    { value: 'neutral', label: t('neutral'), emoji: '😐', color: '#64748b' },
    { value: 'sad', label: t('sad'), emoji: '😢', color: '#f59e0b' },
    { value: 'very_sad', label: t('verySad'), emoji: '😢', color: '#ef4444' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {moods.map((mood, i) => (
          <motion.button
            key={mood.value}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05, duration: 0.2 }}
            onClick={() => onChange(mood.value)}
            className={`glass-hover p-4 rounded-lg flex flex-col items-center gap-2 transition-all duration-300 ${
              value === mood.value ? 'ring-2 ring-offset-2 ring-offset-background' : ''
            }`}
            style={{
              ringColor: value === mood.value ? mood.color : 'transparent',
              backgroundColor: value === mood.value ? `${mood.color}20` : undefined,
              borderColor: value === mood.value ? mood.color : undefined,
            }}
          >
            <span className="text-4xl">{mood.emoji}</span>
            <span className="text-xs text-center text-foreground/80">{mood.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};
