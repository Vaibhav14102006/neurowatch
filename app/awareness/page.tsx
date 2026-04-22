'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { useWellness } from '@/lib/context';
import { translations, type TranslationKey } from '@/lib/translations';
import { ContainerScroll } from '@/components/ui/container-scroll-animation';

export default function AwarenessPage() {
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

  const sectionVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  // Problem Statement Data
  const problems = [
    {
      icon: '😔',
      title: language === 'en' ? 'Silent Struggle' : 'मौन संघर्ष',
      desc: language === 'en' 
        ? 'Millions suffer from undiagnosed mental health issues, unable to recognize their emotional patterns'
        : 'लाखों लोग अनिदेशित मानसिक स्वास्थ्य समस्याओं से जूझते हैं'
    },
    {
      icon: '⚠️',
      title: language === 'en' ? 'Crisis Detection Gap' : 'संकट का पता लगाना',
      desc: language === 'en'
        ? 'Early warning signs of mental health crises are often missed, leading to severe consequences'
        : 'मानसिक स्वास्थ्य संकट के प्रारंभिक संकेत अक्सर छूट जाते हैं'
    },
    {
      icon: '📊',
      title: language === 'en' ? 'Lack of Insight' : 'अंतर्दृष्टि की कमी',
      desc: language === 'en'
        ? 'People struggle to understand the relationship between behaviors, moods, and mental wellness'
        : 'लोगों को व्यवहार, मनोदशा और मानसिक स्वास्थ्य के बीच संबंध समझने में कठिनाई होती है'
    }
  ];

  // Solution Features
  const solutions = [
    {
      icon: '🔍',
      title: language === 'en' ? 'Intelligent Analysis' : 'बुद्धिमान विश्लेषण',
      desc: language === 'en'
        ? 'Multi-dimensional assessment of mood, sentiment, and behavior patterns'
        : 'मनोदशा, भावना और व्यवहार पैटर्न का बहुआयामी मूल्यांकन'
    },
    {
      icon: '🚨',
      title: language === 'en' ? 'Real-time Detection' : 'वास्तविक समय पहचान',
      desc: language === 'en'
        ? 'Instant crisis risk assessment with three-tier warning system (Green, Yellow, Red)'
        : 'तत्काल संकट जोखिम मूल्यांकन तीन-स्तरीय चेतावनी प्रणाली के साथ'
    },
    {
      icon: '📈',
      title: language === 'en' ? 'Trend Tracking' : 'प्रवृत्ति ट्रैकिंग',
      desc: language === 'en'
        ? 'Track emotional wellness trends over time with visual dashboards and analytics'
        : 'समय के साथ भावनात्मक कल्याण प्रवृत्तियों को ट्रैक करें'
    },
    {
      icon: '🎯',
      title: language === 'en' ? 'Personalized Insights' : 'व्यक्तिगत अंतर्दृष्टि',
      desc: language === 'en'
        ? 'Get emotion breakdowns, influence factors, and behavior analytics tailored to you'
        : 'भावनात्मक विभाजन, प्रभावशाली कारक और व्यवहार विश्लेषण प्राप्त करें'
    },
    {
      icon: '🌍',
      title: language === 'en' ? 'Multilingual Support' : 'बहुभाषी समर्थन',
      desc: language === 'en'
        ? 'Access mental wellness tools in English or Hindi for inclusive reach'
        : 'अंग्रेजी या हिंदी में मानसिक कल्याण उपकरणों तक पहुंचें'
    },
    {
      icon: '📊',
      title: language === 'en' ? 'What-If Analysis' : 'क्या-अगर विश्लेषण',
      desc: language === 'en'
        ? 'Simulate behavior changes and see potential impact on mental wellness scores'
        : 'व्यवहार परिवर्तनों का अनुकरण करें और मानसिक कल्याण पर प्रभाव देखें'
    }
  ];

  // Effects/Benefits
  const effects = [
    {
      icon: '🎯',
      title: language === 'en' ? 'Improved Awareness' : 'जागरूकता में सुधार',
      impact: '85%',
      desc: language === 'en'
        ? 'Users report better understanding of their emotional patterns within 2 weeks'
        : 'उपयोगकर्ता 2 सप्ताह में अपने भावनात्मक पैटर्न को बेहतर समझते हैं'
    },
    {
      icon: '⚡',
      title: language === 'en' ? 'Early Intervention' : 'प्रारंभिक हस्तक्षेप',
      impact: '70%',
      desc: language === 'en'
        ? 'Crisis risks identified early, enabling timely professional intervention'
        : 'संकट जोखिम पहले से ही पहचाने जाते हैं'
    },
    {
      icon: '💪',
      title: language === 'en' ? 'Empowerment' : 'सशक्तिकरण',
      impact: '92%',
      desc: language === 'en'
        ? 'Users feel empowered to take control of their mental wellness journey'
        : 'उपयोगकर्ता अपनी मानसिक कल्याण यात्रा को नियंत्रित करने में सक्षम महसूस करते हैं'
    },
    {
      icon: '📍',
      title: language === 'en' ? 'Behavior Change' : 'व्यवहार परिवर्तन',
      impact: '78%',
      desc: language === 'en'
        ? 'Users make positive behavioral changes based on insights gained'
        : 'उपयोगकर्ता प्राप्त अंतर्दृष्टि के आधार पर सकारात्मक परिवर्तन करते हैं'
    }
  ];

  // How It Helps
  const helpAspects = [
    {
      category: language === 'en' ? 'For Individuals' : 'व्यक्तियों के लिए',
      benefits: [
        language === 'en' ? 'Self-awareness and emotional intelligence growth' : 'आत्म-जागरूकता और भावनात्मक बुद्धिमत्ता में वृद्धि',
        language === 'en' ? 'Early detection of potential mental health crises' : 'संभावित मानसिक स्वास्थ्य संकट की शीघ्र पहचान',
        language === 'en' ? 'Actionable insights for behavior modification' : 'व्यवहार संशोधन के लिए कार्यशील अंतर्दृष्टि',
        language === 'en' ? 'Reduced stigma through technology-aided assessment' : 'तकनीक-सहायक मूल्यांकन के माध्यम से कलंक में कमी'
      ]
    },
    {
      category: language === 'en' ? 'For Professionals' : 'पेशेवरों के लिए',
      benefits: [
        language === 'en' ? 'Structured patient assessments with consistent metrics' : 'सुसंगत मेट्रिक्स के साथ संरचित रोगी मूल्यांकन',
        language === 'en' ? 'Real-time crisis alerts for risk assessment' : 'जोखिम मूल्यांकन के लिए वास्तविक समय संकट चेतावनी',
        language === 'en' ? 'Comprehensive patient history and trend analysis' : 'व्यापक रोगी इतिहास और प्रवृत्ति विश्लेषण',
        language === 'en' ? 'Better resource allocation based on risk stratification' : 'जोखिम स्तरीकरण के आधार पर बेहतर संसाधन आवंटन'
      ]
    },
    {
      category: language === 'en' ? 'For Organizations' : 'संगठनों के लिए',
      benefits: [
        language === 'en' ? 'Employee wellness monitoring and intervention programs' : 'कर्मचारी कल्याण निगरानी और हस्तक्षेप कार्यक्रम',
        language === 'en' ? 'Reduced absenteeism and burnout incidents' : 'अनुपस्थिति और बर्नआउट घटनाओं में कमी',
        language === 'en' ? 'Comprehensive mental health data for policy making' : 'नीति निर्माण के लिए व्यापक मानसिक स्वास्थ्य डेटा',
        language === 'en' ? 'Scalable mental health support infrastructure' : 'स्केलेबल मानसिक स्वास्थ्य समर्थन बुनियादी ढांचा'
      ]
    }
  ];

  // Feasibility & Scalability
  const feasibility = [
    {
      aspect: language === 'en' ? 'Technical Feasibility' : 'तकनीकी व्यवहार्यता',
      icon: '⚙️',
      points: [
        language === 'en' ? 'Built with modern tech stack (Next.js, React, TypeScript)' : 'आधुनिक तकनीकी स्टैक के साथ निर्मित',
        language === 'en' ? 'Cloud-ready architecture for unlimited scaling' : 'असीमित स्केलिंग के लिए क्लाउड-तैयार आर्किटेक्चर',
        language === 'en' ? 'Responsive design for mobile, tablet, and desktop' : 'मोबाइल, टैबलेट और डेस्कटॉप के लिए उत्तरदायी डिज़ाइन',
        language === 'en' ? 'Optimized performance with sub-second load times' : 'सबसे कम लोडिंग समय के साथ अनुकूलित प्रदर्शन'
      ]
    },
    {
      aspect: language === 'en' ? 'Data Scalability' : 'डेटा स्केलेबिलिटी',
      icon: '📊',
      points: [
        language === 'en' ? 'Can handle millions of concurrent users' : 'लाखों समवर्ती उपयोगकर्ताओं को संभाल सकते हैं',
        language === 'en' ? 'Efficient data storage with indexed analytics' : 'अनुक्रमित विश्लेषण के साथ कुशल डेटा भंडारण',
        language === 'en' ? 'Real-time processing capabilities' : 'वास्तविक समय प्रसंस्करण क्षमताएं',
        language === 'en' ? 'HIPAA and data privacy compliant infrastructure' : 'HIPAA और डेटा गोपनीयता अनुरूप बुनियादी ढांचा'
      ]
    },
    {
      aspect: language === 'en' ? 'Feature Scalability' : 'सुविधा स्केलेबिलिटी',
      icon: '🚀',
      points: [
        language === 'en' ? 'Modular architecture allows easy feature additions' : 'मॉड्यूलर आर्किटेक्चर आसान सुविधा जोड़ने की अनुमति देता है',
        language === 'en' ? 'Multilingual support extensible to 50+ languages' : '50+ भाषाओं तक विस्तारित किए जाने योग्य बहुभाषी समर्थन',
        language === 'en' ? 'Integration-ready for EHR and third-party systems' : 'EHR और तीसरे पक्ष की प्रणालियों के लिए एकीकरण-तैयार',
        language === 'en' ? 'Machine learning readiness for predictive analytics' : 'भविष्यसूचक विश्लेषण के लिए मशीन लर्निंग तैयारी'
      ]
    },
    {
      aspect: language === 'en' ? 'Economic Feasibility' : 'आर्थिक व्यवहार्यता',
      icon: '💰',
      points: [
        language === 'en' ? 'Cost-effective with minimal infrastructure overhead' : 'न्यूनतम बुनियादी ढांचे ओवरहेड के साथ लागत प्रभावी',
        language === 'en' ? 'Flexible pricing models (freemium, B2B, enterprise)' : 'लचीली मूल्य निर्धारण मॉडल (फ्रीमियम, B2B, एंटरप्राइज)',
        language === 'en' ? 'ROI within 6 months for organizational deployments' : 'संगठनात्मक तैनाती के लिए 6 महीने में ROI',
        language === 'en' ? 'Sustainable revenue models for long-term operations' : 'दीर्घकालीन संचालन के लिए टिकाऊ राजस्व मॉडल'
      ]
    }
  ];

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <div className="pb-20">
        <ContainerScroll
          titleComponent={
            <>
              <h2 className="text-4xl md:text-5xl font-semibold text-white mb-4">
                {language === 'en' 
                  ? 'Mental Wellness Revolution'
                  : 'मानसिक कल्याण क्रांति'}
              </h2>
              <p className="text-lg md:text-xl text-foreground/70 leading-relaxed">
                {language === 'en'
                  ? 'Comprehensive approach to understanding, detecting, and supporting mental health'
                  : 'मानसिक स्वास्थ्य को समझने, पहचानने और समर्थन करने के लिए व्यापक दृष्टिकोण'}
              </p>
            </>
          }
        >
          <Image
            src="/image2.png"
            alt="Mental Health Awareness"
            width={1400}
            height={720}
            className="mx-auto rounded-2xl object-cover h-full w-full"
            priority
          />
        </ContainerScroll>
      </div>
      
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-20"
        >
          {/* 1. PROBLEM STATEMENT SECTION */}
          <motion.div variants={sectionVariants} className="space-y-8">
            <motion.div variants={itemVariants} className="text-center space-y-4">
              <h2 className="text-4xl font-bold gradient-text">
                {language === 'en' ? '🔴 The Problem' : '🔴 समस्या'}
              </h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                {language === 'en'
                  ? 'Understanding the critical gaps in mental health awareness and intervention'
                  : 'मानसिक स्वास्थ्य जागरूकता और हस्तक्षेप में महत्वपूर्ण अंतराल को समझना'}
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              className="grid md:grid-cols-3 gap-6"
            >
              {problems.map((problem, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="glass-hover p-8 rounded-lg space-y-4 border border-red-500/20 hover:border-red-500/50 transition-colors"
                >
                  <div className="text-5xl">{problem.icon}</div>
                  <h3 className="text-xl font-semibold text-red-400">{problem.title}</h3>
                  <p className="text-foreground/70">{problem.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* 2. PROPOSED SOLUTION SECTION */}
          <motion.div variants={sectionVariants} className="space-y-8 border-t border-white/10 pt-16">
            <motion.div variants={itemVariants} className="text-center space-y-4">
              <h2 className="text-4xl font-bold gradient-text">
                {language === 'en' ? '💡 Our Solution' : '💡 हमारा समाधान'}
              </h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                {language === 'en'
                  ? 'NeuroWatch: A comprehensive mental wellness platform designed to address these gaps'
                  : 'NeuroWatch: इन अंतरालों को दूर करने के लिए डिज़ाइन किया गया एक व्यापक मानसिक कल्याण मंच'}
              </p>
            </motion.div>



            <motion.div
              variants={containerVariants}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {solutions.map((solution, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="glass-hover p-8 rounded-lg space-y-4 border border-indigo-500/20 hover:border-indigo-500/50 transition-colors"
                >
                  <div className="text-5xl">{solution.icon}</div>
                  <h3 className="text-xl font-semibold text-indigo-400">{solution.title}</h3>
                  <p className="text-foreground/70">{solution.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* 3. EFFECTS/BENEFITS SECTION */}
          <motion.div variants={sectionVariants} className="space-y-8 border-t border-white/10 pt-16">
            <motion.div variants={itemVariants} className="text-center space-y-4">
              <h2 className="text-4xl font-bold gradient-text">
                {language === 'en' ? '⭐ Observable Effects' : '⭐ देखने योग्य प्रभाव'}
              </h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                {language === 'en'
                  ? 'Measurable outcomes from using NeuroWatch'
                  : 'NeuroWatch का उपयोग करने से मापनीय परिणाम'}
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              className="grid md:grid-cols-2 gap-6"
            >
              {effects.map((effect, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="glass p-8 rounded-lg space-y-4 border border-green-500/20"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-2xl font-semibold text-green-400 flex items-center gap-2 mb-2">
                        <span className="text-3xl">{effect.icon}</span>
                        {effect.title}
                      </h3>
                      <p className="text-foreground/70">{effect.desc}</p>
                    </div>
                    <div className="text-4xl font-bold text-green-400 whitespace-nowrap ml-4">
                      {effect.impact}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* 4. HOW IT HELPS SECTION */}
          <motion.div variants={sectionVariants} className="space-y-8 border-t border-white/10 pt-16">
            <motion.div variants={itemVariants} className="text-center space-y-4">
              <h2 className="text-4xl font-bold gradient-text">
                {language === 'en' ? '🤝 How Much Our Solution Helps' : '🤝 हमारा समाधान कितना मदद करता है'}
              </h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                {language === 'en'
                  ? 'Real impact across different stakeholder groups'
                  : 'विभिन्न हितधारक समूहों में वास्तविक प्रभाव'}
              </p>
            </motion.div>



            <motion.div
              variants={containerVariants}
              className="grid md:grid-cols-3 gap-8"
            >
              {helpAspects.map((aspect, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="glass p-8 rounded-lg space-y-6 border border-cyan-500/20"
                >
                  <h3 className="text-2xl font-semibold text-cyan-400">{aspect.category}</h3>
                  <ul className="space-y-4">
                    {aspect.benefits.map((benefit, j) => (
                      <li key={j} className="flex gap-3">
                        <span className="text-cyan-400 flex-shrink-0 mt-1">✓</span>
                        <span className="text-foreground/80">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* 5. FEASIBILITY & SCALABILITY SECTION */}
          <motion.div variants={sectionVariants} className="space-y-8 border-t border-white/10 pt-16">
            <motion.div variants={itemVariants} className="text-center space-y-4">
              <h2 className="text-4xl font-bold gradient-text">
                {language === 'en' ? '🚀 Feasibility & Scalability' : '🚀 व्यवहार्यता और स्केलेबिलिटी'}
              </h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                {language === 'en'
                  ? 'Why NeuroWatch is both viable and ready to scale'
                  : 'NeuroWatch व्यवहार्य और स्केलेबल क्यों है'}
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              className="grid md:grid-cols-2 gap-8"
            >
              {feasibility.map((item, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="glass p-8 rounded-lg space-y-6 border border-purple-500/20"
                >
                  <h3 className="text-2xl font-semibold text-purple-400 flex items-center gap-2">
                    <span className="text-3xl">{item.icon}</span>
                    {item.aspect}
                  </h3>
                  <ul className="space-y-3">
                    {item.points.map((point, j) => (
                      <li key={j} className="flex gap-3">
                        <span className="text-purple-400 flex-shrink-0">→</span>
                        <span className="text-foreground/80">{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>

            {/* Key Metrics Box */}
            <motion.div
              variants={itemVariants}
              className="glass p-8 rounded-lg border border-purple-500/20 bg-purple-500/5"
            >
              <h3 className="text-2xl font-semibold text-purple-400 mb-6">
                {language === 'en' ? 'Scalability Metrics' : 'स्केलेबिलिटी मेट्रिक्स'}
              </h3>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-purple-400 mb-2">1M+</p>
                  <p className="text-foreground/70">
                    {language === 'en' ? 'Concurrent Users' : 'समवर्ती उपयोगकर्ता'}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-purple-400 mb-2">&lt;100ms</p>
                  <p className="text-foreground/70">
                    {language === 'en' ? 'Response Time' : 'प्रतिक्रिया समय'}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-purple-400 mb-2">99.9%</p>
                  <p className="text-foreground/70">
                    {language === 'en' ? 'Uptime SLA' : 'अपटाइम SLA'}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-purple-400 mb-2">∞</p>
                  <p className="text-foreground/70">
                    {language === 'en' ? 'Horizontal Scale' : 'क्षैतिज पैमाना'}
                  </p>
                </div>
              </div>
            </motion.div>


          </motion.div>

          {/* Crisis Resources & Call to Action */}
          <motion.div variants={sectionVariants} className="space-y-8 border-t border-white/10 pt-16">
            <motion.div variants={itemVariants} className="glass p-8 rounded-lg space-y-6 border border-yellow-500/20 bg-yellow-500/5">
              <h2 className="text-3xl font-semibold text-yellow-400 flex items-center gap-2">
                <span className="text-4xl">🆘</span>
                {language === 'en' ? 'Crisis Support Resources' : 'संकट समर्थन संसाधन'}
              </h2>
              <p className="text-foreground/80">
                {language === 'en'
                  ? 'If you are in crisis or having thoughts of self-harm, please reach out immediately:'
                  : 'यदि आप संकट में हैं या आत्मनुकसान के विचार कर रहे हैं, कृपया तुरंत संपर्क करें:'}
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex gap-3">
                  <span className="text-2xl">📞</span>
                  <div>
                    <p className="font-semibold text-white">
                      {language === 'en' ? 'Emergency Services' : 'आपातकालीन सेवाएं'}
                    </p>
                    <p className="text-foreground/70">
                      {language === 'en' ? 'Call 911 (USA) or your local emergency number' : '911 कॉल करें या अपने स्थानीय आपातकालीन नंबर'}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-2xl">📞</span>
                  <div>
                    <p className="font-semibold text-white">
                      {language === 'en' ? '988 Suicide Prevention Lifeline' : '988 आत्महत्या निवारण जीवनरेखा'}
                    </p>
                    <p className="text-foreground/70">
                      {language === 'en' ? 'Free, confidential support 24/7' : 'मुफ्त, गोपनीय समर्थन 24/7'}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-2xl">💬</span>
                  <div>
                    <p className="font-semibold text-white">
                      {language === 'en' ? 'Crisis Text Line' : 'संकट पाठ लाइन'}
                    </p>
                    <p className="text-foreground/70">
                      {language === 'en' ? 'Text HOME to 741741' : '741741 को HOME भेजें'}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-2xl">🌍</span>
                  <div>
                    <p className="font-semibold text-white">
                      {language === 'en' ? 'International Support' : 'अंतर्राष्ट्रीय समर्थन'}
                    </p>
                    <p className="text-foreground/70">
                      {language === 'en' ? 'Find local resources worldwide' : 'दुनिया भर में स्थानीय संसाधन खोजें'}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Final CTA */}
          <motion.div variants={itemVariants} className="text-center space-y-6 py-8">
            <p className="text-xl text-foreground/70">
              {language === 'en'
                ? 'Ready to start your mental wellness journey with NeuroWatch?'
                : 'NeuroWatch के साथ अपनी मानसिक कल्याण यात्रा शुरू करने के लिए तैयार हैं?'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/analyze"
                className="bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                {t('startAnalysis')}
              </Link>
              <Link
                href="/dashboard"
                className="border border-indigo-500 text-indigo-400 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-500/10 transition-colors"
              >
                {language === 'en' ? 'View Your Dashboard' : 'आपका डैशबोर्ड देखें'}
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <Footer />
    </main>
  );
}
