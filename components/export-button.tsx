'use client';

import React, { useState } from 'react';
import { AnalysisData } from '@/lib/analysis';
import { downloadPDF } from '@/lib/pdf-export';
import { useWellness } from '@/lib/context';
import { translations, type TranslationKey } from '@/lib/translations';
import { motion } from 'framer-motion';

interface ExportButtonProps {
  analysis: AnalysisData;
  stats?: any;
}

export const ExportButton: React.FC<ExportButtonProps> = ({ analysis, stats }) => {
  const { language } = useWellness();
  const t = (key: TranslationKey) => translations[language][key];
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      downloadPDF(analysis, stats, language);
      setIsExporting(false);
    }, 500);
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleExport}
      disabled={isExporting}
      className="glass-hover px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2"
    >
      {isExporting ? (
        <>
          <span className="animate-spin">⏳</span>
          {t('exportingReport')}
        </>
      ) : (
        <>
          📥 {t('exportPDF')}
        </>
      )}
    </motion.button>
  );
};
