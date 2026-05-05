import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { ChatInterface } from "@/components/chat-interface";
import { SignalCard } from "@/components/signal-card";
import { MarketSelector } from "@/components/market-selector";
import { TechnicalIndicatorsCard } from "@/components/technical-indicators";
import { PriceChart } from "@/components/price-chart";
import { ThemeToggle } from "@/components/theme-toggle";
import { Card } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, TrendingUp, AlertTriangle } from "lucide-react";
import type { ChatMessage, AnalysisResult, MarketType } from "@shared/schema";

export default function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentAnalysis, setCurrentAnalysis] = useState<AnalysisResult | null>(null);

  const analysisMutation = useMutation({
    mutationFn: async (params: { symbol: string; marketType?: MarketType }) => {
      const response = await apiRequest<AnalysisResult>("POST", "/api/analyze", params);
      return response;
    },
    onSuccess: (data) => {
      setCurrentAnalysis(data);
      
      const assistantMessage: ChatMessage = {
        id: `msg-${Date.now()}-assistant`,
        role: "assistant",
        content: `He analizado ${data.symbol}. La señal actual es ${data.tradingSignal.signal} con ${data.tradingSignal.confidence}% de confianza. Revisa los detalles abajo.`,
        timestamp: new Date().toISOString(),
        analysisResult: data,
      };
      
      setMessages((prev) => [...prev, assistantMessage]);
      queryClient.invalidateQueries({ queryKey: ["/api/market-data"] });
    },
    onError: (error: Error) => {
      const errorMessage: ChatMessage = {
        id: `msg-${Date.now()}-error`,
        role: "assistant",
        content: `Lo siento, hubo un error al analizar el mercado: ${error.message}. Por favor intenta de nuevo.`,
        timestamp: new Date().toISOString(),
      };
      
      setMessages((prev) => [...prev, errorMessage]);
    },
  });

  const handleSendMessage = (message: string) => {
    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}-user`,
      role: "user",
      content: message,
      timestamp: new Date().toISOString(),
    };
    
    setMessages((prev) => [...prev, userMessage]);

    // Extract symbol from message
    const symbolMatch = message.match(/([A-Z]{3,}\/[A-Z]{3,}|[A-Z]{2,6})/i);
    if (symbolMatch) {
      const symbol = symbolMatch[0].toUpperCase();
      analysisMutation.mutate({ symbol });
    } else {
      const errorMessage: ChatMessage = {
        id: `msg-${Date.now()}-error`,
        role: "assistant",
        content: "No pude identificar un símbolo válido. Por favor intenta con formato como: EUR/USD, BTC/USD, o AAPL",
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    }
  };

  const handleSelectMarket = (symbol: string, type: MarketType) => {
    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}-user`,
      role: "user",
      content: `Analizar ${symbol}`,
      timestamp: new Date().toISOString(),
    };
    
    setMessages((prev) => [...prev, userMessage]);
    analysisMutation.mutate({ symbol, marketType: type });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-md bg-primary flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Trading Bot AI</h1>
              <p className="text-xs text-muted-foreground">
                Análisis Inteligente de Mercados
              </p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Chat & Market Selector */}
          <div className="space-y-8">
            <ChatInterface
              messages={messages}
              onSendMessage={handleSendMessage}
              isLoading={analysisMutation.isPending}
            />
            <MarketSelector onSelectMarket={handleSelectMarket} />
          </div>

          {/* Middle & Right Columns - Analysis Results */}
          <div className="lg:col-span-2 space-y-8">
            {analysisMutation.isPending && (
              <Card className="p-12 flex flex-col items-center justify-center gap-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-lg font-medium">Analizando mercado...</p>
                <p className="text-sm text-muted-foreground text-center max-w-md">
                  Estoy recopilando datos, calculando indicadores técnicos y generando tu señal de trading con IA
                </p>
              </Card>
            )}

            {analysisMutation.isError && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  Error al analizar el mercado. Por favor intenta de nuevo.
                </AlertDescription>
              </Alert>
            )}

            {currentAnalysis && !analysisMutation.isPending && (
              <>
                <SignalCard
                  signal={currentAnalysis.tradingSignal}
                  symbol={currentAnalysis.symbol}
                />

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                  <PriceChart
                    marketData={currentAnalysis.marketData}
                    symbol={currentAnalysis.symbol}
                  />
                  <TechnicalIndicatorsCard
                    indicators={currentAnalysis.technicalIndicators}
                  />
                </div>

                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Advertencia:</strong> Este sistema es una herramienta educativa. Las predicciones financieras siempre conllevan riesgo. No inviertas capital que no puedas permitirte perder sin aprendizaje y supervisión adecuados.
                  </AlertDescription>
                </Alert>
              </>
            )}

            {!currentAnalysis && !analysisMutation.isPending && (
              <Card className="p-12 flex flex-col items-center justify-center gap-4 text-center">
                <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="h-10 w-10 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">
                    Selecciona un activo para comenzar
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-md">
                    Usa el chat o selecciona un mercado de la lista para recibir un análisis detallado con señales de trading generadas por IA
                  </p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t mt-16">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>
            Trading Bot AI - Herramienta educativa de análisis de mercados financieros
          </p>
        </div>
      </footer>
    </div>
  );
}
