import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { MonthSelector } from "@/components/month-selector";
import { NationToggle } from "@/components/nation-toggle";
import { FilterBar } from "@/components/filter-bar";
import { RankingCard } from "@/components/ranking-card";
import { RankingSkeletonGrid } from "@/components/ranking-skeleton";
import { EmptyState } from "@/components/empty-state";
import { ErrorBanner } from "@/components/error-banner";
import { ThemeToggle } from "@/components/theme-toggle";
import { TrendingUp, Info } from "lucide-react";
import type { RadarEntry, NationType, RadarFilters, MonthOption } from "@shared/schema";

export default function Dashboard() {
  const [nation, setNation] = useState<NationType>("domestic");
  const [selectedMonth, setSelectedMonth] = useState<string>("");
  const [filters, setFilters] = useState<RadarFilters>({
    minSales: 300,
    excludeNewModels: false,
  });

  const { data: months = [], isLoading: isLoadingMonths } = useQuery<MonthOption[]>({
    queryKey: ["/api/months"],
  });

  const effectiveMonth = selectedMonth || months[0]?.value || "";

  const {
    data: radarData = [],
    isLoading: isLoadingRadar,
    isError,
    refetch,
  } = useQuery<RadarEntry[]>({
    queryKey: ["/api/radar", effectiveMonth, nation],
    queryFn: async () => {
      const res = await fetch(`/api/radar?month=${encodeURIComponent(effectiveMonth)}&nation=${encodeURIComponent(nation)}`);
      if (!res.ok) throw new Error("Failed to fetch radar data");
      return res.json();
    },
    enabled: !!effectiveMonth,
  });

  const filteredData = useMemo(() => {
    return radarData
      .filter((entry) => {
        if (entry.sales < filters.minSales) return false;
        if (filters.excludeNewModels && entry.prevSales === 0) return false;
        return true;
      })
      .slice(0, 20);
  }, [radarData, filters]);

  const handleMonthChange = (month: string) => {
    setSelectedMonth(month);
  };

  const resetFilters = () => {
    setFilters({ minSales: 300, excludeNewModels: false });
  };

  const isLoading = isLoadingMonths || isLoadingRadar;

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between h-16 gap-4">
            <div className="flex items-center gap-3 shrink-0">
              <div className="rounded-md bg-primary flex items-center justify-center p-2">
                <TrendingUp className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-semibold leading-tight">판매 레이더</h1>
                <p className="text-xs text-muted-foreground">급상승 자동차 모델</p>
              </div>
            </div>

            <div className="flex-1 flex justify-center min-w-0">
              <MonthSelector
                months={months}
                selectedMonth={effectiveMonth}
                onMonthChange={handleMonthChange}
                isLoading={isLoadingMonths}
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <NationToggle nation={nation} onNationChange={setNation} />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <FilterBar
          filters={filters}
          onFiltersChange={setFilters}
          totalCount={radarData.length}
          filteredCount={filteredData.length}
        />

        <div className="flex items-center gap-2 mt-4 mb-6 text-xs text-muted-foreground">
          <Info className="h-3.5 w-3.5" />
          <span>
            데이터 출처: KAMA/KAIDA 공식 자료 (다나와 자동차 기반) · 
            국산: 매월 1일/25일 갱신 · 수입: 매월 15일경 갱신
          </span>
        </div>

        {isError && <ErrorBanner onRetry={() => refetch()} />}

        {isLoading ? (
          <RankingSkeletonGrid />
        ) : filteredData.length === 0 ? (
          <EmptyState
            type={radarData.length === 0 ? "no-data" : "no-results"}
            onReset={radarData.length > 0 ? resetFilters : undefined}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-8">
            {filteredData.map((entry, index) => (
              <RankingCard key={entry.id} entry={entry} displayRank={index + 1} />
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-border py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center text-xs text-muted-foreground">
          <p>
            본 서비스는 다나와 자동차 데이터를 기반으로 파생 지표를 제공합니다.
            원문 데이터의 저작권은 다나와에 있습니다.
          </p>
        </div>
      </footer>
    </div>
  );
}
