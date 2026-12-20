import { Container } from '@/components/layouts/container';

export default function Loading() {
    return (
        <Container className="min-h-screen animate-pulse pb-16">
            <div className="relative h-56 w-full overflow-hidden bg-gray-200 sm:h-72 md:h-80">
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                    <div className="h-6 w-28 rounded-full bg-gray-300" />
                    <div className="mt-4 h-10 w-64 max-w-full rounded bg-gray-300" />
                    <div className="mt-3 h-4 w-48 rounded bg-gray-300" />
                </div>
            </div>

            <section className="border-b border-border bg-white">
                <div className="flex flex-col gap-5 py-6 md:flex-row md:justify-between">
                    <div className="flex flex-wrap gap-6">
                        {Array.from({ length: 4 }).map((_, index) => (
                            <div key={index} className="h-5 w-28 rounded bg-gray-200" />
                        ))}
                    </div>

                    <div className="space-y-2">
                        <div className="h-4 w-full max-w-80 rounded bg-gray-200" />
                        <div className="h-4 w-64 max-w-full rounded bg-gray-100" />
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl pt-10 md:px-16 lg:px-24">
                <div className="space-y-3">
                    <div className="h-6 w-64 max-w-full rounded bg-gray-200" />
                    <div className="h-4 w-40 rounded bg-gray-100" />
                </div>

                <div className="mt-8">
                    <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div
                                key={index}
                                className="overflow-hidden rounded-xl border border-border bg-white"
                            >
                                <div className="aspect-16/10 w-full bg-gray-200" />

                                <div className="space-y-3 p-4">
                                    <div className="h-5 w-3/4 rounded bg-gray-200" />

                                    <div className="space-y-2">
                                        <div className="h-3 w-full rounded bg-gray-100" />
                                        <div className="h-3 w-4/5 rounded bg-gray-100" />
                                    </div>

                                    <div className="flex items-center justify-between pt-2">
                                        <div className="h-5 w-20 rounded bg-gray-200" />
                                        <div className="h-10 w-10 rounded-lg bg-gray-200" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 flex justify-center">
                        <div className="h-12 w-44 rounded-lg bg-gray-200" />
                    </div>
                </div>
            </section>

            <div className="mt-12 h-64 rounded-xl border border-border bg-white" />

            <section className="mx-auto mt-8 max-w-7xl rounded-xl border border-border bg-white p-8 md:px-16 lg:px-24 xl:px-32">
                <div className="h-7 w-64 max-w-full rounded bg-gray-200" />

                {Array.from({ length: 3 }).map((_, index) => (
                    <div key={index} className="mt-8 space-y-3">
                        <div className="h-5 w-40 rounded bg-gray-200" />
                        <div className="h-4 w-28 rounded bg-gray-100" />
                        <div className="h-4 w-full rounded bg-gray-100" />
                    </div>
                ))}
            </section>
        </Container>
    );
}
