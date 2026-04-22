import { AnalysisData, WellnessScore } from './analysis';
import { translations } from './translations';

export const generatePDFContent = (
  analysis: AnalysisData,
  stats: any,
  language: 'en' | 'hi'
): string => {
  const t = (key: keyof typeof translations.en) => translations[language][key as any];

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString(language === 'en' ? 'en-US' : 'hi-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const score = analysis.score;
  const percentage = (score.overallScore * 100).toFixed(1);

  let html = `
    <!DOCTYPE html>
    <html lang="${language}">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${t('reportTitle')} - NeuroWatch</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background-color: #ffffff;
          color: #333;
          line-height: 1.6;
        }
        .container {
          max-width: 900px;
          margin: 0 auto;
          padding: 40px 20px;
        }
        .header {
          text-align: center;
          margin-bottom: 40px;
          border-bottom: 3px solid #6366f1;
          padding-bottom: 20px;
        }
        .header h1 {
          color: #6366f1;
          font-size: 32px;
          margin-bottom: 10px;
        }
        .header p {
          color: #666;
          font-size: 14px;
        }
        .section {
          margin-bottom: 30px;
          page-break-inside: avoid;
        }
        .section h2 {
          color: #1a1a2e;
          font-size: 20px;
          margin-bottom: 15px;
          border-bottom: 2px solid #e0e0f0;
          padding-bottom: 10px;
        }
        .score-card {
          background-color: #f5f5f5;
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 15px;
          border-left: 5px solid #6366f1;
        }
        .score-circle {
          display: inline-block;
          width: 100px;
          height: 100px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6366f1, #ec4899);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 32px;
          font-weight: bold;
          margin-right: 20px;
          float: left;
        }
        .score-info {
          overflow: hidden;
        }
        .score-info p {
          margin-bottom: 8px;
          color: #555;
        }
        .score-label {
          font-weight: bold;
          color: #1a1a2e;
        }
        .grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
          margin-bottom: 15px;
        }
        .grid-item {
          background-color: #f9f9f9;
          padding: 15px;
          border-radius: 8px;
          border: 1px solid #e0e0e0;
        }
        .grid-item h3 {
          color: #6366f1;
          font-size: 14px;
          margin-bottom: 8px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .grid-item p {
          font-size: 24px;
          font-weight: bold;
          color: #1a1a2e;
        }
        .risk-level {
          padding: 15px;
          border-radius: 8px;
          text-align: center;
          color: white;
          font-weight: bold;
          font-size: 18px;
          margin: 15px 0;
        }
        .risk-green {
          background-color: #14b8a6;
        }
        .risk-yellow {
          background-color: #f59e0b;
        }
        .risk-red {
          background-color: #ef4444;
        }
        .emotion-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }
        .emotion-item {
          background-color: #f0f0f0;
          padding: 12px;
          border-radius: 6px;
          text-align: center;
        }
        .emotion-label {
          font-size: 12px;
          color: #666;
          text-transform: uppercase;
          margin-bottom: 5px;
        }
        .emotion-value {
          font-size: 24px;
          font-weight: bold;
          color: #1a1a2e;
        }
        .bar {
          width: 100%;
          height: 8px;
          background-color: #e0e0e0;
          border-radius: 4px;
          overflow: hidden;
          margin-top: 5px;
        }
        .bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #6366f1, #ec4899);
        }
        .disclaimer {
          background-color: #fff3cd;
          border: 1px solid #ffc107;
          color: #856404;
          padding: 15px;
          border-radius: 8px;
          font-size: 12px;
          margin-top: 30px;
        }
        .footer {
          text-align: center;
          margin-top: 40px;
          padding-top: 20px;
          border-top: 1px solid #e0e0e0;
          color: #999;
          font-size: 12px;
        }
        @media print {
          body {
            padding: 0;
          }
          .container {
            padding: 20px;
          }
          .section {
            page-break-inside: avoid;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>NeuroWatch</h1>
          <p>${t('reportTitle')}</p>
          <p>${formatDate(score.timestamp)}</p>
        </div>

        <div class="section">
          <h2>${t('resultsTitle')}</h2>
          <div class="score-card">
            <div class="score-circle">${percentage}</div>
            <div class="score-info">
              <p><span class="score-label">${t('riskLevel')}:</span> <span class="risk-level risk-${score.riskLevel}">${t(score.riskLevel)}</span></p>
              <p><span class="score-label">${language === 'en' ? 'Assessment Date:' : 'मूल्यांकन तारीख:'}</span> ${formatDate(score.timestamp)}</p>
            </div>
          </div>
        </div>

        <div class="section">
          <h2>${t('whatInfluenced')}</h2>
          <div class="grid">
            <div class="grid-item">
              <h3>${t('moodInfluence')}</h3>
              <p>${(score.influenceFactors.moodInfluence * 100).toFixed(0)}%</p>
              <div class="bar">
                <div class="bar-fill" style="width: ${score.influenceFactors.moodInfluence * 100}%"></div>
              </div>
            </div>
            <div class="grid-item">
              <h3>${t('sentimentInfluence')}</h3>
              <p>${(score.influenceFactors.sentimentInfluence * 100).toFixed(0)}%</p>
              <div class="bar">
                <div class="bar-fill" style="width: ${score.influenceFactors.sentimentInfluence * 100}%"></div>
              </div>
            </div>
            <div class="grid-item">
              <h3>${t('behaviorInfluence')}</h3>
              <p>${(score.influenceFactors.behaviorInfluence * 100).toFixed(0)}%</p>
              <div class="bar">
                <div class="bar-fill" style="width: ${score.influenceFactors.behaviorInfluence * 100}%"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="section">
          <h2>${t('emotionBreakdown')}</h2>
          <div class="emotion-grid">
            <div class="emotion-item">
              <div class="emotion-label">${t('stress')}</div>
              <div class="emotion-value">${score.emotionBreakdown.stress}%</div>
              <div class="bar" style="background-color: #fee2e2;">
                <div class="bar-fill" style="width: ${score.emotionBreakdown.stress}%; background-color: #ef4444;"></div>
              </div>
            </div>
            <div class="emotion-item">
              <div class="emotion-label">${t('sadness')}</div>
              <div class="emotion-value">${score.emotionBreakdown.sadness}%</div>
              <div class="bar" style="background-color: #f3e8ff;">
                <div class="bar-fill" style="width: ${score.emotionBreakdown.sadness}%; background-color: #8b5cf6;"></div>
              </div>
            </div>
            <div class="emotion-item">
              <div class="emotion-label">${t('fatigue')}</div>
              <div class="emotion-value">${score.emotionBreakdown.fatigue}%</div>
              <div class="bar" style="background-color: #fef3c7;">
                <div class="bar-fill" style="width: ${score.emotionBreakdown.fatigue}%; background-color: #f59e0b;"></div>
              </div>
            </div>
            <div class="emotion-item">
              <div class="emotion-label">${t('motivation')}</div>
              <div class="emotion-value">${score.emotionBreakdown.motivation}%</div>
              <div class="bar" style="background-color: #ccfbf1;">
                <div class="bar-fill" style="width: ${score.emotionBreakdown.motivation}%; background-color: #14b8a6;"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="section">
          <h2>${language === 'en' ? 'Detailed Scores' : 'विस्तृत स्कोर'}</h2>
          <div class="grid">
            <div class="grid-item">
              <h3>${t('step1')}</h3>
              <p>${(score.moodScore * 100).toFixed(0)}%</p>
            </div>
            <div class="grid-item">
              <h3>${t('step2')}</h3>
              <p>${(score.sentimentScore * 100).toFixed(0)}%</p>
            </div>
            <div class="grid-item">
              <h3>${t('step3')}</h3>
              <p>${(score.behaviorScore * 100).toFixed(0)}%</p>
            </div>
          </div>
        </div>

        ${stats ? `
        <div class="section">
          <h2>${language === 'en' ? 'Historical Stats' : 'ऐतिहासिक आंकड़े'}</h2>
          <div class="grid">
            <div class="grid-item">
              <h3>${t('average')}</h3>
              <p>${(stats.averageScore * 100).toFixed(0)}%</p>
            </div>
            <div class="grid-item">
              <h3>${t('peak')}</h3>
              <p>${(stats.peakScore * 100).toFixed(0)}%</p>
            </div>
            <div class="grid-item">
              <h3>${t('lowest')}</h3>
              <p>${(stats.lowestScore * 100).toFixed(0)}%</p>
            </div>
            <div class="grid-item">
              <h3>${t('analysisCount')}</h3>
              <p>${stats.totalCount}</p>
            </div>
          </div>
        </div>
        ` : ''}

        <div class="disclaimer">
          <strong>${language === 'en' ? 'Disclaimer:' : 'अस्वीकरण:'}</strong> ${t('disclaimer')}
        </div>

        <div class="footer">
          <p>NeuroWatch - ${language === 'en' ? 'Your Personal Mental Wellness Guardian' : 'आपका व्यक्तिगत मानसिक स्वास्थ्य अभिभावक'}</p>
          <p>${new Date().toLocaleDateString(language === 'en' ? 'en-US' : 'hi-IN')}</p>
        </div>
      </div>
    </body>
    </html>
  `;

  return html;
};

export const downloadPDF = (
  analysis: AnalysisData,
  stats: any,
  language: 'en' | 'hi'
) => {
  const html = generatePDFContent(analysis, stats, language);

  // Create a blob and download
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `neurowatch-report-${Date.now()}.html`);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // For true PDF, users can use browser's Print -> Save as PDF
};
