import { z } from "zod";

// Market types supported
export const marketTypes = ["forex", "crypto", "stocks"] as const;
export type MarketType = typeof marketTypes[number];

// Trading signal types
export const signalTypes = ["BUY", "SELL", "HOLD"] as const;
export type SignalType = typeof signalTypes[number];

// Market data schema
export const marketDataSchema = z.object({
  symbol: z.string(),
  name: z.string(),
  type: z.enum(marketTypes),
  currentPrice: z.number(),
  change24h: z.number(),
  changePercent24h: z.number(),
  high24h: z.number().optional(),
  low24h: z.number().optional(),
  volume: z.number().optional(),
  timestamp: z.string(),
});

export type MarketData = z.infer<typeof marketDataSchema>;

// Technical indicators schema
export const technicalIndicatorsSchema = z.object({
  rsi: z.number(),
  rsiSignal: z.string(),
  macd: z.object({
    value: z.number(),
    signal: z.number(),
    histogram: z.number(),
  }),
  macdSignal: z.string(),
  movingAverages: z.object({
    sma20: z.number(),
    sma50: z.number(),
    ema12: z.number(),
    ema26: z.number(),
  }),
  trend: z.string(),
  volatility: z.string(),
});

export type TechnicalIndicators = z.infer<typeof technicalIndicatorsSchema>;

// Trading signal schema
export const tradingSignalSchema = z.object({
  signal: z.enum(signalTypes),
  confidence: z.number().min(0).max(100),
  currentPrice: z.number(),
  entryPrice: z.number(),
  takeProfit: z.number(),
  stopLoss: z.number(),
  reasoning: z.string(),
  riskRewardRatio: z.number(),
  positionSizeRecommendation: z.string(),
  timeframe: z.string(),
  marketCondition: z.string(),
});

export type TradingSignal = z.infer<typeof tradingSignalSchema>;

// Analysis result schema
export const analysisResultSchema = z.object({
  symbol: z.string(),
  marketData: marketDataSchema,
  technicalIndicators: technicalIndicatorsSchema,
  tradingSignal: tradingSignalSchema,
  timestamp: z.string(),
  analysisId: z.string(),
});

export type AnalysisResult = z.infer<typeof analysisResultSchema>;

// Analysis request schema
export const analysisRequestSchema = z.object({
  symbol: z.string().min(1, "El símbolo es requerido"),
  marketType: z.enum(marketTypes).optional(),
});

export type AnalysisRequest = z.infer<typeof analysisRequestSchema>;

// Chat message schema
export const chatMessageSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "assistant"]),
  content: z.string(),
  timestamp: z.string(),
  analysisResult: analysisResultSchema.optional(),
});

export type ChatMessage = z.infer<typeof chatMessageSchema>;

// Popular markets for quick access
export const popularMarkets = {
  forex: [
    { symbol: "EUR/USD", name: "Euro / US Dollar" },
    { symbol: "GBP/USD", name: "British Pound / US Dollar" },
    { symbol: "USD/JPY", name: "US Dollar / Japanese Yen" },
    { symbol: "USD/CHF", name: "US Dollar / Swiss Franc" },
    { symbol: "AUD/USD", name: "Australian Dollar / US Dollar" },
  ],
  crypto: [
    { symbol: "BTC/USD", name: "Bitcoin" },
    { symbol: "ETH/USD", name: "Ethereum" },
    { symbol: "BNB/USD", name: "Binance Coin" },
    { symbol: "XRP/USD", name: "Ripple" },
    { symbol: "SOL/USD", name: "Solana" },
  ],
  stocks: [
    { symbol: "AAPL", name: "Apple Inc." },
    { symbol: "MSFT", name: "Microsoft Corporation" },
    { symbol: "GOOGL", name: "Alphabet Inc." },
    { symbol: "AMZN", name: "Amazon.com Inc." },
    { symbol: "TSLA", name: "Tesla Inc." },
  ],
};
