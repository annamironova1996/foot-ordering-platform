function OrderCardSkeleton() {
    return (
        <div className="overflow-hidden rounded-xl border border-border bg-white animate-pulse">
            <div className="flex flex-col gap-3 border-b border-border bg-background px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-gray-200" />

                    <div className="space-y-2">
                        <div className="h-4 w-32 rounded bg-gray-200" />
                        <div className="h-3 w-40 rounded bg-gray-200" />
                    </div>
                </div>

                <div className="h-4 w-28 rounded bg-gray-200" />
            </div>

            <div className="grid gap-6 p-5 md:grid-cols-[1fr_1fr_1.2fr]">
                <div className="space-y-4">
                    <div className="h-4 w-24 rounded bg-gray-200" />

                    {Array.from({ length: 2 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <div className="h-9 w-9 rounded-lg bg-gray-200" />

                            <div className="flex-1 space-y-2">
                                <div className="h-3 w-32 rounded bg-gray-200" />
                                <div className="h-3 w-24 rounded bg-gray-200" />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="space-y-4">
                    <div className="h-4 w-36 rounded bg-gray-200" />

                    <div className="space-y-2">
                        <div className="h-3 w-32 rounded bg-gray-200" />
                        <div className="h-3 w-full rounded bg-gray-200" />
                        <div className="h-3 w-24 rounded bg-gray-200" />
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="h-4 w-32 rounded bg-gray-200" />

                    {[1, 2, 3].map((item) => (
                        <div key={item} className="flex justify-between gap-4">
                            <div className="h-3 w-24 rounded bg-gray-200" />
                            <div className="h-3 w-20 rounded bg-gray-200" />
                        </div>
                    ))}
                </div>
            </div>

            <div className="border-t border-border px-5 py-4">
                <div className="h-3 w-32 rounded bg-gray-200" />
            </div>
        </div>
    );
}

export function OrdersListSkeleton() {
    return (
        <>
            <div className="space-y-5">
                {Array.from({ length: 2 }).map((_, i) => (
                    <OrderCardSkeleton key={i} />
                ))}
            </div>
            <div className="flex justify-center pt-4">
                <div className="rounded-lg w-40 h-10 bg-gray-100 animate-pulse" />
            </div>
        </>
    );
}
