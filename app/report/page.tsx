'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { useWellness } from '@/lib/context';
import { translations, type TranslationKey } from '@/lib/translations';
import { getAnalysisStats } from '@/lib/analysis';
import { SparklesCore } from '@/components/ui/sparkles';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export default function ReportPage() {
  const { language, analyses } = useWellness();
  const t = (key: TranslationKey) => translations[language][key];

  const stats = useMemo(() => getAnalysisStats(), [analyses]);

  const detailedData = useMemo(() => {
    return analyses.map((analysis, i) => ({
      index: i + 1,
      mood: Math.round(analysis.score.moodScore * 100),
      sentiment: Math.round(analysis.score.sentimentScore * 100),
      behavior: Math.round(analysis.score.behaviorScore * 100),
      overall: Math.round(analysis.score.overallScore * 100),
    }));
  }, [analyses]);

  // Risk level distribution
  const riskDistribution = useMemo(() => {
    const counts = { green: 0, yellow: 0, red: 0 };
    analyses.forEach(a => counts[a.score.riskLevel]++);
    return [
      { name: 'Good', value: counts.green, color: '#14b8a6' },
      { name: 'Caution', value: counts.yellow, color: '#f59e0b' },
      { name: 'Alert', value: counts.red, color: '#ef4444' },
    ].filter(d => d.value > 0);
  }, [analyses]);

  // Emotion breakdown average
  const emotionBreakdownAvg = useMemo(() => {
    if (analyses.length === 0) return { stress: 0, sadness: 0, fatigue: 0, motivation: 0 };
    const totals = analyses.reduce(
      (acc, a) => ({
        stress: acc.stress + a.score.emotionBreakdown.stress,
        sadness: acc.sadness + a.score.emotionBreakdown.sadness,
        fatigue: acc.fatigue + a.score.emotionBreakdown.fatigue,
        motivation: acc.motivation + a.score.emotionBreakdown.motivation,
      }),
      { stress: 0, sadness: 0, fatigue: 0, motivation: 0 }
    );
    return {
      stress: Math.round(totals.stress / analyses.length),
      sadness: Math.round(totals.sadness / analyses.length),
      fatigue: Math.round(totals.fatigue / analyses.length),
      motivation: Math.round(totals.motivation / analyses.length),
    };
  }, [analyses]);

  // Behavior frequency
  const behaviorFrequency = useMemo(() => {
    const counts = { sleeping: 0, eating: 0, energy: 0, concentration: 0, social: 0 };
    analyses.forEach(a => {
      a.behaviors.forEach(b => counts[b]++);
    });
    return [
      { name: 'Sleep Issues', value: counts.sleeping },
      { name: 'Eating Issues', value: counts.eating },
      { name: 'Energy Issues', value: counts.energy },
      { name: 'Concentration', value: counts.concentration },
      { name: 'Social Issues', value: counts.social },
    ].filter(d => d.value > 0);
  }, [analyses]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  if (analyses.length === 0) {
    return (
      <main className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-6"
          >
            <h1 className="text-3xl font-bold gradient-text">{t('reportTitle')}</h1>
            <p className="text-xl text-foreground/70">{t('noData')}</p>
            <Link
              href="/analyze"
              className="inline-block bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              {t('startAnalysis')}
            </Link>
          </motion.div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col relative">
      <Navbar />
      
      {/* Minimal Sparkles Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <SparklesCore
          id="tsparticles-report"
          background="transparent"
          minSize={0.2}
          maxSize={0.6}
          particleDensity={60}
          className="w-full h-full"
          particleColor="#FFFFFF"
          speed={0.3}
        />
      </div>
      
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-12"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="space-y-2">
            <h1 className="text-4xl font-bold gradient-text">{t('reportTitle')}</h1>
            <p className="text-foreground/70">{t('reportDescription')}</p>
          </motion.div>



          {/* Summary Stats */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-2 md:grid-cols-5 gap-4"
          >
            {[
              { label: t('analysisCount'), value: stats?.totalCount || 0 },
              { label: t('average'), value: stats ? `${Math.round(stats.averageScore * 100)}%` : '-' },
              { label: t('peak'), value: stats ? `${Math.round(stats.peakScore * 100)}%` : '-' },
              { label: t('lowest'), value: stats ? `${Math.round(stats.lowestScore * 100)}%` : '-' },
              { label: t('lastAnalysis'), value: stats ? new Date(stats.lastAnalysisTime).toLocaleDateString() : '-' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="glass p-4 rounded-lg text-center"
              >
                <div className="text-xs text-foreground/70 mb-2 truncate">{stat.label}</div>
                <div className="text-2xl font-bold gradient-text">{stat.value}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Multi-view Charts Section */}
          <motion.div variants={containerVariants} className="space-y-8">
            {/* Overall Trend - Area Chart */}
            <motion.div variants={itemVariants} className="glass p-8 rounded-lg space-y-6">
              <h2 className="text-2xl font-semibold">📈 {language === 'en' ? 'Overall Wellness Trend' : 'समग्र कल्याण प्रवृत्ति'}</h2>
              {detailedData.length > 0 ? (
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={detailedData}>
                    <defs>
                      <linearGradient id="colorOverall" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="index" stroke="#a0a0c0" />
                    <YAxis stroke="#a0a0c0" domain={[0, 100]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(26, 26, 46, 0.95)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '8px',
                      }}
                      formatter={(value) => `${value}%`}
                    />
                    <Area type="monotone" dataKey="overall" stroke="#14b8a6" strokeWidth={2} fillOpacity={1} fill="url(#colorOverall)" name="Overall Score" />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-96 flex items-center justify-center text-foreground/50">
                  {t('noData')}
                </div>
              )}
            </motion.div>

            {/* Component Scores - Multi-Bar Chart */}
            <motion.div variants={itemVariants} className="glass p-8 rounded-lg space-y-6">
              <h2 className="text-2xl font-semibold">📊 {language === 'en' ? 'Assessment Components' : 'मूल्यांकन घटक'}</h2>
              {detailedData.length > 0 ? (
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={detailedData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="index" stroke="#a0a0c0" />
                    <YAxis stroke="#a0a0c0" domain={[0, 100]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(26, 26, 46, 0.95)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '8px',
                      }}
                      formatter={(value) => `${value}%`}
                    />
                    <Legend />
                    <Bar dataKey="mood" fill="#6366f1" name={language === 'en' ? 'Mood' : 'मनोदशा'} />
                    <Bar dataKey="sentiment" fill="#ec4899" name={language === 'en' ? 'Sentiment' : 'भावना'} />
                    <Bar dataKey="behavior" fill="#14b8a6" name={language === 'en' ? 'Behavior' : 'व्यवहार'} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-96 flex items-center justify-center text-foreground/50">
                  {t('noData')}
                </div>
              )}
            </motion.div>

            {/* Risk Level Distribution */}
            <motion.div variants={itemVariants} className="glass p-8 rounded-lg space-y-6">
              <h2 className="text-2xl font-semibold">⚠️ {language === 'en' ? 'Risk Level Distribution' : 'जोखिम स्तर वितरण'}</h2>
              {riskDistribution.length > 0 ? (
                <ResponsiveContainer width="100%" height={350}>
                  <PieChart>
                    <Pie
                      data={riskDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {riskDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(26, 26, 46, 0.95)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '8px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-80 flex items-center justify-center text-foreground/50">
                  {t('noData')}
                </div>
              )}
            </motion.div>

            {/* Behavior Frequency Chart */}
            <motion.div variants={itemVariants} className="glass p-8 rounded-lg space-y-6">
              <h2 className="text-2xl font-semibold">🎯 {language === 'en' ? 'Behavior Issues Frequency' : 'व्यवहार समस्याएं'}</h2>
              {behaviorFrequency.length > 0 ? (
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart
                    data={behaviorFrequency}
                    layout="vertical"
                    margin={{ top: 5, right: 30, left: 150 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis type="number" stroke="#a0a0c0" />
                    <YAxis dataKey="name" type="category" stroke="#a0a0c0" width={140} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(26, 26, 46, 0.95)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '8px',
                      }}
                    />
                    <Bar dataKey="value" fill="#f59e0b" name={language === 'en' ? 'Occurrences' : 'घटनाएं'} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-80 flex items-center justify-center text-foreground/50">
                  {t('noData')}
                </div>
              )}
            </motion.div>

            {/* Emotion Breakdown Heatmap */}
            <motion.div variants={itemVariants} className="glass p-8 rounded-lg space-y-6">
              <h2 className="text-2xl font-semibold">💭 {language === 'en' ? 'Average Emotion Breakdown' : 'औसत भावनात्मक विभाजन'}</h2>
              <div className="grid md:grid-cols-4 gap-6">
                {[
                  { label: language === 'en' ? 'Stress' : 'तनाव', value: emotionBreakdownAvg.stress, icon: '😰', color: 'from-red-500' },
                  { label: language === 'en' ? 'Sadness' : 'दुःख', value: emotionBreakdownAvg.sadness, icon: '😢', color: 'from-blue-500' },
                  { label: language === 'en' ? 'Fatigue' : 'थकान', value: emotionBreakdownAvg.fatigue, icon: '😴', color: 'from-purple-500' },
                  { label: language === 'en' ? 'Motivation' : 'प्रेरणा', value: emotionBreakdownAvg.motivation, icon: '⚡', color: 'from-green-500' },
                ].map((emotion, i) => (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    className={`glass p-6 rounded-lg text-center space-y-4 bg-gradient-to-b ${emotion.color}/10`}
                  >
                    <div className="text-4xl">{emotion.icon}</div>
                    <h3 className="font-semibold">{emotion.label}</h3>
                    <div className="space-y-2">
                      <div className="text-3xl font-bold text-white">{emotion.value}%</div>
                      <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${emotion.color} to-pink-500`}
                          style={{ width: `${emotion.value}%` }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Recent Analysis Timeline */}
          <motion.div variants={itemVariants} className="glass p-8 rounded-lg space-y-6">
            <h2 className="text-2xl font-semibold">📋 {language === 'en' ? 'Recent Analysis History' : 'हाल का विश्लेषण इतिहास'}</h2>
            <div className="space-y-4">
              {analyses.slice(-10).reverse().map((analysis, i) => {
                const riskColor = analysis.score.riskLevel === 'green' ? 'border-l-teal-500 bg-teal-500/5' : 
                               analysis.score.riskLevel === 'yellow' ? 'border-l-amber-500 bg-amber-500/5' : 
                               'border-l-red-500 bg-red-500/5';
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className={`border-l-4 ${riskColor} pl-4 py-3 rounded-r-lg`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-semibold text-foreground">
                          {new Date(analysis.score.timestamp).toLocaleDateString(language === 'en' ? 'en-US' : 'hi-IN')}
                        </p>
                        <p className="text-sm text-foreground/70">
                          {language === 'en' ? 'Mood' : 'मनोदशा'}: <span className="capitalize">{analysis.mood.replace('_', ' ')}</span> | {language === 'en' ? 'Sentiment' : 'भावना'}: <span className="capitalize">{analysis.sentiment.replace('_', ' ')}</span>
                        </p>
                      </div>
                      <div className="text-right">
                        <div className={`text-2xl font-bold ${
                          analysis.score.riskLevel === 'green' ? 'text-teal-400' :
                          analysis.score.riskLevel === 'yellow' ? 'text-amber-400' :
                          'text-red-400'
                        }`}>
                          {Math.round(analysis.score.overallScore * 100)}%
                        </div>
                        <div className={`text-xs font-semibold ${
                          analysis.score.riskLevel === 'green' ? 'text-teal-300' :
                          analysis.score.riskLevel === 'yellow' ? 'text-amber-300' :
                          'text-red-300'
                        }`}>
                          {analysis.score.riskLevel === 'green' ? '✓ Good' : 
                           analysis.score.riskLevel === 'yellow' ? '⚠ Caution' : 
                           '🔴 Alert'}
                        </div>
                      </div>
                    </div>
                    {analysis.behaviors.length > 0 && (
                      <p className="text-sm text-foreground/60">
                        {language === 'en' ? 'Issues' : 'समस्याएं'}: {analysis.behaviors.map(b => b.replace('_', ' ')).join(', ')}
                      </p>
                    )}
                    {analysis.score.isCrisisDetected && (
                      <p className="text-sm text-red-400 font-semibold mt-2">🚨 {language === 'en' ? 'Crisis Detected' : 'संकट का पता चला'}</p>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>



          {/* Key Insights Summary */}
          <motion.div variants={itemVariants} className="glass p-8 rounded-lg border border-indigo-500/20 bg-indigo-500/5 space-y-6">
            <h2 className="text-2xl font-semibold flex items-center gap-2">
              <span>💡</span>
              {language === 'en' ? 'Key Insights & Recommendations' : 'मुख्य अंतर्दृष्टि और सिफारिशें'}
            </h2>
            <div className="space-y-4">
              {stats && (
                <>
                  <div className="space-y-2">
                    <p className="font-semibold text-cyan-400">{language === 'en' ? '📊 Overall Assessment' : '📊 समग्र मूल्यांकन'}</p>
                    <p className="text-foreground/80">
                      {language === 'en'
                        ? `You've completed ${stats.totalCount} wellness assessments. Your average wellness score is ${Math.round(stats.averageScore * 100)}%, indicating ${stats.averageScore > 0.7 ? 'good' : stats.averageScore > 0.4 ? 'moderate' : 'concerning'} mental health levels.`
                        : `आपने ${stats.totalCount} कल्याण मूल्यांकन पूरा किए हैं। आपका औसत कल्याण स्कोर ${Math.round(stats.averageScore * 100)}% है।`}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="font-semibold text-pink-400">{language === 'en' ? '🎯 Progress Trend' : '🎯 प्रगति प्रवृत्ति'}</p>
                    <p className="text-foreground/80">
                      {language === 'en'
                        ? `Peak score: ${Math.round(stats.peakScore * 100)}% | Lowest score: ${Math.round(stats.lowestScore * 100)}% | Range: ${Math.round((stats.peakScore - stats.lowestScore) * 100)}%`
                        : `सर्वोच्च: ${Math.round(stats.peakScore * 100)}% | सबसे कम: ${Math.round(stats.lowestScore * 100)}%`}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="font-semibold text-green-400">{language === 'en' ? '✨ Recommendations' : '✨ सिफारिशें'}</p>
                    <ul className="space-y-2 text-foreground/80 text-sm">
                      <li>• {language === 'en' ? 'Continue regular assessments to track your wellness patterns' : 'नियमित मूल्यांकन जारी रखें'}</li>
                      <li>• {language === 'en' ? 'Focus on addressing the most frequent behavioral issues' : 'व्यवहार संबंधी मुद्दों पर ध्यान दें'}</li>
                      <li>• {language === 'en' ? 'Seek professional support if crisis indicators appear' : 'यदि संकट के संकेत दिखें तो पेशेवर सहायता लें'}</li>
                      <li>• {language === 'en' ? 'Use insights to develop personalized wellness strategies' : 'व्यक्तिगत कल्याण रणनीतियां विकसित करें'}</li>
                    </ul>
                  </div>
                </>
              )}
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div variants={itemVariants} className="flex gap-4 justify-center pt-8">
            <Link
              href="/analyze"
              className="bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              {t('next')} {t('analyze')}
            </Link>
            <Link
              href="/awareness"
              className="glass-hover px-6 py-2 rounded-lg font-semibold"
            >
              {t('learnMore')}
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <Footer />
    </main>
  );
}
