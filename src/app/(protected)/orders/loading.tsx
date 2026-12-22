import { Container } from '@/components/layouts/container';

function OrderCardSkeleton() {
    return (
        <div className="overflow-hidden rounded-xl border border-border bg-white">
            <div className="flex flex-col gap-5 border-b border-border bg-background px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                    <div className="h-14 w-14 shrink-0 rounded-xl bg-gray-100" />

                    <div className="space-y-3">
                        <div className="h-5 w-40 rounded bg-gray-100" />
                        <div className="h-4 w-52 rounded bg-gray-100" />
                    </div>
                </div>

                <div className="h-5 w-40 rounded bg-gray-100" />
            </div>

            <div className="grid gap-10 p-6 lg:grid-cols-[1fr_1fr_1.2fr]">
                <div>
                    <div className="mb-6 h-5 w-32 rounded bg-gray-100" />

                    <div className="space-y-6">
                        {[0, 1].map((item) => (
                            <div key={item} className="flex items-center gap-4">
                                <div className="h-14 w-14 shrink-0 rounded-xl bg-gray-100" />

                                <div className="flex-1 space-y-3">
                                    <div className="h-4 w-36 max-w-full rounded bg-gray-100" />
                                    <div className="h-3 w-28 rounded bg-gray-100" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <div className="mb-6 h-5 w-40 rounded bg-gray-100" />

                    <div className="space-y-4">
                        <div className="h-4 w-44 rounded bg-gray-100" />
                        <div className="h-4 w-full max-w-52 rounded bg-gray-100" />
                        <div className="h-4 w-32 rounded bg-gray-100" />
                    </div>
                </div>

                <div>
                    <div className="mb-6 h-5 w-40 rounded bg-gray-100" />

                    <div className="space-y-6">
                        {[0, 1, 2].map((item) => (
                            <div key={item} className="flex items-center justify-between gap-4">
                                <div className="h-4 w-32 rounded bg-gray-100" />
                                <div className="h-4 w-28 rounded bg-gray-100" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="border-t border-border px-6 py-6">
                <div className="h-4 w-44 rounded bg-gray-100" />
            </div>
        </div>
    );
}

export default function OrdersLoading() {
    return (
        <Container className="min-h-screen animate-pulse pb-16">
            <div className="mx-auto mt-8 space-y-8 md:px-8">
                <div className="space-y-4">
                    <div className="h-9 w-48 rounded bg-gray-100" />
                    <div className="h-5 w-36 rounded bg-gray-100" />
                    <div className="h-4 w-96 max-w-full rounded bg-gray-100" />
                </div>

                <div className="space-y-6">
                    {Array.from({ length: 2 }).map((_, index) => (
                        <OrderCardSkeleton key={index} />
                    ))}
                </div>
            </div>
        </Container>
    );
}
