'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, easeOut } from 'framer-motion';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { useWellness } from '@/lib/context';
import { translations, type TranslationKey } from '@/lib/translations';
import { SparklesCore } from '@/components/ui/sparkles';

export default function Home() {
  const { language } = useWellness();
  const t = (key: TranslationKey) => translations[language][key];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: easeOut },
    },
  };

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section with Sparkles */}
      <div className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden bg-black flex items-center justify-center">
        {/* Sparkles Background */}
        <div className="absolute inset-0 w-full h-full">
          <SparklesCore
            id="tsparticles-home"
            background="transparent"
            minSize={0.4}
            maxSize={1}
            particleDensity={800}
            className="w-full h-full"
            particleColor="#FFFFFF"
            speed={1}
          />
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/40"></div>

        {/* Blur Layer */}
        <div className="absolute inset-0 backdrop-blur-0"></div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOut }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
          >
            NeuroWatch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/80 mb-8 leading-relaxed"
          >
            {language === 'en' 
              ? 'Understand your mind. Improve your life.' 
              : 'अपने मन को समझें। अपने जीवन में सुधार करें।'}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.4 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <Link
              href="/analyze"
              className="bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity duration-300"
            >
              {language === 'en' ? 'Start Analysis' : 'विश्लेषण शुरू करें'}
            </Link>
            <Link
              href="/awareness"
              className="bg-white/10 backdrop-blur-0 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/20 transition-all duration-300 border border-white/20"
            >
              {language === 'en' ? 'Learn More' : 'और जानें'}
            </Link>
          </motion.div>
        </div>
      </div>
      
      {/* Main Content Section */}
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <motion.div
          className="grid md:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left Content */}
          <motion.div className="space-y-8" variants={itemVariants}>
            <div className="space-y-4">
              <motion.h2
                className="text-4xl md:text-5xl font-bold leading-tight gradient-text"
                variants={itemVariants}
              >
                {t('appName')}
              </motion.h2>
              <motion.p
                className="text-xl text-foreground/80 leading-relaxed"
                variants={itemVariants}
              >
                {t('appTagline')}
              </motion.p>
            </div>

            <motion.p
              className="text-lg text-foreground/70 leading-relaxed"
              variants={itemVariants}
            >
              {t('homeDescription')}
            </motion.p>

            <motion.div
              className="flex gap-4 pt-4"
              variants={itemVariants}
            >
              <Link
                href="/analyze"
                className="bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity duration-300"
              >
                {t('startAnalysis')}
              </Link>
              <Link
                href="/awareness"
                className="glass-hover px-8 py-3 rounded-lg font-semibold"
              >
                {t('learnMore')}
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Illustration */}
          <motion.div
            className="flex justify-center"
            variants={itemVariants}
          >
            <motion.div
              className="relative w-80 h-80"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="absolute inset-0 rounded-3xl glass flex items-center justify-center text-8xl opacity-80">
                🧠
              </div>
              <motion.div
                className="absolute -top-10 -right-10 w-20 h-20 rounded-full glass flex items-center justify-center text-5xl"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                ✨
              </motion.div>
              <motion.div
                className="absolute -bottom-5 -left-5 w-16 h-16 rounded-full glass flex items-center justify-center text-4xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                💭
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Features Section */}
        <motion.div
          className="mt-20 pt-20 border-t border-white/10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-3xl font-bold mb-12 text-center"
            variants={itemVariants}
          >
            {t('features')}
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '🌍', title: 'Bilingual', desc: 'English & Hindi support' },
              { icon: '📊', title: 'Analytics', desc: 'Track your wellness over time' },
              { icon: '🎯', title: 'Personalized', desc: 'Get insights tailored to you' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                className="glass-hover p-8 rounded-lg text-center space-y-4"
                variants={itemVariants}
              >
                <div className="text-5xl">{feature.icon}</div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-foreground/70">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* App Showcase Section */}
        <motion.div
          className="mt-20 pt-20 border-t border-white/10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-3xl font-bold mb-12 text-center"
            variants={itemVariants}
          >
            {language === 'en' ? 'App In Action' : 'ऐप्लिकेशन में कार्रवाई'}
          </motion.h2>

            <motion.div
              className="flex justify-center"
              variants={itemVariants}
            >
              <motion.div
                className="relative w-80 h-80"
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="absolute inset-0 rounded-3xl glass flex items-center justify-center text-8xl opacity-80">
                  🧠
                </div>
                <motion.div
                  className="absolute -top-10 -right-10 w-20 h-20 rounded-full glass flex items-center justify-center text-5xl"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  ✨
                </motion.div>
                <motion.div
                  className="absolute -bottom-5 -left-5 w-16 h-16 rounded-full glass flex items-center justify-center text-4xl"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  💭
                </motion.div>
              </motion.div>
            </motion.div>

          {/* Mobile Ready Feature */}
          <motion.div
            variants={itemVariants}
            className="glass p-8 rounded-lg overflow-hidden flex items-center justify-center"
          >
            <div className="text-center space-y-4 py-12">
              <div className="text-6xl">📱</div>
              <h3 className="text-2xl font-semibold">
                {language === 'en' ? 'Mobile Ready' : 'मोबाइल के लिए तैयार'}
              </h3>
              <p className="text-foreground/70">
                {language === 'en' 
                  ? 'Fully responsive design works on all devices'
                  : 'सभी डिवाइसों पर पूरी तरह प्रतिक्रियाशील डिजाइन'}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <Footer />
    </main>
  );
}
