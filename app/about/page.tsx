'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { useWellness } from '@/lib/context';
import { translations, type TranslationKey } from '@/lib/translations';

export default function AboutPage() {
  const { language } = useWellness();
  const t = (key: TranslationKey) => translations[language][key];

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

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-16"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h1 className="text-5xl font-bold gradient-text">{t('aboutTitle')}</h1>
            <p className="text-xl text-foreground/70">
              {t('appTagline')}
            </p>
          </motion.div>

          {/* Main Description */}
          <motion.div
            variants={itemVariants}
            className="glass p-8 rounded-lg space-y-6"
          >
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold">Purpose</h2>
              <p className="text-foreground/80 leading-relaxed">
                {t('aboutDescription')}
              </p>
            </div>

            <div className="space-y-4 border-t border-white/10 pt-6">
              <h2 className="text-2xl font-semibold">How It Works</h2>
              <p className="text-foreground/80 leading-relaxed">
                The Mental Wellness Analyzer evaluates three key dimensions of your mental health:
              </p>
              <div className="space-y-3">
                <div className="flex gap-4">
                  <div className="text-2xl">😊</div>
                  <div>
                    <h3 className="font-semibold text-lg">Mood Assessment</h3>
                    <p className="text-foreground/70">
                      We ask how you&apos;re feeling emotionally, ranging from very happy to very sad. Your current mood is an important indicator of your mental state.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-2xl">💭</div>
                  <div>
                    <h3 className="font-semibold text-lg">Sentiment Analysis</h3>
                    <p className="text-foreground/70">
                      We assess your outlook on your current situation, from very positive to very negative. This reflects your cognitive perspective.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-2xl">📋</div>
                  <div>
                    <h3 className="font-semibold text-lg">Behavioral Check-in</h3>
                    <p className="text-foreground/70">
                      We evaluate behavioral changes like sleep, eating, energy, concentration, and social engagement, which are often affected by mental health.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4 border-t border-white/10 pt-6">
              <h2 className="text-2xl font-semibold">Risk Levels</h2>
              <p className="text-foreground/80 leading-relaxed mb-4">
                Based on your assessment, we categorize your wellness into three levels:
              </p>
              <div className="space-y-3">
                <div className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-full bg-teal-500 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-semibold text-lg">{t('green')} - Your wellness is good</h3>
                    <p className="text-foreground/70">
                      {t('greenDesc')}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-full bg-amber-500 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-semibold text-lg">{t('yellow')} - Caution recommended</h3>
                    <p className="text-foreground/70">
                      {t('yellowDesc')}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-full bg-red-500 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-semibold text-lg">{t('red')} - Professional help needed</h3>
                    <p className="text-foreground/70">
                      {t('redDesc')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Features with Image */}
          <motion.div
            variants={containerVariants}
            className="space-y-8"
          >
            <motion.h2 variants={itemVariants} className="text-3xl font-semibold text-center">
              {t('features')}
            </motion.h2>
            


            <motion.div
              variants={containerVariants}
              className="glass p-8 rounded-lg"
            >
              <ul className="space-y-4">
                {t('featuresList').split(',').map((feature, i) => (
                  <motion.li
                    key={i}
                    variants={itemVariants}
                    className="flex gap-3 items-start"
                  >
                    <span className="text-2xl flex-shrink-0">✨</span>
                    <span className="text-foreground/80">{feature.trim()}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Team Members */}
          <motion.div
            variants={containerVariants}
            className="space-y-8"
          >
            <motion.h2 variants={itemVariants} className="text-3xl font-semibold text-center">
              {language === 'en' ? 'Our Team' : 'हमारी टीम'}
            </motion.h2>
            <motion.div
              variants={containerVariants}
              className="grid md:grid-cols-3 gap-8"
            >
              {[
                {
                  name: 'Vaibhav',
                  emoji: '👨‍💻',
                  desc: language === 'en' ? 'Full-stack development and architecture' : 'पूर्ण-स्टैक विकास और आर्किटेक्चर'
                },
                {
                  name: 'Raj Pratap',
                  emoji: '👨‍💼',
                  desc: language === 'en' ? 'Vision and strategy' : 'दृष्टिकोण और रणनीति'
                },
                {
                  name: 'Harsh Saxena',
                  emoji: '🎨',
                  desc: language === 'en' ? 'Design and user experience' : 'डिजाइन और उपयोगकर्ता अनुभव'
                },
              ].map((member, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="glass p-6 rounded-lg text-center space-y-4 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="text-6xl">{member.emoji}</div>
                  <div>
                    <h3 className="text-xl font-semibold">{member.name}</h3>
                  </div>
                  <p className="text-foreground/70 text-sm">{member.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* App Flow Visualization */}
          <motion.div
            variants={containerVariants}
            className="space-y-8"
          >
            <motion.h2 variants={itemVariants} className="text-3xl font-semibold text-center">
              {language === 'en' ? 'How NeuroWatch Works' : 'NeuroWatch कैसे काम करता है'}
            </motion.h2>
            {/* Flow Diagram */}
            <motion.div
              variants={itemVariants}
              className="glass p-8 rounded-lg"
            >
              <div className="grid md:grid-cols-5 gap-4">
                {[
                  { step: 1, title: language === 'en' ? 'Analyze' : 'विश्लेषण', icon: '📝', color: 'from-blue-500 to-indigo-500' },
                  { step: 2, title: language === 'en' ? 'Assess' : 'आकलन', icon: '🧠', color: 'from-indigo-500 to-purple-500' },
                  { step: 3, title: language === 'en' ? 'Evaluate' : 'मूल्यांकन', icon: '📊', color: 'from-purple-500 to-pink-500' },
                  { step: 4, title: language === 'en' ? 'Visualize' : 'दृश्य', icon: '📈', color: 'from-pink-500 to-rose-500' },
                  { step: 5, title: language === 'en' ? 'Improve' : 'सुधार', icon: '🎯', color: 'from-rose-500 to-orange-500' },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className={`bg-gradient-to-r ${item.color} rounded-full p-6 mb-4 flex items-center justify-center text-3xl w-16 h-16`}
                    >
                      {item.icon}
                    </motion.div>
                    <div className="text-center">
                      <div className="text-sm font-semibold text-foreground/70 mb-1">Step {item.step}</div>
                      <div className="font-semibold text-sm">{item.title}</div>
                    </div>
                    {i < 4 && <div className="hidden md:block absolute mt-20 text-2xl text-foreground/30">→</div>}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* App Dashboard Image */}
            <motion.div
              variants={itemVariants}
              className="glass p-6 rounded-lg overflow-hidden"
            >
              <Image
                src="/img-01.png"
                alt="NeuroWatch Dashboard"
                width={1200}
                height={600}
                className="w-full h-auto rounded-lg object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Privacy & Data */}
          <motion.div
            variants={containerVariants}
            className="space-y-6"
          >
            <motion.h2 variants={itemVariants} className="text-3xl font-semibold text-center">
              Privacy & Data
            </motion.h2>
            <motion.div
              variants={itemVariants}
              className="glass p-8 rounded-lg space-y-4"
            >
              <p className="text-foreground/80 leading-relaxed">
                Your privacy is important to us. All data is stored locally in your browser. We do not send any of your personal information to external servers.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                You have full control over your data and can clear it anytime. This tool does not share, sell, or use your data for any purpose other than providing you with insights.
              </p>
            </motion.div>
          </motion.div>

          {/* Disclaimer */}
          <motion.div
            variants={itemVariants}
            className="glass p-8 rounded-lg border border-yellow-500/20 bg-yellow-500/5 space-y-4"
          >
            <h2 className="text-2xl font-semibold flex items-center gap-2">
              <span className="text-3xl">⚠️</span>
              Important Disclaimer
            </h2>
            <p className="text-foreground/80 leading-relaxed">
              {t('disclaimer')}
            </p>
            <p className="text-foreground/80 leading-relaxed">
              This tool is designed as a self-assessment and awareness tool only. It should complement, not replace, professional mental health services.
            </p>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            variants={itemVariants}
            className="text-center space-y-6 pt-8"
          >
            <p className="text-xl text-foreground/70">
              Ready to understand your mental wellness better?
            </p>
            <Link
              href="/analyze"
              className="inline-block bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              {t('startAnalysis')}
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <Footer />
    </main>
  );
}
