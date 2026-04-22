'use client';

import React from 'react';
import { useWellness } from '@/lib/context';
import { translations, type TranslationKey } from '@/lib/translations';
import { motion } from 'framer-motion';

export const Footer: React.FC = () => {
  const { language } = useWellness();
  const t = (key: TranslationKey) => translations[language][key];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="glass border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="gradient-text text-lg font-bold mb-4">Mental Wellness</h3>
            <p className="text-foreground/70 text-sm leading-relaxed">
              {t('appTagline')}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <h4 className="text-foreground font-semibold mb-4">{t('awareness')}</h4>
            <ul className="space-y-2 text-foreground/70 text-sm">
              <li>{t('tip1')}</li>
              <li>{t('tip2')}</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <h4 className="text-foreground font-semibold mb-4">{t('disclaimer')}</h4>
            <p className="text-foreground/60 text-xs leading-relaxed">
              {t('disclaimer')}
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="border-t border-white/10 pt-8 text-center"
        >
          <p className="text-foreground/60 text-sm">
            © {currentYear} Mental Wellness Analyzer. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};
