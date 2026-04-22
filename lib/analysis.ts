export type MoodLevel = 'very_happy' | 'happy' | 'neutral' | 'sad' | 'very_sad';
export type SentimentLevel = 'very_positive' | 'positive' | 'mixed' | 'negative' | 'very_negative';
export type BehaviorType = 'sleeping' | 'eating' | 'energy' | 'concentration' | 'social';
export type RiskLevel = 'green' | 'yellow' | 'red';

export interface EmotionBreakdown {
  stress: number; // 0-100
  sadness: number; // 0-100
  fatigue: number; // 0-100
  motivation: number; // 0-100
}

export interface WellnessScore {
  moodScore: number; // 0-1
  sentimentScore: number; // 0-1
  behaviorScore: number; // 0-1
  overallScore: number; // 0-1
  riskLevel: RiskLevel;
  timestamp: number;
  emotionBreakdown: EmotionBreakdown;
  isCrisisDetected: boolean;
  influenceFactors: {
    moodInfluence: number; // 30%
    sentimentInfluence: number; // 40%
    behaviorInfluence: number; // 30%
  };
}

export interface AnalysisData {
  mood: MoodLevel;
  sentiment: SentimentLevel;
  behaviors: BehaviorType[];
  score: WellnessScore;
}

// Mood scoring: 1 = very happy, 0 = very sad
const moodScores: Record<MoodLevel, number> = {
  'very_happy': 1.0,
  'happy': 0.75,
  'neutral': 0.5,
  'sad': 0.25,
  'very_sad': 0.0,
};

// Sentiment scoring: 1 = very positive, 0 = very negative
const sentimentScores: Record<SentimentLevel, number> = {
  'very_positive': 1.0,
  'positive': 0.75,
  'mixed': 0.5,
  'negative': 0.25,
  'very_negative': 0.0,
};

// Behavior scoring: each behavior reduces the score
const behaviorPenalty = 0.2; // Each behavior reduces score by 20%

// Emotion breakdown calculation
export const calculateEmotionBreakdown = (
  mood: MoodLevel,
  sentiment: SentimentLevel,
  behaviors: BehaviorType[]
): EmotionBreakdown => {
  const moodScore = moodScores[mood];
  const sentimentScore = sentimentScores[sentiment];
  const behaviorCount = behaviors.length;

  // Stress: inversely related to sentiment and mood
  const stress = Math.round((1 - sentimentScore * 0.4 - moodScore * 0.3 + behaviorCount * 0.15) * 100);
  
  // Sadness: directly related to sad moods and negative sentiment
  const sadness = Math.round((1 - moodScore) * 60 + (1 - sentimentScore) * 40);
  
  // Fatigue: related to energy behaviors and mood
  const fatigue = Math.round((behaviors.includes('energy') ? 60 : 20) + (1 - moodScore) * 30);
  
  // Motivation: inverse of sadness and stress, related to mood
  const motivation = Math.round(moodScore * 100 - (1 - sentimentScore) * 30 - behaviorCount * 10);

  return {
    stress: Math.max(0, Math.min(100, stress)),
    sadness: Math.max(0, Math.min(100, sadness)),
    fatigue: Math.max(0, Math.min(100, fatigue)),
    motivation: Math.max(0, Math.min(100, motivation)),
  };
};

// Crisis detection
export const detectCrisis = (
  mood: MoodLevel,
  sentiment: SentimentLevel,
  behaviors: BehaviorType[]
): boolean => {
  const moodScore = moodScores[mood];
  const sentimentScore = sentimentScores[sentiment];
  const behaviorScore = 1.0 - behaviors.length * behaviorPenalty;
  
  const overallScore = (moodScore * 0.3) + (sentimentScore * 0.4) + (behaviorScore * 0.3);
  
  // Crisis if overall score is very low (below 0.2) OR combination of very sad + very negative
  return overallScore < 0.2 || (moodScore < 0.15 && sentimentScore < 0.15);
};

export const analyzeMood = (mood: MoodLevel): number => {
  return moodScores[mood];
};

