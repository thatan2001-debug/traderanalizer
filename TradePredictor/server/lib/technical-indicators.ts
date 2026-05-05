import type { TechnicalIndicators } from "@shared/schema";

export async function calculateTechnicalIndicators(
  currentPrice: number,
  symbol: string
): Promise<TechnicalIndicators> {
  // Generate historical prices for calculations
  const historicalPrices = generateHistoricalPrices(currentPrice, 50);
  
  // Calculate RSI
  const rsi = calculateRSI(historicalPrices, 14);
  const rsiSignal = getRSISignal(rsi);
  
  // Calculate MACD
  const macd = calculateMACD(historicalPrices);
  const macdSignal = getMACDSignal(macd);
  
  // Calculate Moving Averages
  const sma20 = calculateSMA(historicalPrices, 20);
  const sma50 = calculateSMA(historicalPrices, 50);
  const ema12 = calculateEMA(historicalPrices, 12);
  const ema26 = calculateEMA(historicalPrices, 26);
  
  // Determine trend
  const trend = determineTrend(currentPrice, sma20, sma50);
  
  // Calculate volatility
  const volatility = calculateVolatility(historicalPrices);

  return {
    rsi,
    rsiSignal,
    macd,
    macdSignal,
    movingAverages: {
      sma20,
      sma50,
      ema12,
      ema26,
    },
    trend,
    volatility,
  };
}

function generateHistoricalPrices(currentPrice: number, periods: number): number[] {
  const prices: number[] = [];
  let price = currentPrice;
  
  for (let i = periods; i >= 0; i--) {
    const randomChange = (Math.random() - 0.5) * (currentPrice * 0.02);
    price = i === 0 ? currentPrice : price + randomChange;
    prices.unshift(price);
  }
  
  return prices;
}

function calculateRSI(prices: number[], period: number): number {
  if (prices.length < period + 1) {
    return 50; // Neutral RSI if not enough data
  }
  
  let gains = 0;
  let losses = 0;
  
  for (let i = prices.length - period; i < prices.length; i++) {
    const change = prices[i] - prices[i - 1];
    if (change > 0) {
      gains += change;
    } else {
      losses += Math.abs(change);
    }
  }
  
  const avgGain = gains / period;
  const avgLoss = losses / period;
  
  if (avgLoss === 0) return 100;
  
  const rs = avgGain / avgLoss;
  const rsi = 100 - (100 / (1 + rs));
  
  return parseFloat(rsi.toFixed(2));
}

function getRSISignal(rsi: number): string {
  if (rsi > 70) return "Sobrecompra";
  if (rsi < 30) return "Sobreventa";
  return "Neutral";
}

function calculateMACD(prices: number[]): {
  value: number;
  signal: number;
  histogram: number;
} {
  const ema12 = calculateEMA(prices, 12);
  const ema26 = calculateEMA(prices, 26);
  const macdLine = ema12 - ema26;
  
  // For simplicity, signal line is approximated
  const signalLine = macdLine * 0.9;
  const histogram = macdLine - signalLine;
  
  return {
    value: parseFloat(macdLine.toFixed(4)),
    signal: parseFloat(signalLine.toFixed(4)),
    histogram: parseFloat(histogram.toFixed(4)),
  };
}

function getMACDSignal(macd: { value: number; signal: number; histogram: number }): string {
  if (macd.histogram > 0 && Math.abs(macd.histogram) > 0.001) {
    return "Alcista";
  } else if (macd.histogram < 0 && Math.abs(macd.histogram) > 0.001) {
    return "Bajista";
  }
  return "Neutral";
}

function calculateSMA(prices: number[], period: number): number {
  if (prices.length < period) {
    return prices[prices.length - 1];
  }
  
  const relevantPrices = prices.slice(-period);
  const sum = relevantPrices.reduce((acc, price) => acc + price, 0);
  
  return parseFloat((sum / period).toFixed(2));
}

function calculateEMA(prices: number[], period: number): number {
  if (prices.length < period) {
    return prices[prices.length - 1];
  }
  
  const multiplier = 2 / (period + 1);
  let ema = calculateSMA(prices.slice(0, period), period);
  
  for (let i = period; i < prices.length; i++) {
    ema = (prices[i] - ema) * multiplier + ema;
  }
  
  return parseFloat(ema.toFixed(2));
}

function determineTrend(currentPrice: number, sma20: number, sma50: number): string {
  if (currentPrice > sma20 && sma20 > sma50) {
    return "Alcista Fuerte";
  } else if (currentPrice > sma20) {
    return "Alcista";
  } else if (currentPrice < sma20 && sma20 < sma50) {
    return "Bajista Fuerte";
  } else if (currentPrice < sma20) {
    return "Bajista";
  }
  return "Lateral";
}

function calculateVolatility(prices: number[]): string {
  if (prices.length < 2) {
    return "Baja";
  }
  
  const returns = [];
  for (let i = 1; i < prices.length; i++) {
    returns.push((prices[i] - prices[i - 1]) / prices[i - 1]);
  }
  
  const mean = returns.reduce((sum, r) => sum + r, 0) / returns.length;
  const variance = returns.reduce((sum, r) => sum + Math.pow(r - mean, 2), 0) / returns.length;
  const stdDev = Math.sqrt(variance);
  
  if (stdDev > 0.03) return "Alta";
  if (stdDev > 0.015) return "Media";
  return "Baja";
}
