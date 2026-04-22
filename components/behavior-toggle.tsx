'use client';

import React from 'react';
import { BehaviorType } from '@/lib/analysis';
import { motion } from 'framer-motion';
import { useWellness } from '@/lib/context';
import { translations, type TranslationKey } from '@/lib/translations';

interface BehaviorToggleProps {
  values: BehaviorType[];
  onChange: (behaviors: BehaviorType[]) => void;
}

export const BehaviorToggle: React.FC<BehaviorToggleProps> = ({ values, onChange }) => {
  const { language } = useWellness();
  const t = (key: TranslationKey) => translations[language][key];

  const behaviors: Array<{ value: BehaviorType; label: string; icon: string }> = [
    { value: 'sleeping', label: t('sleeping'), icon: '😴' },
    { value: 'eating', label: t('eating'), icon: '🍽️' },
    { value: 'energy', label: t('energy'), icon: '⚡' },
    { value: 'concentration', label: t('concentration'), icon: '🧠' },
    { value: 'social', label: t('social'), icon: '👥' },
  ];

  const toggleBehavior = (behavior: BehaviorType) => {
    if (values.includes(behavior)) {
      onChange(values.filter(b => b !== behavior));
    } else {
      onChange([...values, behavior]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {behaviors.map((behavior, i) => (
          <motion.button
            key={behavior.value}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05, duration: 0.2 }}
            onClick={() => toggleBehavior(behavior.value)}
            className={`glass-hover p-4 rounded-lg flex flex-col items-center gap-2 transition-all duration-300 ${
              values.includes(behavior.value) ? 'ring-2 ring-offset-2 ring-offset-background ring-accent' : ''
            }`}
            style={{
              backgroundColor: values.includes(behavior.value) ? `var(--accent)20` : undefined,
              borderColor: values.includes(behavior.value) ? 'var(--accent)' : undefined,
            }}
          >
            <span className="text-3xl">{behavior.icon}</span>
            <span className="text-xs text-center text-foreground/80">{behavior.label}</span>
            {values.includes(behavior.value) && (
              <span className="text-xl">✓</span>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
};
