import { RestaurantsList } from '@/components/common/restaurants-list';
import { Container } from '@/components/layouts/container';
import { SectionHeader } from '@/components/layouts/section-header';
import { RestaurantsListSkeleton } from '@/components/skeletons/restaurants-list-skeleton';
import { Suspense } from 'react';

export const dynamic = 'force-dynamic';

type RestaurantsPageProps = {
    searchParams: Promise<{ page?: number }>;
};

export default async function RestaurantsPage({ searchParams }: RestaurantsPageProps) {
    const { page } = await searchParams;

    const currentPage = Math.max(1, Number(page) || 1);

    return (
        <Container className="min-h-screen py-10">
            <SectionHeader
                as="h1"
                title={'Рестораны'}
                subtitle={'Откройте для себя новые вкусы'}
                description={
                    'Находите любимые блюда в ресторанах вашего города и наслаждайтесь их доставкой прямо к двери'
                }
                className="mx-auto max-w-xl text-center"
            />
            <Suspense fallback={<RestaurantsListSkeleton />}>
                <RestaurantsList currentPage={currentPage}  />
            </Suspense>
        </Container>
    );
}
