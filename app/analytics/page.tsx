import React from 'react';
import WellnessAnalyticsCard from '@/components/ui/area-chart-2';

function WellnessReportPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-4 transition-colors duration-300">
      <WellnessAnalyticsCard />
    </div>
  );
}

export default WellnessReportPage;
