'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Language } from './translations';
import { AnalysisData, getAnalyses, saveAnalysis, clearAnalyses } from './analysis';

interface WellnessContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  analyses: AnalysisData[];
  addAnalysis: (analysis: AnalysisData) => void;
  clearAllAnalyses: () => void;
}

const WellnessContext = createContext<WellnessContextType | undefined>(undefined);

export const WellnessProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');
  const [analyses, setAnalyses] = useState<AnalysisData[]>(() => {
    if (typeof window !== 'undefined') {
      return getAnalyses();
    }
    return [];
  });

  const addAnalysis = useCallback((analysis: AnalysisData) => {
    saveAnalysis(analysis);
    setAnalyses(prev => [...prev, analysis]);
  }, []);

  const clearAllAnalyses = useCallback(() => {
    clearAnalyses();
    setAnalyses([]);
  }, []);

  return (
    <WellnessContext.Provider value={{ language, setLanguage, analyses, addAnalysis, clearAllAnalyses }}>
      {children}
    </WellnessContext.Provider>
  );
};

export const useWellness = () => {
  const context = useContext(WellnessContext);
  if (!context) {
    throw new Error('useWellness must be used within WellnessProvider');
  }
  return context;
};
