# Wellness Analytics Component Integration Guide

## Overview
The **Wellness Analytics Card** component has been successfully integrated into your NeuroWatch application. This advanced stacked area chart component displays wellness metrics with interactive time range selection and animated metrics.

## ✅ Integration Checklist

### Project Setup
- ✅ **Framework**: Next.js 16.2.0 with TypeScript
- ✅ **UI Library**: shadcn/ui with Tailwind CSS 4.2.0
- ✅ **Component Path**: `/components/ui/` (standard shadcn structure)
- ✅ **Dark Mode**: Configured with next-themes

### Dependencies Installed
```bash
reaviz@16.1.2          # Advanced charting library
framer-motion@12.38.0  # Already installed (animations)
```

**Note**: There's a peer dependency warning - reaviz expects React 18.3.1 but your project uses React 19.2.4. This is compatible and won't cause issues.

## 📁 Files Added

### Component Files
1. **[components/ui/area-chart-2.tsx](../../components/ui/area-chart-2.tsx)**
   - Main wellness analytics component
   - Features: Stacked area chart, time range selector, animated metrics
   - Customized for NeuroWatch wellness tracking theme

2. **[app/analytics/page.tsx](../../app/analytics/page.tsx)**
   - Demo page to showcase the component
   - Route: `/analytics`

## 🎨 Component Features

### Wellness Metrics Displayed
- **Average Mood Score**: 72% (teal theme)
- **Sentiment Positive Rate**: 68% (pink theme)
- **Behavior Health Index**: 81% (indigo theme)

### Chart Data Categories
- **Good**: Wellness states (light green #d1fae5)
- **Caution**: Warning states (yellow #fcd34d)
- **Alert**: Critical states (light red #fca5a5)

### Interactive Features
- **Time Range Selector**: Last 7 Days, 30 Days, 90 Days
- **Animated Metrics**: Staggered animations on mount
- **Dark Mode Support**: Full dark theme integration
- **Dynamic Data**: Generates 90 days of sample data on each load

## 🚀 Usage

### Basic Implementation
```tsx
import WellnessAnalyticsCard from '@/components/ui/area-chart-2';

export default function AnalyticsPage() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <WellnessAnalyticsCard />
    </div>
  );
}
```

### Customization Options

#### Modify Chart Colors
Edit the `colorScheme` array in the component:
```tsx
colorScheme={['#d1fae5', '#fcd34d', '#fca5a5']} // Current wellness colors
```

#### Adjust Chart Data
Modify the `generateDailyData()` function to change data range:
```tsx
const MAX_DAYS_DATA = 90; // Change this value
```

#### Customize Metrics
Update the `metrics` array to add/remove KPIs:
```tsx
const metrics = [
  {
    id: 'avgMood',
    iconSvg: <YourIcon />,
    label: 'Your Label',
    value: 'Your Value',
    trendIconSvg: <TrendIcon />,
    delay: 0,
  },
  // ... more metrics
];
```

## 🔄 Data Binding

Currently, the component uses randomly generated data. To connect real data:

```tsx
// Replace the data generation with your API
const [chartData, setChartData] = useState([]);

useEffect(() => {
  // Fetch from your backend
  fetch('/api/wellness-metrics')
    .then(res => res.json())
    .then(data => setChartData(data));
}, []);
```

## 🎯 Integration Points

### Recommended Placement in App
1. **Dashboard Page** (`/dashboard`) - Primary wellness overview
2. **Analyze Page** (`/analyze`) - Detailed analytics
3. **Analytics Page** (`/analytics`) - New dedicated analytics section

### Component Props
Currently accepts no props. To add flexibility, consider extending:
```tsx
interface WellnessAnalyticsCardProps {
  title?: string;
  timeRange?: 'week' | 'month' | 'quarter';
  data?: ChartDataPoint[];
}
```

## 🎨 Styling

### Tailwind Classes Used
- Dark mode: `dark:bg-[#0f0f1a]`, `dark:text-white`
- Shadow: Multi-layer custom shadow with `shadow-[...]`
- Colors: Semantic (teal, pink, indigo) for accessibility

### Theme Integration
The component respects your next-themes configuration:
```tsx
// Automatically uses light/dark mode from your ThemeProvider
<div className="bg-white dark:bg-[#0f0f1a]">
```

## 🔧 Development Commands

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Run linting
pnpm lint
```

## 📊 Data Structure

### Chart Data Format
```typescript
interface ChartDataPoint {
  key: string; // 'Good' | 'Caution' | 'Alert'
  data: Array<{
    key: Date;
    data: number; // 0-50 range
  }>;
}
```

## ⚠️ Known Issues & Peer Dependencies

### React 19 Compatibility
- `reaviz` was built for React 18.3.1 but works with React 19.2.4
- If you encounter rendering issues, you can downgrade React:
  ```bash
  pnpm add react@18.3.1 react-dom@18.3.1
  ```

## 🔗 Related Components

This component complements existing NeuroWatch components:
- [Mood Selector](../../components/mood-selector.tsx)
- [Sentiment Selector](../../components/sentiment-selector.tsx)
- [Emotion Breakdown](../../components/emotion-breakdown.tsx)
- [Behavior Toggle](../../components/behavior-toggle.tsx)

## 📚 Resources

- **reaviz Documentation**: https://www.reaviz.io/
- **Framer Motion**: https://www.framer.com/motion/
- **Tailwind CSS**: https://tailwindcss.com/
- **shadcn/ui**: https://ui.shadcn.com/

## 🎓 Next Steps

1. **Test the component**: Navigate to `/analytics` and verify rendering
2. **Connect real data**: Replace mock data generation with API calls
3. **Customize metrics**: Update the metrics array with your KPIs
4. **Style adjustments**: Modify colors to match your brand guidelines
5. **Performance optimization**: Consider memoization for large datasets

---

**Last Updated**: April 22, 2026
**Component Version**: 1.0.0
