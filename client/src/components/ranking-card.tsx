import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, TrendingUp, TrendingDown, Minus, ExternalLink } from "lucide-react";
import type { RadarEntry } from "@shared/schema";

interface RankingCardProps {
  entry: RadarEntry;
  displayRank: number;
}

export function RankingCard({ entry, displayRank }: RankingCardProps) {
  const isTopThree = displayRank <= 3;
  const isNewEntry = entry.prevSales === 0;

  const formatNumber = (num: number) => num.toLocaleString("ko-KR");
  const formatPercent = (num: number) => {
    if (num >= 500) return "+500%↑";
    return `${num >= 0 ? "+" : ""}${num.toFixed(1)}%`;
  };

  const getRankChangeDisplay = () => {
    if (entry.rankChange === 0) return { icon: Minus, text: "→", color: "text-muted-foreground" };
    if (entry.rankChange > 0) return { icon: TrendingUp, text: `↑${entry.rankChange}`, color: "text-emerald-600 dark:text-emerald-400" };
    return { icon: TrendingDown, text: `↓${Math.abs(entry.rankChange)}`, color: "text-red-500" };
  };

  const rankChange = getRankChangeDisplay();

  return (
    <Card
      className={`relative overflow-visible hover-elevate transition-all ${
        isTopThree ? "ring-2 ring-primary ring-inset" : ""
      }`}
      data-testid={`card-ranking-${entry.id}`}
      role="article"
      aria-label={`${displayRank}위: ${entry.brand} ${entry.modelName}, 판매량 ${entry.sales.toLocaleString()}대`}
    >
      <div
        className={`absolute -top-3 -left-3 flex items-center justify-center font-bold text-lg z-10 rounded-full ${
          isTopThree
            ? "w-11 h-11 bg-primary text-primary-foreground"
            : "w-10 h-10 bg-secondary text-secondary-foreground"
        }`}
        aria-hidden="true"
      >
        {displayRank}
      </div>

      <CardContent className="pt-6 pb-4 px-4">
        <div className="ml-4">
          <div className="flex items-start justify-between gap-2 mb-3">
            <div>
              <p className="text-xs text-muted-foreground mb-0.5">{entry.brand}</p>
              <h3 className="text-lg font-semibold leading-tight">{entry.modelName}</h3>
            </div>
            {isNewEntry && (
              <Badge variant="secondary" className="text-xs shrink-0">
                신규
              </Badge>
            )}
          </div>

          <div className="mb-4">
            <p className="text-3xl font-bold tabular-nums">
              {formatNumber(entry.sales)}
              <span className="text-base font-normal text-muted-foreground ml-1">대</span>
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-4" role="list" aria-label="판매 지표">
            <div className="text-center p-2 rounded-md bg-muted/50" role="listitem">
              <p className="text-xs text-muted-foreground mb-1">전월대비</p>
              <p 
                className={`text-sm font-semibold tabular-nums ${
                  entry.momAbs > 0 ? "text-emerald-600 dark:text-emerald-400" : entry.momAbs < 0 ? "text-red-500" : ""
                }`}
                aria-label={`전월대비 ${entry.momAbs > 0 ? "증가" : entry.momAbs < 0 ? "감소" : "변동없음"} ${Math.abs(entry.momAbs)}대`}
              >
                {entry.momAbs > 0 ? "+" : ""}{formatNumber(entry.momAbs)}대
              </p>
            </div>
            <div className="text-center p-2 rounded-md bg-muted/50" role="listitem">
              <p className="text-xs text-muted-foreground mb-1">증감률</p>
              <p 
                className={`text-sm font-semibold tabular-nums ${
                  entry.momPct > 0 ? "text-emerald-600 dark:text-emerald-400" : entry.momPct < 0 ? "text-red-500" : ""
                }`}
                aria-label={`증감률 ${formatPercent(entry.momPct)}`}
              >
                {formatPercent(entry.momPct)}
              </p>
            </div>
            <div className="text-center p-2 rounded-md bg-muted/50" role="listitem">
              <p className="text-xs text-muted-foreground mb-1">랭크</p>
              <p 
                className={`text-sm font-semibold ${rankChange.color}`}
                aria-label={`랭크 ${entry.rankChange > 0 ? `${entry.rankChange}단계 상승` : entry.rankChange < 0 ? `${Math.abs(entry.rankChange)}단계 하락` : "변동없음"}`}
              >
                {rankChange.text}
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            className="w-full"
            asChild
            data-testid={`button-danawa-${entry.id}`}
          >
            <a href={entry.danawaUrl} target="_blank" rel="noopener noreferrer">
              다나와 원문 보기
              <ExternalLink className="h-3.5 w-3.5 ml-1.5" />
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
