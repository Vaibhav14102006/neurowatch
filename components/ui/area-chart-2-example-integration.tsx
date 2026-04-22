import React, { useState, useMemo, useEffect } from 'react';
import {
  StackedAreaChart,
  LinearXAxis,
  LinearYAxis,
  LinearXAxisTickSeries,
  LinearXAxisTickLabel,
  LinearYAxisTickSeries,
  StackedAreaSeries,
  Line,
  Area,
  Gradient,
  GradientStop,
  GridlineSeries,
  Gridline,
  Count,
} from 'reaviz';
import { motion } from 'framer-motion';

/**
 * Example: Wellness Analytics Component with Real Data Integration
 * 
 * This component demonstrates how to:
 * 1. Connect to your existing context or API
 * 2. Transform mood/sentiment data into chart format
 * 3. Calculate real metrics from historical data
 * 4. Implement responsive updates
 */

interface WellnessAnalyticsWithDataProps {
  // Optional: pass real data from context/props
  moodHistory?: Array<{ date: Date; mood: number }>;
  sentimentHistory?: Array<{ date: Date; sentiment: string }>;
  behaviorData?: Array<{ date: Date; score: number }>;
}

// Helper function to transform mood data into chart format
const transformMoodToChartData = (
  moodHistory?: Array<{ date: Date; mood: number }>
) => {
  if (!moodHistory || moodHistory.length === 0) {
    return []; // Return empty, component will use defaults
  }

  // Group moods into categories
  const goodDays: { key: Date; data: number }[] = [];
  const cautionDays: { key: Date; data: number }[] = [];
  const alertDays: { key: Date; data: number }[] = [];

  moodHistory.forEach(({ date, mood }) => {
    const entry = { key: date, data: Math.abs(mood) };
    
    if (mood >= 70) {
      goodDays.push(entry);
    } else if (mood >= 40) {
      cautionDays.push(entry);
    } else {
      alertDays.push(entry);
    }
  });

  return [
    { key: 'Good', data: goodDays },
    { key: 'Caution', data: cautionDays },
    { key: 'Alert', data: alertDays },
  ];
};

// Helper to calculate metrics from data
const calculateMetrics = (moodHistory?: Array<{ date: Date; mood: number }>) => {
  if (!moodHistory || moodHistory.length === 0) {
    return {
      avgMood: 0,
      sentimentRate: 0,
      behaviorHealth: 0,
    };
  }

  const moods = moodHistory.map(m => m.mood);
  const avgMood = Math.round(moods.reduce((a, b) => a + b) / moods.length);
  
  // Example: calculate positive sentiment as > 60 mood
  const positiveCount = moods.filter(m => m > 60).length;
  const sentimentRate = Math.round((positiveCount / moods.length) * 100);

  // Example: behavior health is average of mood values
  const behaviorHealth = avgMood;

  return {
    avgMood,
    sentimentRate,
    behaviorHealth,
  };
};

/**
 * EXAMPLE 1: Using with Context Data
 * 
 * If you have WellnessContext in your app:
 * 
 * const { moodHistory } = useContext(WellnessContext);
 * const chartData = transformMoodToChartData(moodHistory);
 * const metrics = calculateMetrics(moodHistory);
 */

/**
 * EXAMPLE 2: Using with API Data
 * 
 * useEffect(() => {
 *   fetchWellnessData().then(data => {
 *     setChartData(transformMoodToChartData(data));
 *   });
 * }, []);
 */

/**
 * EXAMPLE 3: Using with Local Storage
 * 
 * const savedMoodHistory = JSON.parse(
 *   localStorage.getItem('moodHistory') || '[]'
 * );
 * const chartData = transformMoodToChartData(
 *   savedMoodHistory.map(m => ({...m, date: new Date(m.date)}))
 * );
 */

