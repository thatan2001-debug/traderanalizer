import type { MarketData, MarketType } from "@shared/schema";

// This uses simulated market data for the MVP
// In production, you would integrate with real APIs like Alpha Vantage, Yahoo Finance, or CoinGecko

export async function fetchMarketData(
  symbol: string,
  marketType?: MarketType
): Promise<MarketData> {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Generate realistic market data based on symbol
  const basePrice = getBasePrice(symbol);
  const randomVariation = (Math.random() - 0.5) * 0.1; // ±10% variation
  const currentPrice = basePrice * (1 + randomVariation);
  
  const change24h = (Math.random() - 0.5) * (basePrice * 0.05); // ±5% daily change
  const changePercent24h = (change24h / currentPrice) * 100;
  
  const high24h = currentPrice + Math.abs(change24h) * Math.random();
  const low24h = currentPrice - Math.abs(change24h) * Math.random();
  
  const volume = Math.random() * 1000000000; // Random volume

  const data: MarketData = {
    symbol,
    name: getMarketName(symbol),
    type: marketType || detectMarketType(symbol),
    currentPrice: parseFloat(currentPrice.toFixed(2)),
    change24h: parseFloat(change24h.toFixed(2)),
    changePercent24h: parseFloat(changePercent24h.toFixed(2)),
    high24h: parseFloat(high24h.toFixed(2)),
    low24h: parseFloat(low24h.toFixed(2)),
    volume,
    timestamp: new Date().toISOString(),
  };

  return data;
}

function getBasePrice(symbol: string): number {
  const prices: Record<string, number> = {
    // Forex
    "EUR/USD": 1.08,
    "GBP/USD": 1.26,
    "USD/JPY": 148.5,
    "USD/CHF": 0.89,
    "AUD/USD": 0.65,
    // Crypto
    "BTC/USD": 45000,
    "ETH/USD": 2400,
    "BNB/USD": 310,
    "XRP/USD": 0.52,
    "SOL/USD": 105,
    // Stocks
    AAPL: 185,
    MSFT: 380,
    GOOGL: 140,
    AMZN: 155,
    TSLA: 245,
  };

  return prices[symbol] || 100;
}

function getMarketName(symbol: string): string {
  const names: Record<string, string> = {
    "EUR/USD": "Euro / US Dollar",
    "GBP/USD": "British Pound / US Dollar",
    "USD/JPY": "US Dollar / Japanese Yen",
    "USD/CHF": "US Dollar / Swiss Franc",
    "AUD/USD": "Australian Dollar / US Dollar",
    "BTC/USD": "Bitcoin",
    "ETH/USD": "Ethereum",
    "BNB/USD": "Binance Coin",
    "XRP/USD": "Ripple",
    "SOL/USD": "Solana",
    AAPL: "Apple Inc.",
    MSFT: "Microsoft Corporation",
    GOOGL: "Alphabet Inc.",
    AMZN: "Amazon.com Inc.",
    TSLA: "Tesla Inc.",
  };

  return names[symbol] || symbol;
}

function detectMarketType(symbol: string): MarketType {
  if (symbol.includes("/")) {
    if (symbol.includes("BTC") || symbol.includes("ETH") || symbol.includes("BNB") || 
        symbol.includes("XRP") || symbol.includes("SOL")) {
      return "crypto";
    }
    return "forex";
  }
  return "stocks";
}
