import { PAGE_SIZE_SHOP } from '@/constants/pagination';
import { PaginationSkeleton } from './pagination-skeleton';

export function MenuItemsComponentSkeleton() {
    return (
        <section className="mx-auto mt-8 max-w-7xl px-6">
            <div className="mb-6 space-y-2">
                <div className="h-7 w-40 animate-pulse rounded-md bg-gray-200" />
                <div className="h-4 w-32 animate-pulse rounded-md bg-gray-200" />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: PAGE_SIZE_SHOP }).map((_, index) => (
                    <div
                        key={index}
                        className="overflow-hidden rounded-xl border border-border bg-white"
                    >
                        <div className="aspect-4/3 w-full animate-pulse bg-gray-200" />

                        <div className="space-y-3 p-4">
                            <div className="h-5 w-3/4 animate-pulse rounded-md bg-gray-200" />

                            <div className="space-y-2">
                                <div className="h-3 w-full animate-pulse rounded-md bg-gray-200" />
                                <div className="h-3 w-4/5 animate-pulse rounded-md bg-gray-200" />
                            </div>

                            <div className="flex items-center justify-between pt-2">
                                <div className="h-5 w-20 animate-pulse rounded-md bg-gray-200" />
                                <div className="h-9 w-9 animate-pulse rounded-full bg-gray-200" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <PaginationSkeleton />
        </section>
    );
}
