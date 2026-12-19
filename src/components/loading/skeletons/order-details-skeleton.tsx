export function OrderDetailsSkeleton() {
    return (
        <div className="animate-pulse space-y-6 p-4 sm:p-6 lg:p-8">
            <div className="space-y-4">
                <div className="h-4 w-40 rounded bg-gray-200" />

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="space-y-2">
                        <div className="h-7 w-48 rounded bg-gray-200" />
                        <div className="h-4 w-56 rounded bg-gray-100" />
                    </div>

                    <div className="h-9 w-36 rounded-full bg-gray-200" />
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
                <div className="space-y-6">
                    <div className="rounded-xl border border-border bg-white">
                        <div className="border-b border-border p-5">
                            <div className="h-5 w-36 rounded bg-gray-200" />
                        </div>

                        <div className="divide-y divide-border">
                            {Array.from({ length: 3 }).map((_, index) => (
                                <div
                                    key={index}
                                    className="flex flex-wrap gap-4 p-5 sm:flex-nowrap"
                                >
                                    <div className="h-20 w-20 shrink-0 rounded-lg bg-gray-200" />

                                    <div className="flex min-w-0 flex-1 flex-col justify-center space-y-3">
                                        <div className="h-4 w-32 max-w-full rounded bg-gray-200" />
                                        <div className="h-3 w-24 rounded bg-gray-100" />
                                        <div className="h-3 w-28 rounded bg-gray-100" />
                                    </div>

                                    <div className="flex w-full flex-col items-start justify-center space-y-3 sm:w-max sm:items-end">
                                        <div className="h-4 w-24 rounded bg-gray-200" />
                                        <div className="h-3 w-20 rounded bg-gray-100" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-xl border border-border bg-white">
                        <div className="border-b border-border p-5">
                            <div className="h-5 w-44 rounded bg-gray-200" />
                        </div>

                        <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
                            {Array.from({ length: 3 }).map((_, index) => (
                                <div key={index} className="space-y-2">
                                    <div className="h-3 w-20 rounded bg-gray-100" />
                                    <div className="h-4 w-32 rounded bg-gray-200" />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-xl border border-border bg-white">
                        <div className="border-b border-border p-5">
                            <div className="h-5 w-36 rounded bg-gray-200" />
                        </div>

                        <div className="p-5">
                            <div className="h-4 w-64 max-w-full rounded bg-gray-200" />
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="rounded-xl border border-border bg-white">
                        <div className="border-b border-border p-5">
                            <div className="h-5 w-32 rounded bg-gray-200" />
                        </div>

                        <div className="space-y-5 p-5">
                            {Array.from({ length: 3 }).map((_, index) => (
                                <div key={index} className="flex justify-between">
                                    <div className="h-4 w-28 rounded bg-gray-100" />
                                    <div className="h-4 w-20 rounded bg-gray-200" />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-xl border border-border bg-white">
                        <div className="border-b border-border p-5">
                            <div className="h-5 w-40 rounded bg-gray-200" />
                        </div>

                        <div className="space-y-5 p-5">
                            {Array.from({ length: 2 }).map((_, index) => (
                                <div key={index} className="flex justify-between gap-4">
                                    <div className="h-4 w-28 rounded bg-gray-100" />
                                    <div className="h-4 w-32 rounded bg-gray-200" />
                                </div>
                            ))}

                            <div className="h-16 rounded-lg bg-gray-100" />
                        </div>
                    </div>

                    <div className="rounded-xl border border-border bg-white p-5">
                        <div className="h-5 w-36 rounded bg-gray-200" />
                        <div className="mt-5 h-12 w-full rounded-lg bg-gray-200" />
                        <div className="mt-4 h-11 w-full rounded-lg bg-gray-200" />
                    </div>
                </div>
            </div>
        </div>
    );
}
