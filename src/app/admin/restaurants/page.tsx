import { RestaurantsComponent } from '@/components/admin/restaurants-component';
import { RestaurantsComponentSkeleton } from '@/components/loading/skeletons/restaurants-component-skeleton';
import Link from 'next/link';
import { Suspense } from 'react';
import { FaPlus } from 'react-icons/fa';

export const dynamic = 'force-dynamic';

type RestaurantsAdminPageProps = {
    searchParams: Promise<{ page?: number }>;
};

export default async function RestaurantsAdminPage({ searchParams }: RestaurantsAdminPageProps) {
    const { page } = await searchParams;

    const currentPage = Math.max(1, Number(page) || 1);

    return (
        <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-text sm:text-3xl">Рестораны</h1>

                    <p className="mt-1 text-sm text-muted">
                        Управляйте ресторанами на вашей платформе заказа еды.
                    </p>
                </div>

                <Link
                    href="/admin/restaurants/new"
                    className="inline-flex w-fit items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
                >
                    <FaPlus size={13} />
                    Добавить ресторан
                </Link>
            </div>

            <Suspense fallback={<RestaurantsComponentSkeleton />}>
                <RestaurantsComponent currentPage={currentPage} />
            </Suspense>
        </div>
    );
}
