'use client';

import React from 'react';
import { useWellness } from '@/lib/context';
import { translations, type TranslationKey } from '@/lib/translations';
import { motion } from 'framer-motion';

interface CrisisAlertProps {
  isVisible: boolean;
}

export const CrisisAlert: React.FC<CrisisAlertProps> = ({ isVisible }) => {
  const { language } = useWellness();
  const t = (key: TranslationKey) => translations[language][key];

  const helplines = [
    {
      country: 'USA/Canada',
      name: '988 Suicide & Crisis Lifeline',
      number: 'Call 988',
      website: 'www.988lifeline.org'
    },
    {
      country: 'India',
      name: 'AASRA',
      number: '+91-22-27546669',
      website: 'www.aasra.info'
    },
    {
      country: 'India',
      name: 'iCall',
      number: '9152987821',
      website: 'www.icallhelpline.org'
    },
    {
      country: 'UK',
      name: 'Samaritans',
      number: '116 123',
      website: 'www.samaritans.org'
    },
  ];

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full"
    >
      <div className="bg-gradient-to-r from-red-900/20 to-red-800/20 border-2 border-red-500 rounded-lg p-6 mb-6">
        <div className="flex items-start gap-4">
          <div className="text-3xl">⚠️</div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-red-400 mb-2">{t('crisisAlert')}</h3>
            <p className="text-foreground/80 mb-4">{t('crisisWarning')}</p>
            
            <div className="bg-background/40 rounded p-4 mb-4">
              <h4 className="font-semibold text-red-300 mb-3">{t('crisisHelplines')}</h4>
              <div className="space-y-3">
                {helplines.map((helpline, idx) => (
                  <div key={idx} className="text-sm">
                    <p className="font-medium text-foreground">{helpline.name} ({helpline.country})</p>
                    <p className="text-foreground/70">📞 {helpline.number}</p>
                    <p className="text-foreground/70">🌐 {helpline.website}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-foreground/60 italic">
              {language === 'en' 
                ? 'If you are in immediate danger, please call emergency services (911 in USA, 112 in India) or go to the nearest hospital.'
                : 'यदि आप तत्काल खतरे में हैं, तो कृपया आपातकालीन सेवाओं को कॉल करें (USA में 911, भारत में 112) या निकटतम अस्पताल जाएं।'}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
