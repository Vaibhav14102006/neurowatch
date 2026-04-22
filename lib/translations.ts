export type Language = 'en' | 'hi';

export type TranslationKey = keyof typeof translations.en;

export const translations = {
  en: {
    // Navigation
    home: 'Home',
    analyze: 'Analyze',
    dashboard: 'Dashboard',
    report: 'Report',
    awareness: 'Awareness',
    about: 'About',
    
    // Home
    appName: 'NeuroWatch',
    appTagline: 'Your Personal Mental Wellness Guardian',
    startAnalysis: 'Start Analysis',
    learnMore: 'Learn More',
    homeDescription: 'Track your mental wellness across mood, sentiment, and behavior. Get personalized insights and recommendations in a language you understand.',
    
    // Common
    language: 'Language',
    english: 'English',
    hindi: 'Hindi',
    next: 'Next',
    previous: 'Previous',
    submit: 'Submit',
    cancel: 'Cancel',
    
    // Analyze Page
    analyzeTitle: 'Mental Wellness Assessment',
    step1: 'Step 1: Mood Assessment',
    step2: 'Step 2: Sentiment Analysis',
    step3: 'Step 3: Behavior Check-in',
    moodQuestion: 'How would you describe your current mood?',
    sentimentQuestion: 'How do you feel about your current situation?',
    behaviorQuestion: 'Select the behaviors you\'ve experienced recently:',
    
    // Mood options
    veryHappy: 'Very Happy',
    happy: 'Happy',
    neutral: 'Neutral',
    sad: 'Sad',
    verySad: 'Very Sad',
    
    // Sentiment options
    veryPositive: 'Very Positive',
    positive: 'Positive',
    mixed: 'Mixed',
    negative: 'Negative',
    veryNegative: 'Very Negative',
    
    // Behavior options
    sleeping: 'Changes in Sleep',
    eating: 'Changes in Eating',
    energy: 'Low Energy',
    concentration: 'Concentration Issues',
    social: 'Social Withdrawal',
    
    // Results
    resultsTitle: 'Your Wellness Analysis',
    riskLevel: 'Wellness Risk Level',
    green: 'Good',
    yellow: 'Caution',
    red: 'High Risk',
    greenDesc: 'Your overall wellness appears to be good. Keep maintaining healthy habits.',
    yellowDesc: 'Some areas need attention. Consider discussing with a professional.',
    redDesc: 'Your wellness requires attention. Please consult with a mental health professional.',
    
    // Dashboard
    dashboardTitle: 'Your Wellness Dashboard',
    moodTrend: 'Mood Trend',
    sentimentTrend: 'Sentiment Trend',
    behaviorSummary: 'Behavior Summary',
    noData: 'No data yet. Start an analysis to see your dashboard.',
    viewReport: 'View Detailed Report',
    
    // Report
    reportTitle: 'Wellness Report',
    reportDescription: 'Detailed analysis of your mental wellness over time',
    average: 'Average',
    peak: 'Peak',
    lowest: 'Lowest',
    
    // Awareness
    awarenessTitle: 'Mental Health Awareness',
    tips: 'Wellness Tips',
    resources: 'Resources',
    tip1: 'Practice regular exercise to boost mood and energy',
    tip2: 'Maintain consistent sleep schedule for mental clarity',
    tip3: 'Practice mindfulness and meditation',
    tip4: 'Connect with friends and family regularly',
    tip5: 'Limit screen time and take digital breaks',
    tip6: 'Engage in activities that bring you joy',
    
    // About
    disclaimer: 'DISCLAIMER: This tool is for informational purposes only and should not replace professional medical advice. If you are experiencing mental health concerns, please consult with a qualified mental health professional.',
    features: 'Features',
    featuresList: 'Bilingual support (English & Hindi), Risk assessment based on proven models, Personal dashboard tracking, Detailed wellness reports, Mental health awareness resources',
    
    // Profile/Settings
    yourProgress: 'Your Progress',
    analysisCount: 'Total Analyses',
    lastAnalysis: 'Last Analysis',
    clearData: 'Clear All Data',
    
    // New Features - Emotion Breakdown
    emotionBreakdown: 'Emotion Breakdown',
    stress: 'Stress Level',
    sadness: 'Sadness',
    fatigue: 'Fatigue',
    motivation: 'Motivation',
    emotionBreakdownDesc: 'Detailed breakdown of your emotional state across multiple dimensions',
    
    // New Features - Crisis Detection
    crisisAlert: 'Crisis Alert',
    crisisDetected: 'High Risk Detected',
    crisisWarning: 'Your responses indicate you may need immediate support.',
    crisisHelplines: 'Emergency Resources',
    crisisHotline: 'Mental Health Hotline',
    call24_7: 'Available 24/7',
    
    // New Features - What Influenced Your Result
    whatInfluenced: 'What Influenced Your Result?',
    moodInfluence: 'Mood Contribution',
    sentimentInfluence: 'Sentiment Contribution',
    behaviorInfluence: 'Behavior Contribution',
    
    // New Features - Simulator
    whatIfSimulator: 'What If Simulator',
    simulatorDesc: 'Experiment with different behaviors to see how they impact your wellness score',
    adjustBehaviors: 'Adjust Your Behaviors',
    projectedScore: 'Projected Score',
    simulatorNote: 'This is a simulation. Your actual results depend on real assessments.',
    
    // New Features - Export PDF
    exportPDF: 'Export as PDF',
    exportingReport: 'Generating your report...',
    reportExported: 'Report downloaded successfully',
    downloadReport: 'Download Report',
    
    // About - NeuroWatch specific
    aboutTitle: 'About NeuroWatch',
    aboutDescription: 'NeuroWatch is your personal mental wellness guardian. We provide evidence-based assessments across mood, sentiment, and behavior patterns to help you understand and improve your mental health.',
  },
  
  hi: {
    // Navigation
    home: 'होम',
    analyze: 'विश्लेषण करें',
    dashboard: 'डैशबोर्ड',
    report: 'रिपोर्ट',
    awareness: 'जागरूकता',
    about: 'परिचय',
    
    // Home
    appName: 'NeuroWatch',
    appTagline: 'आपका व्यक्तिगत मानसिक स्वास्थ्य अभिभावक',
    startAnalysis: 'विश्लेषण शुरू करें',
    learnMore: 'और जानें',
    homeDescription: 'अपने मानसिक स्वास्थ्य को मनोदशा, भावनाओं और व्यवहार में ट्रैक करें। अपनी पसंद की भाषा में व्यक्तिगत अंतर्दृष्टि और सिफारिशें प्राप्त करें।',
    
    // Common
    language: 'भाषा',
    english: 'अंग्रेजी',
    hindi: 'हिंदी',
    next: 'अगला',
    previous: 'पिछला',
    submit: 'जमा करें',
    cancel: 'रद्द करें',
    
    // Analyze Page
    analyzeTitle: 'मानसिक स्वास्थ्य मूल्यांकन',
    step1: 'चरण 1: मनोदशा मूल्यांकन',
    step2: 'चरण 2: भावना विश्लेषण',
    step3: 'चरण 3: व्यवहार जांच',
    moodQuestion: 'आप अपनी वर्तमान मनोदशा को कैसे परिभाषित करते हैं?',
    sentimentQuestion: 'आप अपनी वर्तमान स्थिति के बारे में कैसा महसूस करते हैं?',
    behaviorQuestion: 'हाल ही में आपने जो व्यवहार अनुभव किए हैं उन्हें चुनें:',
    
    // Mood options
    veryHappy: 'बहुत खुश',
    happy: 'खुश',
    neutral: 'तटस्थ',
    sad: 'उदास',
    verySad: 'बहुत उदास',
    
    // Sentiment options
    veryPositive: 'बहुत सकारात्मक',
    positive: 'सकारात्मक',
    mixed: 'मिश्रित',
    negative: 'नकारात्मक',
    veryNegative: 'बहुत नकारात्मक',
    
    // Behavior options
    sleeping: 'नींद में बदलाव',
    eating: 'खान-पान में बदलाव',
    energy: 'कम ऊर्जा',
    concentration: 'ध्यान केंद्रित करने में समस्या',
    social: 'सामाजिक अलगाववाद',
    
    // Results
    resultsTitle: 'आपका स्वास्थ्य विश्लेषण',
    riskLevel: 'स्वास्थ्य जोखिम स्तर',
    green: 'अच्छा',
    yellow: 'सावधानी',
    red: 'उच्च जोखिम',
    greenDesc: 'आपका समग्र स्वास्थ्य अच्छा लगता है। स्वस्थ आदतों को बनाए रखते रहें।',
    yellowDesc: 'कुछ क्षेत्रों को ध्यान देने की आवश्यकता है। एक पेशेवर से बात करने पर ��िचार करें।',
    redDesc: 'आपके स्वास्थ्य को ध्यान देने की आवश्यकता है। कृपया मानसिक स्वास्थ्य पेशेवर से परामर्श लें।',
    
    // Dashboard
    dashboardTitle: 'आपका स्वास्थ्य डैशबोर्ड',
    moodTrend: 'मनोदशा प्रवृत्ति',
    sentimentTrend: 'भावना प्रवृत्ति',
    behaviorSummary: 'व्यवहार सारांश',
    noData: 'अभी कोई डेटा नहीं। विश्लेषण शुरू करने के लिए अपना डैशबोर्ड देखें।',
    viewReport: 'विस्तृत रिपोर्ट देखें',
    
    // Report
    reportTitle: 'स्वास्थ्य रिपोर्ट',
    reportDescription: 'समय के साथ आपके मानसिक स्वास्थ्य का विस्तृत विश्लेषण',
    average: 'औसत',
    peak: 'शिखर',
    lowest: 'न्यूनतम',
    
    // Awareness
    awarenessTitle: 'मानसिक स्वास्थ्य जागरूकता',
    tips: 'स्वास्थ्य सुझाव',
    resources: 'संसाधन',
    tip1: 'मनोदशा और ऊर्जा बढ़ाने के लिए नियमित व्यायाम करें',
    tip2: 'मानसिक स्पष्टता के लिए सुसंगत नींद का समय बनाए रखें',
    tip3: 'माइंडफुलनेस और ध्यान का अभ्यास करें',
    tip4: 'नियमित रूप से दोस्तों और परिवार से जुड़ें',
    tip5: 'स्क्रीन समय सीमित करें और डिजिटल ब्रेक लें',
    tip6: 'ऐसी गतिविधियों में शामिल हों जो आपको खुशी देती हैं',
    
    // About
    aboutTitle: 'NeuroWatch के बारे में',
    aboutDescription: 'NeuroWatch आपका व्यक्तिगत मानसिक स्वास्थ्य अभिभावक है। हम आपको अपने मानसिक स्वास्थ्य को समझने और सुधारने में मदद करने के लिए मनोदशा, भावना और व्यवहार पैटर्न के साथ साक्ष्य आधारित ��ूल्यांकन प्रदान करते हैं।',
    disclaimer: 'अस्वीकरण: यह उपकरण केवल सूचना के उद्देश्यों के लिए है और पेशेवर चिकित्सा सलाह की जगह नहीं ले सकता है। यदि आप मानसिक स्वास्थ्य संबंधी समस्याओं का सामना कर रहे हैं, तो कृपया एक योग्य मानसिक स्वास्थ्य पेशेवर से परामर्श लें।',
    features: 'विशेषताएं',
    featuresList: 'द्विभाषी समर्थन (अंग्रेजी और हिंदी), प्रमाणित मॉडल के आधार पर जोखिम मूल्यांकन, व्यक्तिगत डैशबोर्ड ट्रैकिंग, विस्तृत स्वास्थ्य रिपोर्ट, मानसिक स्वास्थ्य जागरूकता संसाधन',
    
    // Profile/Settings
    yourProgress: 'आपकी प्रगति',
    analysisCount: 'कुल विश्लेषण',
    lastAnalysis: 'अंतिम विश्लेषण',
    clearData: 'सभी डेटा साफ करें',
    
    // New Features - Emotion Breakdown
    emotionBreakdown: 'भावना विश्लेषण',
    stress: 'तनाव स्तर',
    sadness: 'उदासी',
    fatigue: 'थकान',
    motivation: 'प्रेरणा',
    emotionBreakdownDesc: 'आपकी भावनात्मक स्थिति का कई आयामों में विस्तृत विश्लेषण',
    
    // New Features - Crisis Detection
    crisisAlert: 'संकट सतर्कता',
    crisisDetected: 'उच्च जोखिम पाया गया',
    crisisWarning: 'आपके जवाब बताते हैं कि आपको तत्काल सहायता की आवश्यकता हो सकती है।',
    crisisHelplines: 'आपातकालीन संसाधन',
    crisisHotline: 'मानसिक स्वास्थ्य हेल्पलाइन',
    call24_7: '24/7 उपलब्ध',
    
    // New Features - What Influenced Your Result
    whatInfluenced: 'आपके परिणाम को किस ने प्रभावित किया?',
    moodInfluence: 'मनोदशा का योगदान',
    sentimentInfluence: 'भावना का योगदान',
    behaviorInfluence: 'व्यवहार का योगदान',
    
    // New Features - Simulator
    whatIfSimulator: 'क्या अगर सिम्युलेटर',
    simulatorDesc: 'विभिन्न व्यवहारों के साथ प्रयोग करें और देखें कि वे आपके स्वास्थ्य स्कोर को कैसे प्रभावित करते हैं',
    adjustBehaviors: 'अपने व्यवहार समायोजित करें',
    projectedScore: 'अनुमानित स्कोर',
    simulatorNote: 'यह एक सिम्युलेशन है। आपके वास्तविक परिणाम वास्तविक मूल्यांकन पर निर्भर करते हैं।',
    
    // New Features - Export PDF
    exportPDF: 'PDF के रूप में निर्यात करें',
    exportingReport: 'आपकी रिपोर्ट बनाई जा रही है...',
    reportExported: 'रिपोर्ट सफलतापूर्वक डाउनलोड की गई',
    downloadReport: 'रिपोर्ट डाउनलोड करें',
  }
};

export const t = (language: Language, key: keyof typeof translations.en): string => {
  return translations[language][key as any] || key;
};
