import { PAGE_SIZE_SHOP } from '@/constants/pagination';
import { PaginationSkeleton } from './pagination-skeleton';

export function RestaurantsListSkeleton() {
    return (
        <>
            <div className="mt-6 grid animate-pulse grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: PAGE_SIZE_SHOP }).map((_, index) => (
                    <div
                        key={index}
                        className="overflow-hidden rounded-xl border border-border bg-card"
                    >
                        <div className="aspect-16/10 w-full bg-gray-100" />

                        <div className="space-y-3 p-4">
                            <div className="h-5 w-3/4 rounded bg-gray-100" />
                            <div className="h-4 w-1/2 rounded bg-gray-100" />

                            <div className="flex items-center justify-between pt-2">
                                <div className="h-4 w-16 rounded bg-gray-100" />
                                <div className="h-4 w-24 rounded bg-gray-100" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <PaginationSkeleton />
        </>
    );
}
