import { Search, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  type: "no-data" | "no-results";
  onReset?: () => void;
}

export function EmptyState({ type, onReset }: EmptyStateProps) {
  if (type === "no-results") {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <Search className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold mb-2">필터 결과가 없습니다</h3>
        <p className="text-muted-foreground mb-4 max-w-sm">
          현재 필터 조건에 맞는 급상승 모델이 없습니다. 필터 조건을 변경해 보세요.
        </p>
        {onReset && (
          <Button variant="outline" onClick={onReset} data-testid="button-reset-empty">
            필터 초기화
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
        <TrendingUp className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold mb-2">데이터가 없습니다</h3>
      <p className="text-muted-foreground max-w-sm">
        해당 월의 판매 데이터가 아직 준비되지 않았습니다.
      </p>
    </div>
  );
}
