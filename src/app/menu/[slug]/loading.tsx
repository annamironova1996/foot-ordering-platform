import { Container } from '@/components/layouts/container';

export default function Loading() {
    return (
        <Container className="min-h-screen pb-16">
            <section className="mx-auto max-w-7xl pt-8 md:px-16">
                <div className="h-5 w-16 animate-pulse rounded bg-gray-200" />
            </section>

            <section className="mx-auto mt-6 max-w-7xl md:px-16">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
                    <div className="aspect-square animate-pulse rounded-2xl bg-gray-200" />

                    <div className="flex flex-col justify-center">
                        <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />

                        <div className="mt-4 h-10 w-3/4 animate-pulse rounded bg-gray-200" />

                        <div className="mt-8 h-9 w-32 animate-pulse rounded bg-gray-200" />

                        <div className="mt-7 space-y-3">
                            <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
                            <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
                            <div className="h-4 w-4/5 animate-pulse rounded bg-gray-200" />
                        </div>

                        <div className="mt-6 rounded-xl border border-border bg-white p-4">
                            <div className="h-3 w-20 animate-pulse rounded bg-gray-200" />
                            <div className="mt-3 h-5 w-40 animate-pulse rounded bg-gray-200" />

                            <div className="mt-4 flex gap-5">
                                <div className="h-4 w-28 animate-pulse rounded bg-gray-200" />
                                <div className="h-4 w-32 animate-pulse rounded bg-gray-200" />
                            </div>

                            <div className="mt-4 h-3 w-36 animate-pulse rounded bg-gray-200" />
                        </div>

                        <div className="mt-6">
                            <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />
                            <div className="mt-3 h-11 w-36 animate-pulse rounded-lg bg-gray-200" />
                        </div>

                        <div className="mt-6 h-12 w-full animate-pulse rounded-lg bg-gray-200 sm:w-60" />
                    </div>
                </div>
            </section>
        </Container>
    );
}
