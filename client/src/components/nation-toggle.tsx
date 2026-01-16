import { Button } from "@/components/ui/button";
import type { NationType } from "@shared/schema";

interface NationToggleProps {
  nation: NationType;
  onNationChange: (nation: NationType) => void;
}

export function NationToggle({ nation, onNationChange }: NationToggleProps) {
  return (
    <div className="inline-flex rounded-md border border-border p-1 gap-1">
      <Button
        variant={nation === "domestic" ? "default" : "ghost"}
        size="sm"
        onClick={() => onNationChange("domestic")}
        className="min-w-[80px]"
        data-testid="button-nation-domestic"
      >
        국산
      </Button>
      <Button
        variant={nation === "import" ? "default" : "ghost"}
        size="sm"
        onClick={() => onNationChange("import")}
        className="min-w-[80px]"
        data-testid="button-nation-import"
      >
        수입
      </Button>
    </div>
  );
}
