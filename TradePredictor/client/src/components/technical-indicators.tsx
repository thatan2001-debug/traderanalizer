import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { TechnicalIndicators } from "@shared/schema";

interface TechnicalIndicatorsProps {
  indicators: TechnicalIndicators;
}

export function TechnicalIndicatorsCard({ indicators }: TechnicalIndicatorsProps) {
  // Add safety check
  if (!indicators) {
    return (
      <Card className="p-6">
        <p className="text-center text-muted-foreground">
          No hay indicadores técnicos disponibles
        </p>
      </Card>
    );
  }

  const getRSIColor = (rsi: number) => {
    if (rsi > 70) return "text-trade-loss";
    if (rsi < 30) return "text-trade-profit";
    return "text-muted-foreground";
  };

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Indicadores Técnicos</h3>
          <p className="text-sm text-muted-foreground">
            Análisis técnico detallado del activo
          </p>
        </div>

        {/* RSI */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">RSI (14)</span>
            <div className="flex items-center gap-2">
              <span className={`text-xl font-mono font-bold ${getRSIColor(indicators.rsi)}`}>
                {indicators.rsi.toFixed(2)}
              </span>
              <Badge variant="outline" className="text-xs">
                {indicators.rsiSignal}
              </Badge>
            </div>
          </div>
          <Progress value={indicators.rsi} className="h-2" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Sobreventa (&lt;30)</span>
            <span>Neutral</span>
            <span>Sobrecompra (&gt;70)</span>
          </div>
        </div>

        {/* MACD */}
        <div className="space-y-2 p-4 rounded-md bg-muted/50">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">MACD</span>
            <Badge variant="secondary">{indicators.macdSignal}</Badge>
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <div className="text-xs text-muted-foreground">MACD</div>
              <div className="font-mono font-semibold">
                {indicators.macd.value.toFixed(4)}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Signal</div>
              <div className="font-mono font-semibold">
                {indicators.macd.signal.toFixed(4)}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Histogram</div>
              <div className="font-mono font-semibold">
                {indicators.macd.histogram.toFixed(4)}
              </div>
            </div>
          </div>
        </div>

        {/* Moving Averages */}
        <div className="space-y-2">
          <span className="text-sm font-medium">Medias Móviles</span>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-md bg-muted/30">
              <div className="text-xs text-muted-foreground">SMA 20</div>
              <div className="font-mono font-semibold">
                ${indicators.movingAverages.sma20.toFixed(2)}
              </div>
            </div>
            <div className="p-3 rounded-md bg-muted/30">
              <div className="text-xs text-muted-foreground">SMA 50</div>
              <div className="font-mono font-semibold">
                ${indicators.movingAverages.sma50.toFixed(2)}
              </div>
            </div>
            <div className="p-3 rounded-md bg-muted/30">
              <div className="text-xs text-muted-foreground">EMA 12</div>
              <div className="font-mono font-semibold">
                ${indicators.movingAverages.ema12.toFixed(2)}
              </div>
            </div>
            <div className="p-3 rounded-md bg-muted/30">
              <div className="text-xs text-muted-foreground">EMA 26</div>
              <div className="font-mono font-semibold">
                ${indicators.movingAverages.ema26.toFixed(2)}
              </div>
            </div>
          </div>
        </div>

        {/* Market Condition */}
        <div className="flex items-center justify-between p-4 rounded-md bg-primary/5 border border-primary/10">
          <div className="space-y-1">
            <div className="text-sm font-medium">Tendencia</div>
            <div className="text-xs text-muted-foreground">
              Basado en análisis técnico
            </div>
          </div>
          <Badge variant="secondary" className="text-base">
            {indicators.trend}
          </Badge>
        </div>

        <div className="flex items-center justify-between p-4 rounded-md bg-muted/30">
          <div className="space-y-1">
            <div className="text-sm font-medium">Volatilidad</div>
            <div className="text-xs text-muted-foreground">
              Nivel de fluctuación del precio
            </div>
          </div>
          <Badge variant="outline">{indicators.volatility}</Badge>
        </div>
      </div>
    </Card>
  );
}
