import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, TrendingUp, TrendingDown } from "lucide-react";
import { popularMarkets, type MarketType } from "@shared/schema";

interface MarketSelectorProps {
  onSelectMarket: (symbol: string, type: MarketType) => void;
}

export function MarketSelector({ onSelectMarket }: MarketSelectorProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMarkets = (type: MarketType) => {
    return popularMarkets[type].filter(
      (market) =>
        market.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
        market.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Mercados Disponibles</h3>
          <p className="text-sm text-muted-foreground">
            Selecciona un activo para analizar
          </p>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar mercado..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
            data-testid="input-market-search"
          />
        </div>

        <Tabs defaultValue="forex" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="forex" data-testid="tab-forex">
              Forex
            </TabsTrigger>
            <TabsTrigger value="crypto" data-testid="tab-crypto">
              Cripto
            </TabsTrigger>
            <TabsTrigger value="stocks" data-testid="tab-stocks">
              Acciones
            </TabsTrigger>
          </TabsList>

          <TabsContent value="forex" className="space-y-2 mt-4">
            {filteredMarkets("forex").map((market) => (
              <MarketItem
                key={market.symbol}
                symbol={market.symbol}
                name={market.name}
                type="forex"
                onSelect={onSelectMarket}
              />
            ))}
          </TabsContent>

          <TabsContent value="crypto" className="space-y-2 mt-4">
            {filteredMarkets("crypto").map((market) => (
              <MarketItem
                key={market.symbol}
                symbol={market.symbol}
                name={market.name}
                type="crypto"
                onSelect={onSelectMarket}
              />
            ))}
          </TabsContent>

          <TabsContent value="stocks" className="space-y-2 mt-4">
            {filteredMarkets("stocks").map((market) => (
              <MarketItem
                key={market.symbol}
                symbol={market.symbol}
                name={market.name}
                type="stocks"
                onSelect={onSelectMarket}
              />
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </Card>
  );
}

interface MarketItemProps {
  symbol: string;
  name: string;
  type: MarketType;
  onSelect: (symbol: string, type: MarketType) => void;
}

function MarketItem({ symbol, name, type, onSelect }: MarketItemProps) {
  const randomChange = (Math.random() * 4 - 2).toFixed(2);
  const isPositive = parseFloat(randomChange) >= 0;

  return (
    <Button
      variant="ghost"
      className="w-full justify-between h-auto p-4 hover-elevate"
      onClick={() => onSelect(symbol, type)}
      data-testid={`button-market-${symbol.replace("/", "-")}`}
    >
      <div className="flex flex-col items-start gap-1">
        <span className="font-semibold">{symbol}</span>
        <span className="text-xs text-muted-foreground">{name}</span>
      </div>
      <Badge
        variant="outline"
        className={`${
          isPositive ? "text-trade-profit" : "text-trade-loss"
        } flex items-center gap-1`}
      >
        {isPositive ? (
          <TrendingUp className="h-3 w-3" />
        ) : (
          <TrendingDown className="h-3 w-3" />
        )}
        {randomChange}%
      </Badge>
    </Button>
  );
}
