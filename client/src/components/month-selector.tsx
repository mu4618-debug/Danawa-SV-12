import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import type { MonthOption } from "@shared/schema";

interface MonthSelectorProps {
  months: MonthOption[];
  selectedMonth: string;
  onMonthChange: (month: string) => void;
  isLoading?: boolean;
}

export function MonthSelector({
  months,
  selectedMonth,
  onMonthChange,
  isLoading,
}: MonthSelectorProps) {
  const latestMonth = months[0]?.value;

  return (
    <div className="flex items-center gap-2">
      <Calendar className="h-4 w-4 text-muted-foreground" />
      <Select value={selectedMonth} onValueChange={onMonthChange} disabled={isLoading}>
        <SelectTrigger className="w-[160px]" data-testid="select-month">
          <SelectValue placeholder="월 선택" />
        </SelectTrigger>
        <SelectContent>
          {months.map((month) => (
            <SelectItem key={month.value} value={month.value} data-testid={`option-month-${month.value}`}>
              {month.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {selectedMonth !== latestMonth && latestMonth && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onMonthChange(latestMonth)}
          data-testid="button-latest-month"
        >
          최신
        </Button>
      )}
    </div>
  );
}