// Example of using the component with data
export const WellnessAnalyticsWithData: React.FC<WellnessAnalyticsWithDataProps> = ({
  moodHistory,
  sentimentHistory,
  behaviorData,
}) => {
  const [timeRange, setTimeRange] = useState('last-7-days');
  const [metrics, setMetrics] = useState({
    avgMood: 72,
    sentimentRate: 68,
    behaviorHealth: 81,
  });

  // Transform data when mood history changes
  useEffect(() => {
    const calculated = calculateMetrics(moodHistory);
    setMetrics({
      avgMood: calculated.avgMood,
      sentimentRate: calculated.sentimentRate,
      behaviorHealth: calculated.behaviorHealth,
    });
  }, [moodHistory]);

  const chartData = useMemo(() => {
    const data = transformMoodToChartData(moodHistory);
    
    if (data.length === 0) {
      // Return default data if no real data available
      return [
        { key: 'Good', data: [] },
        { key: 'Caution', data: [] },
        { key: 'Alert', data: [] },
      ];
    }

    // Filter by time range
    let daysToDisplay = 7;
    switch (timeRange) {
      case 'last-30-days':
        daysToDisplay = 30;
        break;
      case 'last-90-days':
        daysToDisplay = 90;
        break;
    }

    return data.map(series => ({
      ...series,
      data: series.data.slice(-daysToDisplay),
    }));
  }, [moodHistory, timeRange]);

  return (
    <div className="flex flex-col justify-between pt-4 pb-4 bg-white dark:bg-[#0f0f1a] rounded-3xl shadow-lg max-w-[600px] w-full">
      <div className="flex justify-between items-center p-7">
        <h3 className="text-3xl font-bold text-neutral-800 dark:text-white">
          Wellness Report
        </h3>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="bg-neutral-200 dark:bg-[#262631] text-neutral-800 dark:text-white p-2 rounded-md"
        >
          <option value="last-7-days">Last 7 Days</option>
          <option value="last-30-days">Last 30 Days</option>
          <option value="last-90-days">Last 90 Days</option>
        </select>
      </div>

      {/* Chart would render here */}
      <div className="text-center p-8 text-neutral-500">
        {chartData[0]?.data?.length === 0 ? (
          <p>No data available. Start tracking your wellness!</p>
        ) : (
          <p>Chart rendering with {chartData[0]?.data?.length || 0} data points</p>
        )}
      </div>

      {/* Metrics display */}
      <div className="pl-8 pr-8 space-y-4">
        <div className="flex justify-between">
          <span>Average Mood Score</span>
          <span className="font-bold">{metrics.avgMood}%</span>
        </div>
        <div className="flex justify-between">
          <span>Sentiment Positive Rate</span>
          <span className="font-bold">{metrics.sentimentRate}%</span>
        </div>
        <div className="flex justify-between">
          <span>Behavior Health Index</span>
          <span className="font-bold">{metrics.behaviorHealth}%</span>
        </div>
      </div>
    </div>
  );
};

export default WellnessAnalyticsWithData;

/**
 * HOW TO USE IN YOUR APP:
 * 
 * // Option 1: With context
 * import { useContext } from 'react';
 * import { MoodContext } from '@/lib/context'; // Your context
 * 
 * function DashboardPage() {
 *   const { moodHistory } = useContext(MoodContext);
 *   return <WellnessAnalyticsWithData moodHistory={moodHistory} />;
 * }
 * 
 * // Option 2: With API
 * import { useEffect, useState } from 'react';
 * 
 * function AnalyticsPage() {
 *   const [data, setData] = useState(null);
 *   
 *   useEffect(() => {
 *     fetch('/api/wellness-metrics')
 *       .then(r => r.json())
 *       .then(setData);
 *   }, []);
 *   
 *   return <WellnessAnalyticsWithData moodHistory={data} />;
 * }
 * 
 * // Option 3: With props from parent
 * <WellnessAnalyticsWithData 
 *   moodHistory={moodHistoryFromParent}
 *   sentimentHistory={sentimentFromParent}
 *   behaviorData={behaviorFromParent}
 * />
 */
