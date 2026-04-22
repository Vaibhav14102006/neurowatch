'use client';

import React, { useState, useMemo } from 'react';
import { MoodLevel, SentimentLevel, BehaviorType, calculateWellnessScore } from '@/lib/analysis';
import { useWellness } from '@/lib/context';
import { translations, type TranslationKey } from '@/lib/translations';
import { motion } from 'framer-motion';

interface WhatIfSimulatorProps {
  currentMood: MoodLevel;
  currentSentiment: SentimentLevel;
  currentBehaviors: BehaviorType[];
}

export const WhatIfSimulator: React.FC<WhatIfSimulatorProps> = ({
  currentMood,
  currentSentiment,
  currentBehaviors,
}) => {
  const { language } = useWellness();
  const t = (key: TranslationKey) => translations[language][key];

  const [simulatedMood, setSimulatedMood] = useState<MoodLevel>(currentMood);
  const [simulatedSentiment, setSimulatedSentiment] = useState<SentimentLevel>(currentSentiment);
  const [simulatedBehaviors, setSimulatedBehaviors] = useState<BehaviorType[]>(currentBehaviors);

  const moodOptions: { value: MoodLevel; label: string }[] = [
    { value: 'very_happy', label: t('veryHappy') },
    { value: 'happy', label: t('happy') },
    { value: 'neutral', label: t('neutral') },
    { value: 'sad', label: t('sad') },
    { value: 'very_sad', label: t('verySad') },
  ];

  const sentimentOptions: { value: SentimentLevel; label: string }[] = [
    { value: 'very_positive', label: t('veryPositive') },
    { value: 'positive', label: t('positive') },
    { value: 'mixed', label: t('mixed') },
    { value: 'negative', label: t('negative') },
    { value: 'very_negative', label: t('veryNegative') },
  ];

  const behaviorOptions: { value: BehaviorType; label: string }[] = [
    { value: 'sleeping', label: t('sleeping') },
    { value: 'eating', label: t('eating') },
    { value: 'energy', label: t('energy') },
    { value: 'concentration', label: t('concentration') },
    { value: 'social', label: t('social') },
  ];

  const toggleBehavior = (behavior: BehaviorType) => {
    setSimulatedBehaviors(prev =>
      prev.includes(behavior)
        ? prev.filter(b => b !== behavior)
        : [...prev, behavior]
    );
  };

  const currentScore = useMemo(() => 
    calculateWellnessScore(currentMood, currentSentiment, currentBehaviors),
    [currentMood, currentSentiment, currentBehaviors]
  );

  const projectedScore = useMemo(() =>
    calculateWellnessScore(simulatedMood, simulatedSentiment, simulatedBehaviors),
    [simulatedMood, simulatedSentiment, simulatedBehaviors]
  );

  const scoreChange = ((projectedScore.overallScore - currentScore.overallScore) * 100).toFixed(1);
  const isImprovement = projectedScore.overallScore > currentScore.overallScore;

  return (
    <div className="glass p-6 rounded-lg">
      <h3 className="text-xl font-semibold mb-4 gradient-text">{t('whatIfSimulator')}</h3>
      <p className="text-sm text-foreground/70 mb-6">{t('simulatorDesc')}</p>

      <div className="space-y-6">
        {/* Mood Slider */}
        <div>
          <label className="block text-sm font-medium mb-3">{t('moodQuestion')}</label>
          <div className="flex gap-2 flex-wrap">
            {moodOptions.map(option => (
              <button
                key={option.value}
                onClick={() => setSimulatedMood(option.value)}
                className={`px-4 py-2 rounded-lg transition-all ${
                  simulatedMood === option.value
                    ? 'glass-hover bg-indigo-500/30 border-indigo-400'
                    : 'glass'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sentiment Slider */}
        <div>
          <label className="block text-sm font-medium mb-3">{t('sentimentQuestion')}</label>
          <div className="flex gap-2 flex-wrap">
            {sentimentOptions.map(option => (
              <button
                key={option.value}
                onClick={() => setSimulatedSentiment(option.value)}
                className={`px-4 py-2 rounded-lg transition-all ${
                  simulatedSentiment === option.value
                    ? 'glass-hover bg-pink-500/30 border-pink-400'
                    : 'glass'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Behavior Toggles */}
        <div>
          <label className="block text-sm font-medium mb-3">{t('adjustBehaviors')}</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {behaviorOptions.map(option => (
              <button
                key={option.value}
                onClick={() => toggleBehavior(option.value)}
                className={`px-3 py-2 rounded-lg text-sm transition-all ${
                  simulatedBehaviors.includes(option.value)
                    ? 'glass-hover bg-red-500/30 border-red-400'
                    : 'glass'
                }`}
              >
                {simulatedBehaviors.includes(option.value) ? '✓ ' : ''}
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Score Comparison */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-gradient-to-r from-blue-900/20 to-indigo-900/20 border border-blue-500/30 rounded-lg p-4 mt-6"
        >
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-xs text-foreground/60 mb-1">
                {language === 'en' ? 'Current' : 'वर्तमान'}
              </p>
              <p className="text-2xl font-bold gradient-text">
                {(currentScore.overallScore * 100).toFixed(0)}%
              </p>
            </div>
            <div className="flex items-center justify-center">
              <span className={`text-lg ${isImprovement ? 'text-green-400' : 'text-red-400'}`}>
                {isImprovement ? '↑' : '↓'} {Math.abs(scoreChange || 0)}%
              </span>
            </div>
            <div>
              <p className="text-xs text-foreground/60 mb-1">{t('projectedScore')}</p>
              <p className="text-2xl font-bold gradient-text">
                {(projectedScore.overallScore * 100).toFixed(0)}%
              </p>
            </div>
          </div>
        </motion.div>

        <p className="text-xs text-foreground/50 italic">{t('simulatorNote')}</p>
      </div>
    </div>
  );
};