export const analyzeSentiment = (sentiment: SentimentLevel): number => {
  return sentimentScores[sentiment];
};

export const analyzeBehavior = (behaviors: BehaviorType[]): number => {
  // Start with 1.0, reduce by 20% for each behavior reported
  let score = 1.0;
  score -= behaviors.length * behaviorPenalty;
  // Ensure score doesn't go below 0
  return Math.max(0, score);
};

export const calculateWellnessScore = (
  mood: MoodLevel,
  sentiment: SentimentLevel,
  behaviors: BehaviorType[]
): WellnessScore => {
  const moodScore = analyzeMood(mood);
  const sentimentScore = analyzeSentiment(sentiment);
  const behaviorScore = analyzeBehavior(behaviors);

  // Weighted calculation: Mood 30%, Sentiment 40%, Behavior 30%
  const overallScore = (moodScore * 0.3) + (sentimentScore * 0.4) + (behaviorScore * 0.3);

  // Determine risk level
  let riskLevel: RiskLevel;
  if (overallScore >= 0.65) {
    riskLevel = 'green'; // Good wellness
  } else if (overallScore >= 0.35) {
    riskLevel = 'yellow'; // Caution
  } else {
    riskLevel = 'red'; // High risk
  }

  return {
    moodScore,
    sentimentScore,
    behaviorScore,
    overallScore,
    riskLevel,
    timestamp: Date.now(),
    emotionBreakdown: calculateEmotionBreakdown(mood, sentiment, behaviors),
    isCrisisDetected: detectCrisis(mood, sentiment, behaviors),
    influenceFactors: {
      moodInfluence: moodScore * 0.3,
      sentimentInfluence: sentimentScore * 0.4,
      behaviorInfluence: behaviorScore * 0.3,
    },
  };
};

export const getRiskLevelColor = (riskLevel: RiskLevel): string => {
  switch (riskLevel) {
    case 'green':
      return '#14b8a6'; // teal
    case 'yellow':
      return '#f59e0b'; // amber
    case 'red':
      return '#ef4444'; // red
  }
};

export const getRiskLevelLabel = (riskLevel: RiskLevel, language: 'en' | 'hi'): string => {
  const labels = {
    en: { green: 'Good', yellow: 'Caution', red: 'High Risk' },
    hi: { green: 'अच्छा', yellow: 'सावधानी', red: 'उच्च जोखिम' },
  };
  return labels[language][riskLevel];
};

// Storage utilities
const STORAGE_KEY = 'wellness_analyses';

export const saveAnalysis = (data: AnalysisData): void => {
  if (typeof window === 'undefined') return;
  
  try {
    const existing = localStorage.getItem(STORAGE_KEY);
    const analyses: AnalysisData[] = existing ? JSON.parse(existing) : [];
    analyses.push(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(analyses));
  } catch (error) {
    console.error('Failed to save analysis:', error);
  }
};

export const getAnalyses = (): AnalysisData[] => {
  if (typeof window === 'undefined') return [];
  
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to load analyses:', error);
    return [];
  }
};

export const clearAnalyses = (): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear analyses:', error);
  }
};

export const getLatestAnalysis = (): AnalysisData | null => {
  const analyses = getAnalyses();
  return analyses.length > 0 ? analyses[analyses.length - 1] : null;
};

export const getAnalysisStats = () => {
  const analyses = getAnalyses();
  if (analyses.length === 0) {
    return null;
  }

  const scores = analyses.map(a => a.score.overallScore);
  const moodScores = analyses.map(a => a.score.moodScore);
  const sentimentScores = analyses.map(a => a.score.sentimentScore);

  return {
    totalCount: analyses.length,
    averageScore: scores.reduce((a, b) => a + b, 0) / scores.length,
    peakScore: Math.max(...scores),
    lowestScore: Math.min(...scores),
    averageMood: moodScores.reduce((a, b) => a + b, 0) / moodScores.length,
    averageSentiment: sentimentScores.reduce((a, b) => a + b, 0) / sentimentScores.length,
    lastAnalysisTime: analyses[analyses.length - 1].score.timestamp,
  };
};
