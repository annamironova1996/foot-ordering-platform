import { OrdersList } from '@/components/common/orders-list';
import { Container } from '@/components/layouts/container';
import { SectionHeader } from '@/components/layouts/section-header';
import { OrdersListSkeleton } from '@/components/skeletons/orders-list-skeleton';
import { getUserOrders } from '@/server-actions/orders/get-user-orders';
import Link from 'next/link';
import { Suspense } from 'react';
import { FiShoppingBag } from 'react-icons/fi';

export const dynamic = 'force-dynamic';

export default async function OrdersPage() {
    const result = await getUserOrders();

    const orders = result.orders;
    const hasMore = result.hasMore;

    if (orders.length === 0) {
        return (
            <Container>
                <div className="flex min-h-[400px] flex-col items-center justify-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl">
                        <FiShoppingBag size={28} />
                    </div>
                    <h2 className="mt-5 text-xl font-semibold text-text">У вас пока нет заказов</h2>
                    <p className="mt-2 max-w-md text-sm leading-6 text-mited text-center">
                        Вы ещё не оформляли заказов. <br /> Посмотрите наши рестораны и выберите
                        что-нибудь вкусное!
                    </p>
                    <Link
                        href="/restaurants"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
                    >
                        <FiShoppingBag size={16} />
                        Начать покупки
                    </Link>
                </div>
            </Container>
        );
    }
    return (
        <Container>
            <section className="mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-10">
                <SectionHeader
                    as="h1"
                    title={'Мои заказы'}
                    subtitle={'Ваши покупки'}
                    description={'Просматривайте свои предыдущие заказы и отслеживайте их статус'}
                    className="mb-8"
                />

                <Suspense fallback={<OrdersListSkeleton />}>
                    <OrdersList initialOrders={orders} initialHasMore={hasMore} />
                </Suspense>
            </section>
        </Container>
    );
}
