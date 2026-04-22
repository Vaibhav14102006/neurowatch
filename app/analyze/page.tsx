'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { MoodSelector } from '@/components/mood-selector';
import { SentimentSelector } from '@/components/sentiment-selector';
import { BehaviorToggle } from '@/components/behavior-toggle';
import { ResultsCard } from '@/components/results-card';
import { useWellness } from '@/lib/context';
import { translations, type TranslationKey } from '@/lib/translations';
import { MoodLevel, SentimentLevel, BehaviorType, calculateWellnessScore, AnalysisData } from '@/lib/analysis';
import { ContainerScroll } from '@/components/ui/container-scroll-animation';

export default function AnalyzePage() {
  const router = useRouter();
  const { language, addAnalysis } = useWellness();
  const t = (key: TranslationKey) => translations[language][key];

  const [step, setStep] = useState(1);
  const [mood, setMood] = useState<MoodLevel>('neutral');
  const [sentiment, setSentiment] = useState<SentimentLevel>('mixed');
  const [behaviors, setBehaviors] = useState<BehaviorType[]>([]);
  const [results, setResults] = useState<AnalysisData | null>(null);

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Calculate wellness score
      const score = calculateWellnessScore(mood, sentiment, behaviors);
      const analysis: AnalysisData = { mood, sentiment, behaviors, score };
      addAnalysis(analysis);
      setResults(analysis);
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleNewAnalysis = () => {
    setStep(1);
    setMood('neutral');
    setSentiment('mixed');
    setBehaviors([]);
    setResults(null);
  };

  if (results) {
    return (
      <main className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <ResultsCard score={results.score} analysisData={results} />

            <div className="flex gap-4 justify-center pt-8">
              <button
                onClick={handleNewAnalysis}
                className="bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                {t('next')} {t('analyze')}
              </button>
              <button
                onClick={() => router.push('/dashboard')}
                className="glass-hover px-6 py-2 rounded-lg font-semibold"
              >
                {t('viewReport')}
              </button>
            </div>
          </motion.div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Container Scroll Animation Section */}
      <div className="pb-20">
        <ContainerScroll
          titleComponent={
            <>
              <h2 className="text-4xl md:text-5xl font-semibold text-white mb-4">
                {language === 'en' 
                  ? 'Complete Your Wellness Assessment'
                  : 'अपना कल्याण मूल्यांकन पूरा करें'}
              </h2>
              <p className="text-lg md:text-xl text-foreground/70 leading-relaxed">
                {language === 'en'
                  ? 'In just 3 simple steps, understand your mental wellness and get personalized insights.'
                  : '3 सरल चरणों में, अपने मानसिक कल्याण को समझें और व्यक्तिगत अंतर्दृष्टि प्राप्त करें।'}
              </p>
            </>
          }
        >
          <Image
            src="/image4.png"
            alt="NeuroWatch Wellness Assessment"
            width={1400}
            height={720}
            className="mx-auto rounded-2xl object-cover h-full w-full"
            priority
          />
        </ContainerScroll>
      </div>
      
      <div className="flex-1 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-12"
        >
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold gradient-text">{t('analyzeTitle')}</h1>
            <p className="text-foreground/70">
              Step {step} of 3
            </p>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-white/5 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(step / 3) * 100}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-pink-500"
            />
          </div>

          {/* Step Content */}
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="glass p-8 rounded-lg space-y-8"
          >
            {step === 1 && (
              <>
                <h2 className="text-2xl font-semibold">{t('step1')}</h2>
                <p className="text-foreground/70">{t('moodQuestion')}</p>
                <MoodSelector value={mood} onChange={setMood} />
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="text-2xl font-semibold">{t('step2')}</h2>
                <p className="text-foreground/70">{t('sentimentQuestion')}</p>
                <SentimentSelector value={sentiment} onChange={setSentiment} />
              </>
            )}

            {step === 3 && (
              <>
                <h2 className="text-2xl font-semibold">{t('step3')}</h2>
                <p className="text-foreground/70">{t('behaviorQuestion')}</p>
                <BehaviorToggle values={behaviors} onChange={setBehaviors} />
              </>
            )}
          </motion.div>

          {/* Navigation */}
          <div className="flex gap-4 justify-center">
            <button
              onClick={handlePrevious}
              disabled={step === 1}
              className="glass-hover px-6 py-2 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t('previous')}
            </button>
            <button
              onClick={handleNext}
              className="bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              {step === 3 ? t('submit') : t('next')}
            </button>
          </div>
        </motion.div>
      </div>

      <Footer />
    </main>
  );
}
