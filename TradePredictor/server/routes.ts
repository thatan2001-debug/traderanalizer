import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { analysisRequestSchema, type AnalysisResult } from "@shared/schema";
import { fetchMarketData } from "./lib/market-data";
import { calculateTechnicalIndicators } from "./lib/technical-indicators";
import { generateTradingSignal } from "./lib/openai";
import { randomUUID } from "crypto";

export async function registerRoutes(app: Express): Promise<Server> {
  // Analyze market endpoint
  app.post("/api/analyze", async (req, res) => {
    try {
      // Validate request
      const validatedData = analysisRequestSchema.parse(req.body);
      const { symbol, marketType } = validatedData;

      // Fetch market data
      const marketData = await fetchMarketData(symbol, marketType);

      // Calculate technical indicators
      const technicalIndicators = await calculateTechnicalIndicators(
        marketData.currentPrice,
        symbol
      );

      // Generate AI trading signal
      const tradingSignal = await generateTradingSignal({
        symbol,
        currentPrice: marketData.currentPrice,
        technicalIndicators,
        marketData: {
          change24h: marketData.change24h,
          changePercent24h: marketData.changePercent24h,
          high24h: marketData.high24h,
          low24h: marketData.low24h,
        },
      });

      // Construct analysis result
      const analysisResult: AnalysisResult = {
        symbol,
        marketData,
        technicalIndicators,
        tradingSignal,
        timestamp: new Date().toISOString(),
        analysisId: randomUUID(),
      };

      res.json(analysisResult);
    } catch (error) {
      console.error("Error analyzing market:", error);
      
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          error: "Invalid request data",
          details: error.errors,
        });
      }

      res.status(500).json({
        error: "Failed to analyze market",
        message: error instanceof Error ? error.message : "Unknown error",
      });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      openaiConfigured: !!process.env.OPENAI_API_KEY,
    });
  });

  const httpServer = createServer(app);

  return httpServer;
}
