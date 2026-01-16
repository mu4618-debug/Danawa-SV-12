import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { RadarFilters } from "@shared/schema";

interface FilterBarProps {
  filters: RadarFilters;
  onFiltersChange: (filters: RadarFilters) => void;
  totalCount: number;
  filteredCount: number;
}

export function FilterBar({
  filters,
  onFiltersChange,
  totalCount,
  filteredCount,
}: FilterBarProps) {
  const hasActiveFilters = filters.minSales > 300 || filters.excludeNewModels;

  const resetFilters = () => {
    onFiltersChange({ minSales: 300, excludeNewModels: false });
  };

  return (
    <div className="bg-card border border-card-border rounded-md p-4">
      <div className="flex flex-wrap items-center justify-between gap-4 gap-x-6">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">필터</span>
          {hasActiveFilters && (
            <Badge variant="secondary" className="text-xs">
              {filteredCount}/{totalCount}
            </Badge>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-6 flex-1 justify-end">
          <div className="flex items-center gap-4 min-w-[200px]">
            <Label htmlFor="min-sales" className="text-sm whitespace-nowrap text-muted-foreground">
              최소 판매량
            </Label>
            <div className="flex items-center gap-3 flex-1">
              <Slider
                id="min-sales"
                value={[filters.minSales]}
                onValueChange={([value]) =>
                  onFiltersChange({ ...filters, minSales: value })
                }
                min={0}
                max={5000}
                step={100}
                className="w-[120px]"
                data-testid="slider-min-sales"
              />
              <span className="text-sm font-medium w-[60px] tabular-nums">
                {filters.minSales.toLocaleString()}대
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              id="exclude-new"
              checked={filters.excludeNewModels}
              onCheckedChange={(checked) =>
                onFiltersChange({ ...filters, excludeNewModels: !!checked })
              }
              data-testid="checkbox-exclude-new"
            />
            <Label htmlFor="exclude-new" className="text-sm text-muted-foreground cursor-pointer">
              신규 진입 제외
            </Label>
          </div>

          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={resetFilters}
              className="text-muted-foreground"
              data-testid="button-reset-filters"
            >
              <X className="h-3 w-3 mr-1" />
              초기화
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
