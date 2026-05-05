import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function generateTradingSignal(params: {
  symbol: string;
  currentPrice: number;
  technicalIndicators: {
    rsi: number;
    rsiSignal: string;
    macd: { value: number; signal: number; histogram: number };
    macdSignal: string;
    trend: string;
    volatility: string;
  };
  marketData: {
    change24h: number;
    changePercent24h: number;
    high24h?: number;
    low24h?: number;
  };
}): Promise<{
  signal: "BUY" | "SELL" | "HOLD";
  confidence: number;
  entryPrice: number;
  takeProfit: number;
  stopLoss: number;
  reasoning: string;
  riskRewardRatio: number;
  positionSizeRecommendation: string;
  timeframe: string;
  marketCondition: string;
}> {
  const prompt = `Eres un experto analista de trading con 20 años de experiencia. Analiza los siguientes datos de mercado y genera una señal de trading precisa.

Activo: ${params.symbol}
Precio Actual: $${params.currentPrice}

Indicadores Técnicos:
- RSI: ${params.technicalIndicators.rsi} (${params.technicalIndicators.rsiSignal})
- MACD: ${params.technicalIndicators.macd.value.toFixed(4)} (Signal: ${params.technicalIndicators.macd.signal.toFixed(4)}, Histogram: ${params.technicalIndicators.macd.histogram.toFixed(4)})
- Señal MACD: ${params.technicalIndicators.macdSignal}
- Tendencia: ${params.technicalIndicators.trend}
- Volatilidad: ${params.technicalIndicators.volatility}

Datos de Mercado:
- Cambio 24h: ${params.marketData.change24h > 0 ? '+' : ''}${params.marketData.change24h.toFixed(2)} (${params.marketData.changePercent24h.toFixed(2)}%)
${params.marketData.high24h ? `- Máximo 24h: $${params.marketData.high24h.toFixed(2)}` : ''}
${params.marketData.low24h ? `- Mínimo 24h: $${params.marketData.low24h.toFixed(2)}` : ''}

Genera una señal de trading basada en este análisis. Responde en JSON con este formato exacto:
{
  "signal": "BUY" | "SELL" | "HOLD",
  "confidence": number (0-100, tu nivel de confianza en esta señal),
  "entryPrice": number (precio sugerido de entrada),
  "takeProfit": number (precio objetivo para tomar ganancias),
  "stopLoss": number (precio de stop loss para limitar pérdidas),
  "reasoning": "string (explicación clara de 2-3 frases del porqué de esta señal, basado en los indicadores)",
  "riskRewardRatio": number (ratio riesgo/recompensa, ej: 2.5 significa 1:2.5),
  "positionSizeRecommendation": "string (recomendación de tamaño de posición, ej: 'No más del 2% del capital')",
  "timeframe": "string (plazo recomendado, ej: '4H', '1D', '1W')",
  "marketCondition": "string (descripción breve de la condición del mercado, ej: 'Tendencia alcista fuerte', 'Consolidación lateral')"
}

Consideraciones importantes:
- Si RSI > 70, el activo puede estar sobrecomprado (considerar SELL)
- Si RSI < 30, el activo puede estar sobrevendido (considerar BUY)
- Si MACD cruza por encima de su señal, es alcista (considerar BUY)
- Si MACD cruza por debajo de su señal, es bajista (considerar SELL)
- El Take Profit debe estar a una distancia mayor que el Stop Loss para tener ratio favorable
- Sé conservador con el Stop Loss para proteger el capital`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "Eres un experto analista de trading cuantitativo. Siempre generas señales de trading basadas en análisis técnico riguroso y gestión de riesgo profesional.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 1024,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");

    return {
      signal: result.signal || "HOLD",
      confidence: Math.min(100, Math.max(0, result.confidence || 50)),
      entryPrice: result.entryPrice || params.currentPrice,
      takeProfit: result.takeProfit || params.currentPrice * 1.05,
      stopLoss: result.stopLoss || params.currentPrice * 0.97,
      reasoning: result.reasoning || "Análisis basado en indicadores técnicos.",
      riskRewardRatio: result.riskRewardRatio || 2.0,
      positionSizeRecommendation: result.positionSizeRecommendation || "No más del 2% del capital total",
      timeframe: result.timeframe || "4H",
      marketCondition: result.marketCondition || "Mercado en evaluación",
    };
  } catch (error) {
    console.error("Error generating trading signal with OpenAI:", error);
    
    // Fallback to rule-based signal generation when OpenAI is unavailable
    console.log("Using fallback rule-based signal generation");
    return generateFallbackSignal(params);
  }
}

