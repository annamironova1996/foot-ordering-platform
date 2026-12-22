import { Container } from '@/components/layouts/container';

export default function CheckoutLoading() {
    return (
        <Container className="min-h-screen animate-pulse pb-16">
            <div className="mx-auto mt-8 grid grid-cols-1 gap-6 md:px-16 lg:grid-cols-[1fr_380px]">
                <div className="space-y-6">
                    <div className="rounded-xl border border-border bg-white">
                        <div className="border-b border-border px-5 py-4">
                            <div className="h-5 w-48 rounded bg-gray-100" />
                            <div className="mt-2 h-3 w-40 rounded bg-gray-100" />
                        </div>

                        <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <div key={i} className={i >= 3 ? 'sm:col-span-2' : ''}>
                                    <div className="mb-2 h-4 w-28 rounded bg-gray-100" />
                                    <div className="h-10 w-full rounded-lg bg-gray-100" />
                                </div>
                            ))}

                            <div className="sm:col-span-2">
                                <div className="mb-2 h-4 w-48 rounded bg-gray-100" />
                                <div className="h-20 w-full rounded-lg bg-gray-100" />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-border bg-white">
                        <div className="border-b border-border px-5 py-4">
                            <div className="h-5 w-32 rounded bg-gray-100" />
                            <div className="mt-2 h-3 w-40 rounded bg-gray-100" />
                        </div>

                        <div className="divide-y divide-border">
                            {Array.from({ length: 2 }).map((_, i) => (
                                <div key={i} className="flex gap-4 p-5">
                                    <div className="h-20 w-20 shrink-0 rounded-lg bg-gray-100" />

                                    <div className="flex-1 space-y-3">
                                        <div className="h-4 w-32 rounded bg-gray-100" />
                                        <div className="h-7 w-24 rounded bg-gray-100" />
                                    </div>

                                    <div className="h-4 w-20 rounded bg-gray-100" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="h-fit rounded-xl border border-border bg-white p-5">
                    <div className="mb-6 h-5 w-32 rounded bg-gray-200" />

                    <div className="space-y-5">
                        <div className="flex justify-between">
                            <div className="h-4 w-28 rounded bg-gray-200" />
                            <div className="h-4 w-20 rounded bg-gray-200" />
                        </div>

                        <div className="flex justify-between">
                            <div className="h-4 w-32 rounded bg-gray-200" />
                            <div className="h-4 w-20 rounded bg-gray-200" />
                        </div>

                        <div className="border-t border-border" />

                        <div className="flex justify-between">
                            <div className="h-5 w-16 rounded bg-gray-100" />
                            <div className="h-6 w-24 rounded bg-gray-100" />
                        </div>

                        <div className="h-16 rounded-lg bg-gray-100" />
                        <div className="h-12 w-full rounded-lg bg-gray-100" />
                    </div>
                </div>
            </div>
        </Container>
    );
}
