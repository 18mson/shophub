import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function ProductCardSkeleton() {
  return (
    <Card className="h-full overflow-hidden">
      <CardContent className="p-4">
        <Skeleton className="aspect-square mb-4 rounded-lg" />
        <Skeleton className="h-5 w-20 mb-2" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-3/4 mb-2" />
        <Skeleton className="h-4 w-24" />
      </CardContent>
      <CardFooter className="px-4 pb-4 pt-0">
        <Skeleton className="h-8 w-24" />
      </CardFooter>
    </Card>
  );
}
