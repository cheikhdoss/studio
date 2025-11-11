
import { AdminOrders } from '@/components/admin-orders';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <h1 className="mb-8 text-3xl font-bold font-headline text-foreground md:text-4xl">
        Tableau de bord administrateur
      </h1>
      <Suspense fallback={<AdminOrdersSkeleton />}>
        <AdminOrders />
      </Suspense>
    </div>
  );
}

function AdminOrdersSkeleton() {
    return (
        <div className="space-y-4">
            <Skeleton className="h-10 w-1/4" />
            <div className="border rounded-lg">
                <div className="grid grid-cols-5 gap-4 p-4 font-semibold border-b">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-6 w-1/2" />
                    <Skeleton className="h-6 w-1/2" />
                    <Skeleton className="h-6 w-1/4" />
                </div>
                <div className="divide-y">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="grid grid-cols-5 gap-4 p-4">
                            <Skeleton className="h-5 w-full" />
                            <Skeleton className="h-5 w-full" />
                            <Skeleton className="h-5 w-full" />
                            <Skeleton className="h-5 w-full" />
                             <Skeleton className="h-5 w-full" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