// Fallback rule-based signal generation when OpenAI is unavailable
function generateFallbackSignal(params: {
  symbol: string;
  currentPrice: number;
  technicalIndicators: {
    rsi: number;
    rsiSignal: string;
    macd: { value: number; signal: number; histogram: number };
    macdSignal: string;
    trend: string;
    volatility: string;
  };
  marketData: {
    change24h: number;
    changePercent24h: number;
    high24h?: number;
    low24h?: number;
  };
}): {
  signal: "BUY" | "SELL" | "HOLD";
  confidence: number;
  entryPrice: number;
  takeProfit: number;
  stopLoss: number;
  reasoning: string;
  riskRewardRatio: number;
  positionSizeRecommendation: string;
  timeframe: string;
  marketCondition: string;
} {
  const { currentPrice, technicalIndicators, marketData } = params;
  
  let signal: "BUY" | "SELL" | "HOLD" = "HOLD";
  let confidence = 50;
  let reasoning = "";
  
  // Determine signal based on technical indicators
  const bullishSignals = [];
  const bearishSignals = [];
  
  // RSI Analysis
  if (technicalIndicators.rsi < 30) {
    bullishSignals.push("RSI en sobreventa");
    confidence += 10;
  } else if (technicalIndicators.rsi > 70) {
    bearishSignals.push("RSI en sobrecompra");
    confidence += 10;
  }
  
  // MACD Analysis
  if (technicalIndicators.macd.histogram > 0) {
    bullishSignals.push("MACD alcista");
    confidence += 10;
  } else if (technicalIndicators.macd.histogram < 0) {
    bearishSignals.push("MACD bajista");
    confidence += 10;
  }
  
  // Trend Analysis
  if (technicalIndicators.trend.includes("Alcista")) {
    bullishSignals.push(`tendencia ${technicalIndicators.trend.toLowerCase()}`);
    confidence += 15;
  } else if (technicalIndicators.trend.includes("Bajista")) {
    bearishSignals.push(`tendencia ${technicalIndicators.trend.toLowerCase()}`);
    confidence += 15;
  }
  
  // Price momentum
  if (marketData.changePercent24h > 2) {
    bullishSignals.push("momentum positivo");
    confidence += 5;
  } else if (marketData.changePercent24h < -2) {
    bearishSignals.push("momentum negativo");
    confidence += 5;
  }
  
  // Determine final signal
  if (bullishSignals.length > bearishSignals.length) {
    signal = "BUY";
    reasoning = `Señal de COMPRA basada en: ${bullishSignals.join(", ")}. El análisis técnico sugiere una oportunidad alcista con ${bullishSignals.length} indicadores positivos.`;
  } else if (bearishSignals.length > bullishSignals.length) {
    signal = "SELL";
    reasoning = `Señal de VENTA basada en: ${bearishSignals.join(", ")}. El análisis técnico indica presión bajista con ${bearishSignals.length} indicadores negativos.`;
  } else {
    signal = "HOLD";
    reasoning = "Señales mixtas del mercado. Los indicadores técnicos no muestran una dirección clara. Se recomienda esperar confirmación antes de entrar.";
    confidence = 40;
  }
  
  // Calculate price levels based on signal
  let entryPrice = currentPrice;
  let takeProfit = currentPrice;
  let stopLoss = currentPrice;
  let riskRewardRatio = 2.0;
  
  if (signal === "BUY") {
    entryPrice = currentPrice * 0.998; // Slight discount entry
    takeProfit = currentPrice * 1.05; // 5% profit target
    stopLoss = currentPrice * 0.98; // 2% stop loss
    riskRewardRatio = ((takeProfit - entryPrice) / (entryPrice - stopLoss));
  } else if (signal === "SELL") {
    entryPrice = currentPrice * 1.002; // Slight premium entry
    takeProfit = currentPrice * 0.95; // 5% profit target (short)
    stopLoss = currentPrice * 1.02; // 2% stop loss
    riskRewardRatio = ((entryPrice - takeProfit) / (stopLoss - entryPrice));
  } else {
    // HOLD - defensive levels
    takeProfit = currentPrice * 1.03;
    stopLoss = currentPrice * 0.97;
  }
  
  return {
    signal,
    confidence: Math.min(85, Math.max(30, confidence)), // Cap confidence for fallback
    entryPrice: parseFloat(entryPrice.toFixed(2)),
    takeProfit: parseFloat(takeProfit.toFixed(2)),
    stopLoss: parseFloat(stopLoss.toFixed(2)),
    reasoning,
    riskRewardRatio: parseFloat(riskRewardRatio.toFixed(2)),
    positionSizeRecommendation: "No más del 2% del capital total debido a la volatilidad del mercado",
    timeframe: technicalIndicators.volatility === "Alta" ? "1H-4H" : "4H-1D",
    marketCondition: `${technicalIndicators.trend} - Volatilidad ${technicalIndicators.volatility}`,
  };
}
