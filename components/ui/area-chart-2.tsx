'use client';

import React, { useState, useMemo } from 'react';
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

// Data Generation and Validation
const MAX_DAYS_DATA = 90;

const generateDailyData = (days: number): { key: Date; data: number }[] => {
  const data: { key: Date; data: number }[] = [];
  const today = new Date();
  for (let i = 0; i < days; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() - (days - 1 - i));
    date.setHours(0, 0, 0, 0);
    data.push({
      key: date,
      data: Math.floor(Math.random() * (50 - 5 + 1)) + 5,
    });
  }
  return data;
};

const baseMultiDateDataRaw = [
  {
    key: 'Good',
    data: generateDailyData(MAX_DAYS_DATA),
  },
  {
    key: 'Caution',
    data: generateDailyData(MAX_DAYS_DATA),
  },
  {
    key: 'Alert',
    data: generateDailyData(MAX_DAYS_DATA),
  },
];

baseMultiDateDataRaw.forEach(series => {
  if (series.data) {
    series.data.forEach(item => {
      if (typeof item.data !== 'number' || isNaN(item.data)) {
        item.data = 0;
      }
    });
  }
});

const baseMultiDateData = baseMultiDateDataRaw;

interface WellnessAnalyticsCardProps {}

function WellnessAnalyticsCard({}: WellnessAnalyticsCardProps): JSX.Element {
  const [timeRange, setTimeRange] = useState('last-7-days');

  const handleTimeRangeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setTimeRange(event.target.value);
  };

  const chartData = useMemo(() => {
    let daysToDisplay;
    switch (timeRange) {
      case 'last-30-days':
        daysToDisplay = 30;
        break;
      case 'last-90-days':
        daysToDisplay = 90;
        break;
      case 'last-7-days':
      default:
        daysToDisplay = 7;
        break;
    }
    return baseMultiDateData.map(series => ({
      ...series,
      data: series.data.slice(-daysToDisplay),
    }));
  }, [timeRange]);

  const goodWellnessData = {
    count: 245,
    percentage: 18,
    trend: 'up',
    comparisonText: 'Compared to 207 last week',
  };

  const totalAssessmentsData = {
    count: 892,
    percentage: 8,
    trend: 'up',
    comparisonText: 'Compared to 827 last week',
  };

  const metrics = [
    {
      id: 'avgMood',
      iconSvg: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 1.66663C5.40501 1.66663 1.66667 5.40498 1.66667 9.99996C1.66667 14.595 5.40501 18.3333 10 18.3333C14.595 18.3333 18.3333 14.595 18.3333 9.99996C18.3333 5.40498 14.595 1.66663 10 1.66663ZM7.50001 7.91663C7.97276 7.91663 8.33334 8.2772 8.33334 8.74996C8.33334 9.22271 7.97276 9.58329 7.50001 9.58329C7.02726 9.58329 6.66667 9.22271 6.66667 8.74996C6.66667 8.2772 7.02726 7.91663 7.50001 7.91663ZM12.5 7.91663C12.9728 7.91663 13.3333 8.2772 13.3333 8.74996C13.3333 9.22271 12.9728 9.58329 12.5 9.58329C12.0272 9.58329 11.6667 9.22271 11.6667 8.74996C11.6667 8.2772 12.0272 7.91663 12.5 7.91663ZM10 10.8333C8.61667 10.8333 7.43334 11.75 7.03334 13.0833H12.9667C12.5667 11.75 11.3833 10.8333 10 10.8333Z" fill="#14b8a6" />
        </svg>
      ),
      label: 'Average Mood Score',
      value: '72%',
      trendIconSvg: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="28" height="28" rx="14" fill="#14b8a6" fillOpacity="0.4" />
          <path d="M9.50134 12.6111L14.0013 8.16663M14.0013 8.16663L18.5013 12.6111M14.0013 8.16663L14.0013 19.8333" stroke="#14b8a6" strokeWidth="2" strokeLinecap="square" />
        </svg>
      ),
      delay: 0,
    },
    {
      id: 'sentimentLevel',
      iconSvg: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 1.66663C5.40501 1.66663 1.66667 5.40498 1.66667 9.99996C1.66667 14.595 5.40501 18.3333 10 18.3333C14.595 18.3333 18.3333 14.595 18.3333 9.99996C18.3333 5.40498 14.595 1.66663 10 1.66663ZM10 2.91663C13.9194 2.91663 17.0833 6.08052 17.0833 9.99996C17.0833 13.9194 13.9194 17.0833 10 17.0833C6.08056 17.0833 2.91667 13.9194 2.91667 9.99996C2.91667 6.08052 6.08056 2.91663 10 2.91663ZM6.66667 8.33329C6.2046 8.33329 5.83334 8.70455 5.83334 9.16663C5.83334 9.62871 6.2046 9.99996 6.66667 9.99996C7.12875 9.99996 7.5 9.62871 7.5 9.16663C7.5 8.70455 7.12875 8.33329 6.66667 8.33329ZM13.3333 8.33329C12.8713 8.33329 12.5 8.70455 12.5 9.16663C12.5 9.62871 12.8713 9.99996 13.3333 9.99996C13.7954 9.99996 14.1667 9.62871 14.1667 9.16663C14.1667 8.70455 13.7954 8.33329 13.3333 8.33329ZM10 11.25C9.01334 11.25 8.10056 11.7033 7.49167 12.4075C7.34501 12.5683 7.375 12.8217 7.55501 12.935C7.73501 13.0483 7.98334 12.9858 8.12834 12.825C8.62001 12.2317 9.28084 11.875 10 11.875C10.7192 11.875 11.38 12.2317 11.8717 12.825C12.0167 12.9858 12.265 13.0483 12.445 12.935C12.625 12.8217 12.655 12.5683 12.5083 12.4075C11.8994 11.7033 10.9867 11.25 10 11.25Z" fill="#ec4899" />
        </svg>
      ),
      label: 'Sentiment Positive Rate',
      value: '68%',
      trendIconSvg: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="28" height="28" rx="14" fill="#ec4899" fillOpacity="0.4" />
          <path d="M9.50134 12.6111L14.0013 8.16663M14.0013 8.16663L18.5013 12.6111M14.0013 8.16663L14.0013 19.8333" stroke="#ec4899" strokeWidth="2" strokeLinecap="square" />
        </svg>
      ),
      delay: 0.05,
    },
    {
      id: 'behaviorHealth',
      iconSvg: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 1.66663C5.40501 1.66663 1.66667 5.40498 1.66667 9.99996C1.66667 14.595 5.40501 18.3333 10 18.3333C14.595 18.3333 18.3333 14.595 18.3333 9.99996C18.3333 5.40498 14.595 1.66663 10 1.66663ZM10 2.91663C13.9194 2.91663 17.0833 6.08052 17.0833 9.99996C17.0833 13.9194 13.9194 17.0833 10 17.0833C6.08056 17.0833 2.91667 13.9194 2.91667 9.99996C2.91667 6.08052 6.08056 2.91663 10 2.91663ZM7.5 6.66663C7.03775 6.66663 6.66667 7.0377 6.66667 7.49996C6.66667 7.96221 7.03775 8.33329 7.5 8.33329C7.96225 8.33329 8.33334 7.96221 8.33334 7.49996C8.33334 7.0377 7.96225 6.66663 7.5 6.66663ZM12.5 6.66663C12.0378 6.66663 11.6667 7.0377 11.6667 7.49996C11.6667 7.96221 12.0378 8.33329 12.5 8.33329C12.9622 8.33329 13.3333 7.96221 13.3333 7.49996C13.3333 7.0377 12.9622 6.66663 12.5 6.66663ZM10 10.625C9.02334 10.625 8.11056 11.0783 7.50167 11.7825C7.35501 11.9433 7.385 12.1967 7.565 12.31C7.745 12.4233 7.99334 12.3608 8.13834 12.2C8.63001 11.6067 9.29084 11.25 10 11.25C10.7092 11.25 11.37 11.6067 11.8617 12.2C12.0067 12.3608 12.255 12.4233 12.435 12.31C12.615 12.1967 12.645 11.9433 12.4983 11.7825C11.8894 11.0783 10.9767 10.625 10 10.625Z" fill="#6366f1" />
        </svg>
      ),
      label: 'Behavior Health Index',
      value: '81%',
      trendIconSvg: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="28" height="28" rx="14" fill="#6366f1" fillOpacity="0.4" />
          <path d="M9.50134 12.6111L14.0013 8.16663M14.0013 8.16663L18.5013 12.6111M14.0013 8.16663L14.0013 19.8333" stroke="#6366f1" strokeWidth="2" strokeLinecap="square" />
        </svg>
      ),
      delay: 0.1,
    },
  ];

  return (
    <div className="flex flex-col justify-between pt-4 pb-4 bg-white dark:bg-[#0f0f1a] rounded-3xl shadow-[11px_21px_3px_rgba(0,0,0,0.06),14px_27px_7px_rgba(0,0,0,0.10),19px_38px_14px_rgba(0,0,0,0.13),27px_54px_27px_rgba(0,0,0,0.16),39px_78px_50px_rgba(0,0,0,0.20),55px_110px_86px_rgba(0,0,0,0.26)] max-w-[600px] w-full h-[714px] overflow-hidden transition-colors duration-300">
      <div className="flex justify-between items-center p-7 pt-6 pb-8">
        <h3 className="text-3xl text-left font-bold text-neutral-800 dark:text-white">
          Wellness Report
        </h3>
        <select
          value={timeRange}
          onChange={handleTimeRangeChange}
          aria-label="Select time range"
          className="bg-neutral-200 dark:bg-[#262631] text-neutral-800 dark:text-white p-3 pt-2 pb-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="last-7-days">Last 7 Days</option>
          <option value="last-30-days">Last 30 Days</option>
          <option value="last-90-days">Last 90 Days</option>
        </select>
      </div>
      <div className="flex gap-8 w-full pl-8 pr-8 mb-4">
        <div className="flex gap-2 items-center">
          <div className="w-4 h-4 bg-[#d1fae5]" />
          <span className="text-neutral-600 dark:text-[#9A9AAF] text-xs">Good</span>
        </div>
        <div className="flex gap-2 items-center">
          <div className="w-4 h-4 bg-[#fcd34d]" />
          <span className="text-neutral-600 dark:text-[#9A9AAF] text-xs">Caution</span>
        </div>
        <div className="flex gap-2 items-center">
          <div className="w-4 h-4 bg-[#fca5a5]" />
          <span className="text-neutral-600 dark:text-[#9A9AAF] text-xs">Alert</span>
        </div>
      </div>

      <StackedAreaChart
        id="stacked-wellness-chart"
        height={250}
        data={chartData}
        xAxis={
          <LinearXAxis
            type="time"
            tickSeries={
              <LinearXAxisTickSeries
                tickSize={10}
                label={
                  <LinearXAxisTickLabel
                    format={(v: Date) =>
                      new Date(v).toLocaleDateString('en-US', {
                        month: 'numeric',
                        day: 'numeric',
                      })
                    }
                    fill="#9A9AAF"
                  />
                }
              />
            }
          />
        }
        yAxis={
          <LinearYAxis
            axisLine={null}
            tickSeries={<LinearYAxisTickSeries line={null} label={null} tickSize={10} />}
          />
        }
        series={
          <StackedAreaSeries
            line={<Line strokeWidth={3} glow={{ blur: 10 }} />}
            area={
              <Area
                glow={{ blur: 20 }}
                color="transparent"
                gradient={
                  <Gradient
                    stops={[
                      <GradientStop key="gstop1" stopOpacity={0} />,
                      <GradientStop key="gstop2" offset="80%" stopOpacity={0.2} />,
                    ]}
                  />
                }
              />
            }
            colorScheme={['#d1fae5', '#fcd34d', '#fca5a5']}
          />
        }
        gridlines={<GridlineSeries line={<Gridline strokeColor="#7E7E8F75" />} />}
      />

      <div className="flex w-full pl-8 pr-8 justify-between pb-2 pt-8">
        <div className="flex flex-col gap-2 w-1/2">
          <span className="text-xl text-neutral-700 dark:text-neutral-300">Good Wellness</span>
          <div className="flex items-center gap-2">
            <Count
              className="font-mono text-4xl font-semibold text-neutral-800 dark:text-white"
              from={0}
              to={goodWellnessData.count}
            />
            <div className="flex bg-[#14b8a6]/40 p-1 pl-2 pr-2 items-center rounded-full text-[#14b8a6]">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none">
                <path d="M5.50134 9.11119L10.0013 4.66675M10.0013 4.66675L14.5013 9.11119M10.0013 4.66675L10.0013 16.3334" stroke="#14b8a6" strokeWidth="2" strokeLinecap="square" />
              </svg>
              {goodWellnessData.percentage}%
            </div>
          </div>
          <span className="text-neutral-500 dark:text-[#9A9AAF] text-sm">
            {goodWellnessData.comparisonText}
          </span>
        </div>
        <div className="flex flex-col gap-2 w-1/2">
          <span className="text-xl text-neutral-700 dark:text-neutral-300">Total Assessments</span>
          <div className="flex items-center gap-2">
            <Count
              className="font-mono text-4xl font-semibold text-neutral-800 dark:text-white"
              from={0}
              to={totalAssessmentsData.count}
            />
            <div className="flex bg-[#14b8a6]/40 p-1 pl-2 pr-2 items-center rounded-full text-[#14b8a6]">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none">
                <path d="M14.4987 11.8888L9.99866 16.3333M9.99866 16.3333L5.49866 11.8888M9.99866 16.3333V4.66658" stroke="#14b8a6" strokeWidth="2" strokeLinecap="square" />
              </svg>
              {totalAssessmentsData.percentage}%
            </div>
          </div>
          <span className="text-neutral-500 dark:text-[#9A9AAF] text-sm">
            {totalAssessmentsData.comparisonText}
          </span>
        </div>
      </div>

      <div className="flex flex-col pl-8 pr-8 font-mono divide-y divide-neutral-200 dark:divide-[#262631]">
        {metrics.map((metric) => (
          <motion.div
            key={metric.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: metric.delay }}
            className="flex w-full pb-4 pt-4 items-center gap-2"
          >
            <div className="flex flex-row gap-2 items-center text-base w-1/2 text-neutral-500 dark:text-[#9A9AAF]">
              {metric.iconSvg}
              <span className="truncate" title={metric.label}>
                {metric.label}
              </span>
            </div>
            <div className="flex gap-2 w-1/2 justify-end items-center">
              <span className="font-semibold text-xl text-neutral-800 dark:text-white">{metric.value}</span>
              {metric.trendIconSvg}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default WellnessAnalyticsCard;
