import { PAGE_SIZE_ADMIN } from '@/constants/pagination';
import { PaginationSkeleton } from './pagination-skeleton';

export function OrdersComponentSkeleton() {
    return (
        <div className="space-y-5">
            <div className="overflow-hidden rounded-xl border border-border bg-card animate-pulse">
                <div className="hidden lg:block">
                    <div className="flex gap-6 border-b border-border bg-background px-5 py-4">
                        {['w-28', 'w-24', 'w-24', 'w-16', 'w-16', 'w-16', 'w-24'].map(
                            (width, index) => (
                                <div
                                    key={index}
                                    className={`h-4 shrink-0 rounded bg-gray-100 ${width}`}
                                />
                            )
                        )}
                    </div>

                    <div className="divide-y divide-border">
                        {Array.from({ length: PAGE_SIZE_ADMIN }).map((_, index) => (
                            <div key={index} className="flex items-center gap-6 px-5 py-5">
                                <div className="h-4 w-28 shrink-0 rounded bg-gray-100" />

                                <div className="w-24 shrink-0 space-y-2">
                                    <div className="h-4 w-full rounded bg-gray-100" />
                                    <div className="h-3 w-full rounded bg-gray-100" />
                                </div>

                                <div className="h-4 w-24 shrink-0 rounded bg-gray-100" />

                                <div className="h-4 w-16 shrink-0 rounded bg-gray-100" />

                                <div className="h-4 w-20 shrink-0 rounded bg-gray-100" />

                                <div className="h-6 w-20 shrink-0 rounded-full bg-gray-100" />

                                <div className="h-8 w-28 shrink-0 rounded-lg bg-gray-100" />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="divide-y divide-border lg:hidden">
                    {Array.from({ length: 1 }).map((_, index) => (
                        <div key={index} className="px-5 py-5">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 shrink-0 rounded-lg bg-gray-100" />

                                    <div className="space-y-2">
                                        <div className="h-4 w-28 rounded bg-gray-100" />
                                        <div className="h-3 w-24 rounded bg-gray-100" />
                                    </div>
                                </div>

                                <div className="h-6 w-20 shrink-0 rounded-full bg-gray-100" />
                            </div>

                            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                                {Array.from({ length: 4 }).map((_, i) => (
                                    <div key={i} className="space-y-2">
                                        <div className="h-3 w-16 rounded bg-gray-100" />
                                        <div className="h-4 w-24 max-w-full rounded bg-gray-100" />
                                    </div>
                                ))}
                            </div>

                            <div className="mt-5 h-10 w-full rounded-lg bg-gray-100" />
                        </div>
                    ))}
                </div>
            </div>

            <PaginationSkeleton />
        </div>
    );
}
