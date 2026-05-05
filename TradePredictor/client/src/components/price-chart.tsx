import { Card } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import type { MarketData } from "@shared/schema";

interface PriceChartProps {
  marketData: MarketData;
  symbol: string;
}

export function PriceChart({ marketData, symbol }: PriceChartProps) {
  // Add safety check
  if (!marketData || !marketData.currentPrice) {
    return (
      <Card className="p-6">
        <p className="text-center text-muted-foreground">
          No hay datos de mercado disponibles
        </p>
      </Card>
    );
  }

  // Generate sample historical data for visualization
  const generateHistoricalData = () => {
    const data = [];
    const currentPrice = marketData.currentPrice;
    const points = 30;
    
    for (let i = points; i >= 0; i--) {
      const randomVariation = (Math.random() - 0.5) * (currentPrice * 0.02);
      const price = i === 0 ? currentPrice : currentPrice + randomVariation;
      const date = new Date();
      date.setHours(date.getHours() - i);
      
      data.push({
        time: date.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
        price: parseFloat(price.toFixed(2)),
      });
    }
    
    return data;
  };

  const historicalData = generateHistoricalData();
  const isPositive = marketData.changePercent24h >= 0;

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <h3 className="text-lg font-semibold">{symbol}</h3>
            <p className="text-sm text-muted-foreground">{marketData.name}</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-mono font-bold" data-testid="text-chart-price">
              ${marketData.currentPrice?.toFixed(2) || "0.00"}
            </div>
            <div
              className={`text-sm font-medium ${
                isPositive ? "text-trade-profit" : "text-trade-loss"
              }`}
            >
              {isPositive ? "+" : ""}
              {marketData.changePercent24h?.toFixed(2) || "0.00"}%
            </div>
          </div>
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={historicalData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 12 }}
                className="text-muted-foreground"
              />
              <YAxis
                tick={{ fontSize: 12 }}
                className="text-muted-foreground"
                domain={["auto", "auto"]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                }}
                labelStyle={{ color: "hsl(var(--foreground))" }}
              />
              <Line
                type="monotone"
                dataKey="price"
                stroke={isPositive ? "rgb(34 197 94)" : "rgb(239 68 68)"}
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Market Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
          <div className="space-y-1">
            <div className="text-xs text-muted-foreground">Máximo 24h</div>
            <div className="font-mono font-semibold">
              ${marketData.high24h?.toFixed(2) || "N/A"}
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-xs text-muted-foreground">Mínimo 24h</div>
            <div className="font-mono font-semibold">
              ${marketData.low24h?.toFixed(2) || "N/A"}
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-xs text-muted-foreground">Cambio 24h</div>
            <div className={`font-mono font-semibold ${isPositive ? "text-trade-profit" : "text-trade-loss"}`}>
              ${marketData.change24h.toFixed(2)}
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-xs text-muted-foreground">Volumen</div>
            <div className="font-mono font-semibold">
              {marketData.volume ? `$${(marketData.volume / 1000000).toFixed(2)}M` : "N/A"}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
