# NeuroWatch - Mental Wellness Guardian

**Latest Enhancement Update - Full Feature Implementation**

## App Rebranding
- ✅ Updated all branding from "Mental Wellness Analyzer" to **NeuroWatch**
- ✅ New tagline: "Your Personal Mental Wellness Guardian"
- ✅ Updated app metadata and navbar branding
- ✅ Bilingual support for all new features (English & Hindi)

## Four Key Features Implemented

### 1. **Emotion Breakdown Meter** 📊
- **What It Does**: Provides a detailed breakdown of your emotional state across 4 dimensions
- **Dimensions**:
  - **Stress Level**: Shows how much stress you're experiencing
  - **Sadness**: Measures emotional sadness indicators
  - **Fatigue**: Detects energy depletion
  - **Motivation**: Tracks your drive and ambition levels
- **Visualization**: Interactive pie chart showing percentage distribution
- **Location**: Results page → "Emotion Breakdown" tab
- **Translation**: Full support for English and Hindi

### 2. **Crisis Detection with Helplines** 🚨
- **What It Does**: Automatically detects high-risk mental states and provides immediate support
- **Trigger**: Activates when overall wellness score is critically low (<0.2) OR combination of very sad mood + very negative sentiment
- **Alert Features**:
  - Eye-catching warning alert with crisis information
  - Emergency contact information for multiple countries
  - **Included Helplines**:
    - USA/Canada: 988 Suicide & Crisis Lifeline
    - India: AASRA (+91-22-27546669) and iCall (9152987821)
    - UK: Samaritans (116 123)
  - Emergency resources and immediate action guidance
- **Location**: Displays at top of results if crisis detected
- **Ethical Design**: Non-judgmental, supportive messaging with local resources

### 3. **What Influenced Your Result?** Panel 📈
- **What It Does**: Shows which factors contributed to your overall wellness score
- **Breakdown**:
  - **Mood Contribution**: 30% of overall score
  - **Sentiment Contribution**: 40% of overall score
  - **Behavior Contribution**: 30% of overall score
- **Visualization**: Bar chart with percentage distribution
- **Interactive**: Visual representation with colored bars for each factor
- **Location**: Results page → "What Influenced Your Result?" tab
- **Purpose**: Transparency - helps users understand their score calculation

### 4. **What If Simulator** 🔄
- **What It Does**: Experiment with behavior changes and see projected wellness scores
- **Interactive Controls**:
  - Adjust mood (5 options: Very Happy → Very Sad)
  - Change sentiment (5 options: Very Positive → Very Negative)
  - Toggle behaviors (Sleep, Eating, Energy, Concentration, Social)
- **Real-time Feedback**: Shows projected score and improvement percentage
- **Comparison**: Side-by-side current vs. projected score
- **Visual Indicator**: Arrow shows if changes improve (↑) or worsen (↓) wellness
- **Educational**: Helps users understand impact of behavior changes
- **Location**: Results page → "What If Simulator" tab
- **Disclaimer**: Clear note that this is simulation, not actual prediction

## Bonus Feature: Export Report as PDF 📥
- **What It Does**: Downloads comprehensive wellness report
- **Includes**:
  - Overall wellness score and risk level
  - Influence factor breakdown
  - Emotion breakdown visualization
  - Detailed individual scores (Mood, Sentiment, Behavior)
  - Historical stats (if available)
  - Legal disclaimer
- **Format**: HTML-based report (can be printed to PDF via browser)
- **Button Location**: Bottom of results card
- **Language Support**: Reports generated in selected language

## Technical Implementation

### Architecture
- **Frontend Framework**: Next.js 16 with App Router
- **Animations**: Framer Motion for smooth transitions
- **Charts**: Recharts for data visualizations
- **Styling**: Tailwind CSS v4 with custom glassmorphism effects
- **Storage**: Client-side localStorage (privacy-first approach)

### New Components Created
```
components/
├── emotion-breakdown.tsx     # Pie chart visualization
├── crisis-alert.tsx          # Crisis warning alert
├── influence-factors.tsx     # Bar chart of contributions
├── what-if-simulator.tsx     # Interactive simulator
└── export-button.tsx         # PDF export trigger
```

### Utility Files
```
lib/
├── pdf-export.ts             # PDF generation logic
└── analysis.ts (enhanced)    # New analysis functions
   ├── calculateEmotionBreakdown()
   ├── detectCrisis()
   └── Updated score interface with new fields
```

### Enhanced Analysis Scoring
- **Emotion Breakdown Calculation**: Dynamic percentages based on mood, sentiment, and behaviors
- **Crisis Detection Algorithm**: 
  - Triggers when score < 0.2 (very low wellness)
  - OR when mood AND sentiment are both very negative
- **Influence Factors**: Transparent percentage breakdown of score contributions

## User Experience Flow

1. **Home Page**: Users see NeuroWatch branding and quick CTA
2. **Analyze Page**: 3-step assessment (Mood → Sentiment → Behavior)
3. **Results Page**: 
   - Main overview with large score circle
   - Crisis alert (if needed)
   - Tab navigation to access features:
     - **Overview**: Main results
     - **Emotion Breakdown**: 4-dimension analysis
     - **What Influenced**: Contribution breakdown
     - **What If**: Interactive simulator
   - Export button to download report
4. **Dashboard**: Historical trends and statistics
5. **Awareness**: Mental health tips and resources
6. **About**: App information and methodology

## Bilingual Support
All features translated to:
- **English**: Complete translations
- **Hindi (हिंदी)**: Complete translations for all UI elements

## Design System
- **Color Palette**: Dark theme with glassmorphism
  - Primary: Indigo (#6366f1)
  - Secondary: Pink (#ec4899)
  - Accent: Teal (#14b8a6)
  - Backgrounds: Dark gradients (#0f0f1e → #1a1a2e)
- **Typography**: Geist font family
- **Animations**: Smooth transitions with Framer Motion
- **Mobile**: Fully responsive design

## Privacy & Ethics
- ✅ No data collection or transmission
- ✅ All data stored locally on user's device
- ✅ Clear disclaimers about tool limitations
- ✅ Crisis resources readily available
- ✅ Non-diagnostic approach (assessment, not diagnosis)
- ✅ Ethical crisis detection with proper resources

## Next Steps for Deployment
1. Customize crisis hotline numbers by user's location
2. Add analytics (optional, with user consent)
3. Implement backend for optional data sync
4. Add dark/light theme toggle (currently dark-only)
5. Consider adding more detailed reports with graphs

---

**NeuroWatch v1.0** - Empowering mental wellness through accessible, bilingual, evidence-based self-assessment.
