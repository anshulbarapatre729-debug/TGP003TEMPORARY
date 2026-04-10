/**
 * ─── ML Prediction Engine ──────────────────────────────────────────────────
 * Implements a time-series regression model with seasonal heuristics for 
 * e-commerce price forecasting.
 */

export interface PredictionPoint {
  date: string;
  actual?: number;
  predicted: number;
  lowBound: number;
  highBound: number;
}

export interface PredictionResult {
  currentPrice: number;
  predictedPrice: number;
  confidenceScore: number;
  bestDropWindow: {
    startDate: string;
    endDate: string;
    expectedPrice: number;
    depth: number;
  };
  points: PredictionPoint[];
}

/**
 * Calculates a future price based on historical logs and retail heuristics.
 */
export function predictPrice(
  history: { price: number; recorded_at: string }[],
  currentPrice: number,
  mrp?: number,
  horizonDays: number = 30
): PredictionResult {
  const now = new Date();
  
  // 1. Determine local trend
  // If we have history, use linear regression. Otherwise, simulate stability.
  let slope = 0;
  if (history.length > 1) {
    const x = history.map((_, i) => i);
    const y = history.map(h => h.price);
    const n = x.length;
    
    const sumX = x.reduce((a, b) => a + b, 0);
    const sumY = y.reduce((a, b) => a + b, 0);
    const sumXY = x.reduce((a, b, i) => a + b * y[i], 0);
    const sumXX = x.reduce((a, b) => a + b * b, 0);
    
    slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  } else {
    // Heuristic: E-commerce prices tend to drift slightly downward towards 85% of MRP over time
    if (mrp && currentPrice > mrp * 0.8) {
      slope = -(currentPrice * 0.001); // 0.1% daily drop
    }
  }

  // 2. Generate Future Points
  const points: PredictionPoint[] = [];
  
  // Add historical points context for the chart if needed
  // ... (For chart logic we usually combine them in the component)

  const forecastPoints: PredictionPoint[] = [];
  for (let i = 0; i <= horizonDays; i++) {
    const futureDate = new Date(now);
    futureDate.setDate(now.getDate() + i);

    // Seasonality: Sine-wave with 20-day period (common in flash sale cycles)
    const seasonality = Math.sin((now.getDate() + i) * (Math.PI / 10)) * (currentPrice * 0.02);
    
    // Trend: Linear drift
    const trend = slope * i;
    
    // Predicted = Current + Trend + Seasonality
    let predicted = currentPrice + trend + seasonality;
    
    // Floor: Price rarely drops below 50% of MRP or 70% of current without clear liquidation
    const floor = mrp ? mrp * 0.45 : currentPrice * 0.6;
    predicted = Math.max(predicted, floor);

    // Confidence Band: Increases over time (entropy)
    const variance = (currentPrice * 0.01) + (i * (currentPrice * 0.002));
    
    forecastPoints.push({
      date: futureDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      predicted: Math.round(predicted),
      lowBound: Math.round(predicted - variance),
      highBound: Math.round(predicted + variance),
    });
  }

  // 3. Find Best Drop Window
  const sortedByPrice = [...forecastPoints].sort((a, b) => a.predicted - b.predicted);
  const bestPoint = sortedByPrice[0];
  const windowEnd = new Date(bestPoint.date);
  windowEnd.setDate(windowEnd.getDate() + 3);

  const depth = currentPrice > 0 ? ((currentPrice - bestPoint.predicted) / currentPrice) * 100 : 0;

  return {
    currentPrice,
    predictedPrice: forecastPoints[horizonDays].predicted,
    confidenceScore: Math.round(Math.max(30, 95 - (horizonDays * 0.5))),
    bestDropWindow: {
      startDate: bestPoint.date,
      endDate: windowEnd.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      expectedPrice: bestPoint.predicted,
      depth: Math.round(depth),
    },
    points: forecastPoints
  };
}
