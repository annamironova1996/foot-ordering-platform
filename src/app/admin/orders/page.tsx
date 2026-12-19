import { OrdersComponent } from '@/components/admin/orders-component';
import { PaginationComponent } from '@/components/common/pagination-component';
import { OrdersComponentSkeleton } from '@/components/loading/skeletons/orders-component-skeleton';
import { PaginationSkeleton } from '@/components/loading/skeletons/pagination-skeleton';
import { Suspense } from 'react';

export const dynamic = 'force-dynamic';

type OrdersPageProps = {
    searchParams: Promise<{ page?: string }>;
};

export default async function OrdersPage({ searchParams }: OrdersPageProps) {
    const { page } = await searchParams;

    const currentPage = Math.max(1, Number(page) || 1);

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <div className="mb-6">
                <h1 className="text-2xl font-semibold text-text">Заказы</h1>

                <p className="mt-1 text-sm text-muted">
                    Управляйте заказами клиентов и отслеживайте их выполнение
                </p>
            </div>

            <Suspense fallback={<OrdersComponentSkeleton />}>
                <OrdersComponent currentPage={currentPage} />
            </Suspense>
        </div>
    );
}
