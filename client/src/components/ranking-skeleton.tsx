import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function RankingSkeleton() {
  return (
    <Card className="relative overflow-visible">
      <div className="absolute -top-3 -left-3 w-10 h-10 rounded-full bg-secondary" />
      <CardContent className="pt-6 pb-4 px-4">
        <div className="ml-4 space-y-4">
          <div>
            <Skeleton className="h-3 w-16 mb-2" />
            <Skeleton className="h-5 w-32" />
          </div>
          <Skeleton className="h-9 w-28" />
          <div className="grid grid-cols-3 gap-2">
            <Skeleton className="h-14 rounded-md" />
            <Skeleton className="h-14 rounded-md" />
            <Skeleton className="h-14 rounded-md" />
          </div>
          <Skeleton className="h-9 w-full" />
        </div>
      </CardContent>
    </Card>
  );
}

export function RankingSkeletonGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <RankingSkeleton key={i} />
      ))}
    </div>
  );
}
