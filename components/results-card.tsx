'use client';

import React, { useState } from 'react';
import { WellnessScore, getRiskLevelColor, getRiskLevelLabel, AnalysisData } from '@/lib/analysis';
import { motion, AnimatePresence } from 'framer-motion';
import { useWellness } from '@/lib/context';
import { translations, type TranslationKey } from '@/lib/translations';
import { CrisisAlert } from './crisis-alert';
import { EmotionBreakdownChart } from './emotion-breakdown';
import { InfluenceFactors } from './influence-factors';
import { WhatIfSimulator } from './what-if-simulator';
import { ExportButton } from './export-button';
import { getAnalysisStats } from '@/lib/analysis';

interface ResultsCardProps {
  score: WellnessScore;
  analysisData?: AnalysisData;
}

export const ResultsCard: React.FC<ResultsCardProps> = ({ score, analysisData }) => {
  const { language } = useWellness();
  const t = (key: TranslationKey) => translations[language][key];
  const [activeTab, setActiveTab] = useState<'overview' | 'emotion' | 'influence' | 'simulator'>('overview');
  const stats = analysisData ? getAnalysisStats() : null;

  const riskColor = getRiskLevelColor(score.riskLevel);
  const riskLabel = getRiskLevelLabel(score.riskLevel, language);

  const metrics = [
    {
      label: 'Mood',
      value: score.moodScore,
      color: '#6366f1',
    },
    {
      label: 'Sentiment',
      value: score.sentimentScore,
      color: '#ec4899',
    },
    {
      label: 'Behavior',
      value: score.behaviorScore,
      color: '#14b8a6',
    },
  ];

  const getRiskDescription = () => {
    switch (score.riskLevel) {
      case 'green':
        return t('greenDesc');
      case 'yellow':
        return t('yellowDesc');
      case 'red':
        return t('redDesc');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass p-8 rounded-lg space-y-8"
    >
      {/* Crisis Alert */}
      <CrisisAlert isVisible={score.isCrisisDetected} />

      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4">{t('resultsTitle')}</h2>
      </div>

      {/* Risk Level Circle */}
      <div className="flex justify-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
          className="relative w-32 h-32 rounded-full flex items-center justify-center"
          style={{
            background: `conic-gradient(${riskColor}, transparent)`,
            padding: '2px',
          }}
        >
          <div
            className="w-full h-full rounded-full flex items-center justify-center flex-col gap-2"
            style={{ backgroundColor: 'var(--card)' }}
          >
            <span
              className="text-5xl font-bold"
              style={{ color: riskColor }}
            >
              {Math.round(score.overallScore * 100)}%
            </span>
            <span
              className="text-sm font-semibold"
              style={{ color: riskColor }}
            >
              {riskLabel}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Description */}
      <div className="text-center">
        <p className="text-foreground/80">{getRiskDescription()}</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-4">
        {metrics.map((metric, i) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1, duration: 0.3 }}
            className="glass-hover p-4 rounded-lg text-center"
          >
            <div className="text-sm text-foreground/70 mb-2">{metric.label}</div>
            <div className="w-full bg-white/5 rounded-full h-2 mb-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${metric.value * 100}%` }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.8, ease: 'easeOut' }}
                className="h-full rounded-full"
                style={{ backgroundColor: metric.color }}
              />
            </div>
            <div
              className="text-lg font-semibold"
              style={{ color: metric.color }}
            >
              {Math.round(metric.value * 100)}%
            </div>
          </motion.div>
        ))}
      </div>

      {/* Risk Level Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.3 }}
        className="text-center"
      >
        <div className="text-sm text-foreground/70">{t('riskLevel')}</div>
        <div
          className="inline-block px-4 py-2 rounded-full font-semibold text-white mt-2"
          style={{ backgroundColor: riskColor }}
        >
          {riskLabel}
        </div>
      </motion.div>

      {/* Tab Navigation */}
      <div className="flex gap-2 flex-wrap justify-center pt-4 border-t border-white/10">
        <button
          onClick={() => setActiveTab('emotion')}
          className={`px-4 py-2 rounded-lg transition-all ${
            activeTab === 'emotion'
              ? 'glass-hover bg-indigo-500/30 border-indigo-400'
              : 'glass'
          }`}
        >
          📊 {t('emotionBreakdown')}
        </button>
        <button
          onClick={() => setActiveTab('influence')}
          className={`px-4 py-2 rounded-lg transition-all ${
            activeTab === 'influence'
              ? 'glass-hover bg-pink-500/30 border-pink-400'
              : 'glass'
          }`}
        >
          📈 {t('whatInfluenced')}
        </button>
        <button
          onClick={() => setActiveTab('simulator')}
          className={`px-4 py-2 rounded-lg transition-all ${
            activeTab === 'simulator'
              ? 'glass-hover bg-teal-500/30 border-teal-400'
              : 'glass'
          }`}
        >
          🔄 {t('whatIfSimulator')}
        </button>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'emotion' && (
          <motion.div
            key="emotion"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <EmotionBreakdownChart emotionBreakdown={score.emotionBreakdown} />
          </motion.div>
        )}

        {activeTab === 'influence' && (
          <motion.div
            key="influence"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <InfluenceFactors influenceFactors={score.influenceFactors} />
          </motion.div>
        )}

        {activeTab === 'simulator' && analysisData && (
          <motion.div
            key="simulator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <WhatIfSimulator
              currentMood={analysisData.mood}
              currentSentiment={analysisData.sentiment}
              currentBehaviors={analysisData.behaviors}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Export Button */}
      {analysisData && (
        <div className="text-center pt-4">
          <ExportButton analysis={analysisData} stats={stats} />
        </div>
      )}
    </motion.div>
  );
};
