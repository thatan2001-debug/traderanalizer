import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus, Target, ShieldAlert } from "lucide-react";
import type { TradingSignal } from "@shared/schema";

interface SignalCardProps {
  signal: TradingSignal;
  symbol: string;
}

export function SignalCard({ signal, symbol }: SignalCardProps) {
  // Add safety checks and defaults
  if (!signal) {
    return <Card className="p-8"><p>No signal data available</p></Card>;
  }

  const getSignalColor = () => {
    if (!signal || !signal.signal) return "bg-muted text-foreground";
    switch (signal.signal) {
      case "BUY":
        return "bg-trade-buy text-white";
      case "SELL":
        return "bg-trade-sell text-white";
      default:
        return "bg-trade-hold text-white";
    }
  };

  const getSignalIcon = () => {
    if (!signal || !signal.signal) return <Minus className="h-8 w-8" />;
    switch (signal.signal) {
      case "BUY":
        return <TrendingUp className="h-8 w-8" />;
      case "SELL":
        return <TrendingDown className="h-8 w-8" />;
      default:
        return <Minus className="h-8 w-8" />;
    }
  };

  return (
    <Card className="p-8" data-testid="card-trading-signal">
      <div className="space-y-8">
        {/* Signal Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <h2 className="text-3xl md:text-4xl font-bold">{symbol}</h2>
            {signal.timeframe && (
              <Badge variant="outline" className="text-base px-3 py-1">
                {signal.timeframe}
              </Badge>
            )}
          </div>

          {/* Main Signal */}
          <div className="flex flex-col items-center gap-4">
            <div
              className={`${getSignalColor()} rounded-md px-8 py-4 flex items-center gap-4`}
              data-testid={`badge-signal-${signal?.signal?.toLowerCase() || "hold"}`}
            >
              {getSignalIcon()}
              <span className="text-3xl md:text-4xl font-bold uppercase">
                {signal?.signal || "HOLD"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Confianza:</span>
              <Badge variant="secondary" className="text-base font-semibold">
                {signal?.confidence || 0}%
              </Badge>
            </div>
          </div>
        </div>

        {/* Price Levels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2 p-4 rounded-md bg-muted/50">
            <div className="text-sm text-muted-foreground font-medium">
              Precio Actual
            </div>
            <div className="text-2xl font-mono font-bold" data-testid="text-current-price">
              ${signal.currentPrice?.toFixed(2) || "0.00"}
            </div>
          </div>

          <div className="space-y-2 p-4 rounded-md bg-trade-profit/10 border border-trade-profit/20">
            <div className="flex items-center gap-2 text-sm font-medium text-trade-profit">
              <Target className="h-4 w-4" />
              Take Profit
            </div>
            <div className="text-2xl font-mono font-bold text-trade-profit" data-testid="text-take-profit">
              ${signal.takeProfit?.toFixed(2) || "0.00"}
            </div>
          </div>

          <div className="space-y-2 p-4 rounded-md bg-trade-loss/10 border border-trade-loss/20">
            <div className="flex items-center gap-2 text-sm font-medium text-trade-loss">
              <ShieldAlert className="h-4 w-4" />
              Stop Loss
            </div>
            <div className="text-2xl font-mono font-bold text-trade-loss" data-testid="text-stop-loss">
              ${signal.stopLoss?.toFixed(2) || "0.00"}
            </div>
          </div>
        </div>

        {/* Analysis Details */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Precio de Entrada</span>
            <span className="font-mono font-semibold">${signal.entryPrice?.toFixed(2) || "0.00"}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Riesgo/Recompensa</span>
            <Badge variant="outline" className="font-mono">
              1:{signal.riskRewardRatio?.toFixed(2) || "0.00"}
            </Badge>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Condición del Mercado</span>
            <Badge variant="secondary">{signal.marketCondition || "N/A"}</Badge>
          </div>
        </div>

        {/* AI Reasoning */}
        <div className="space-y-3 p-4 rounded-md bg-primary/5 border border-primary/10">
          <h3 className="font-semibold flex items-center gap-2">
            <span className="text-primary">🤖</span>
            Análisis de IA
          </h3>
          <p className="text-sm leading-relaxed" data-testid="text-reasoning">
            {signal.reasoning || "Análisis técnico basado en indicadores."}
          </p>
        </div>

        {/* Position Size Recommendation */}
        <div className="space-y-2 p-4 rounded-md bg-muted/30">
          <h4 className="text-sm font-medium text-muted-foreground">
            Recomendación de Tamaño de Posición
          </h4>
          <p className="text-sm">{signal.positionSizeRecommendation || "Consulta con tu asesor financiero."}</p>
        </div>
      </div>
    </Card>
  );
}
