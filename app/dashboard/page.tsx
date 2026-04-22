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
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export default function DashboardPage() {
  const { language, analyses } = useWellness();
  const t = (key: TranslationKey) => translations[language][key];

  const stats = useMemo(() => getAnalysisStats(), [analyses]);

  const moodTrendData = useMemo(() => {
    return analyses.slice(-10).map((analysis, i) => ({
      index: i + 1,
      mood: analysis.score.moodScore,
      sentiment: analysis.score.sentimentScore,
      overall: analysis.score.overallScore,
    }));
  }, [analyses]);

  const riskLevelData = useMemo(() => {
    const counts = { green: 0, yellow: 0, red: 0 };
    analyses.forEach(a => counts[a.score.riskLevel]++);
    return [
      { name: t('green'), value: counts.green, color: '#14b8a6' },
      { name: t('yellow'), value: counts.yellow, color: '#f59e0b' },
      { name: t('red'), value: counts.red, color: '#ef4444' },
    ].filter(d => d.value > 0);
  }, [analyses, language]);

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
            <h1 className="text-3xl font-bold gradient-text">{t('dashboardTitle')}</h1>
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
      
      {/* Subtle Sparkles Background */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <SparklesCore
          id="tsparticles-dashboard"
          background="transparent"
          minSize={0.3}
          maxSize={0.8}
          particleDensity={150}
          className="w-full h-full"
          particleColor="#FFFFFF"
          speed={0.5}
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
            <h1 className="text-4xl font-bold gradient-text">{t('dashboardTitle')}</h1>
            <p className="text-foreground/70">{t('reportDescription')}</p>
          </motion.div>



          {/* Stats Cards */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { label: t('analysisCount'), value: stats?.totalCount || 0 },
              { label: t('average'), value: stats ? `${Math.round(stats.averageScore * 100)}%` : '-' },
              { label: t('peak'), value: stats ? `${Math.round(stats.peakScore * 100)}%` : '-' },
              { label: t('lowest'), value: stats ? `${Math.round(stats.lowestScore * 100)}%` : '-' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="glass p-6 rounded-lg text-center"
              >
                <div className="text-sm text-foreground/70 mb-2">{stat.label}</div>
                <div className="text-3xl font-bold gradient-text">{stat.value}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Charts */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Mood Trend */}
            <motion.div variants={itemVariants} className="glass p-6 rounded-lg">
              <h2 className="text-xl font-semibold mb-6">{t('moodTrend')}</h2>
              {moodTrendData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={moodTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="index" stroke="#a0a0c0" />
                    <YAxis stroke="#a0a0c0" domain={[0, 1]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(26, 26, 46, 0.95)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '8px',
                      }}
                      formatter={(value: number) => `${Math.round(value * 100)}%`}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="mood" stroke="#6366f1" strokeWidth={2} name="Mood" />
                    <Line type="monotone" dataKey="sentiment" stroke="#ec4899" strokeWidth={2} name="Sentiment" />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-80 flex items-center justify-center text-foreground/50">
                  {t('noData')}
                </div>
              )}
            </motion.div>

            {/* Risk Level Distribution */}
            <motion.div variants={itemVariants} className="glass p-6 rounded-lg">
              <h2 className="text-xl font-semibold mb-6">{t('riskLevel')}</h2>
              {riskLevelData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={riskLevelData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {riskLevelData.map((entry, index) => (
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
          </div>

          {/* Additional Analytics */}
          <motion.div variants={containerVariants} className="space-y-8">
            {/* Behavior Metrics */}
            <motion.div variants={itemVariants} className="glass p-6 rounded-lg">
              <h2 className="text-xl font-semibold mb-6">📊 {language === 'en' ? 'Behavior Metrics' : 'व्यवहार मेट्रिक्स'}</h2>
              {analyses.length > 0 ? (
                <div className="space-y-4">
                  {[
                    { label: language === 'en' ? 'Sleep Quality' : 'नींद की गुणवत्ता', icon: '😴', behaviorType: 'sleeping', avg: Math.round((analyses.filter(a => !a.behaviors.includes('sleeping')).length / analyses.length) * 100) },
                    { label: language === 'en' ? 'Energy Level' : 'ऊर्जा स्तर', icon: '⚡', behaviorType: 'energy', avg: Math.round((analyses.filter(a => !a.behaviors.includes('energy')).length / analyses.length) * 100) },
                    { label: language === 'en' ? 'Concentration' : 'एकाग्रता', icon: '🧩', behaviorType: 'concentration', avg: Math.round((analyses.filter(a => !a.behaviors.includes('concentration')).length / analyses.length) * 100) },
                    { label: language === 'en' ? 'Social Engagement' : 'सामाजिक जुड़ाव', icon: '👥', behaviorType: 'social', avg: Math.round((analyses.filter(a => !a.behaviors.includes('social')).length / analyses.length) * 100) },
                  ].map((metric, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-foreground/80 flex items-center gap-2">
                          <span className="text-2xl">{metric.icon}</span>
                          {metric.label}
                        </span>
                        <span className="font-semibold text-indigo-400">{metric.avg}%</span>
                      </div>
                      <div className="w-full bg-white/5 rounded-full h-3 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${metric.avg}%` }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-foreground/50 text-center py-8">{t('noData')}</div>
              )}
            </motion.div>

            {/* Overall Wellness Score Trend */}
            <motion.div variants={itemVariants} className="glass p-6 rounded-lg">
              <h2 className="text-xl font-semibold mb-6">📈 {language === 'en' ? 'Overall Wellness Trend' : 'समग्र कल्याण प्रवृत्ति'}</h2>
              {moodTrendData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={moodTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="index" stroke="#a0a0c0" />
                    <YAxis stroke="#a0a0c0" domain={[0, 1]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(26, 26, 46, 0.95)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '8px',
                      }}
                      formatter={(value: number) => `${Math.round(value * 100)}%`}
                    />
                    <Legend />
                    <Bar dataKey="overall" fill="#14b8a6" name={language === 'en' ? 'Overall Score' : 'समग्र स्कोर'} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-80 flex items-center justify-center text-foreground/50">
                  {t('noData')}
                </div>
              )}
            </motion.div>

            {/* Key Insights */}
            <motion.div variants={itemVariants} className="glass p-6 rounded-lg border border-amber-500/20 bg-amber-500/5 space-y-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                💡 {language === 'en' ? 'Key Insights' : 'मुख्य अंतर्दृष्टि'}
              </h2>
              <div className="space-y-3">
                {stats && (
                  <>
                    <p className="text-foreground/80">
                      {language === 'en' 
                        ? `You've completed ${stats.totalCount} wellness assessments so far.` 
                        : `आपने अब तक ${stats.totalCount} कल्याण मूल्यांकन पूरा किए हैं।`}
                    </p>
                    <p className="text-foreground/80">
                      {language === 'en' 
                        ? `Your average wellness score is ${Math.round(stats.averageScore * 100)}%, showing ${stats.averageScore > 0.7 ? 'good' : 'moderate'} mental health.`
                        : `आपका औसत कल्याण स्कोर ${Math.round(stats.averageScore * 100)}% है, जो ${stats.averageScore > 0.7 ? 'अच्छे' : 'मध्यम'} मानसिक स्वास्थ्य को दर्शाता है।`}
                    </p>
                    <p className="text-foreground/80">
                      {language === 'en'
                        ? 'Regular check-ins help you track patterns and make informed decisions about your wellness.'
                        : 'नियमित जांच आपको पैटर्न को ट्रैक करने और अपने कल्याण के बारे में सूचित निर्णय लेने में मदद करते हैं।'}
                    </p>
                  </>
                )}
              </div>
            </motion.div>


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
              href="/report"
              className="glass-hover px-6 py-2 rounded-lg font-semibold"
            >
              {t('viewReport')}
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <Footer />
    </main>
  );
}
