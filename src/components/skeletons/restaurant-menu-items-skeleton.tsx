import { SectionHeader } from '@/components/layouts/section-header';

export function RestaurantMenuItemsSkeleton() {
    return (
        <section className="mx-auto max-w-7xl animate-pulse pt-10 md:px-16 lg:px-24">
            <SectionHeader title="Посмотрите наше меню" subtitle="Меню свежих боулов" />

            <div className="mt-8">
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 8 }).map((_, index) => (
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
    );
}
