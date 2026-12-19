import { Container } from '@/components/layouts/container';
import { SectionHeader } from '@/components/layouts/section-header';
import { RestaurantCard } from '@/components/common/restaraunt-card';
import { getPublicRestaurants } from '@/server-actions/restaurants/get-public-restaurants';

export const dynamic = 'force-dynamic';

export default async function RestaurantsPage() {
    const { restaurants } = await getPublicRestaurants();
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
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {restaurants.map((restaraunt) => (
                    <RestaurantCard
                        key={restaraunt.id}
                        id={restaraunt.id}
                        slug={restaraunt.slug}
                        name={restaraunt.name}
                        image={restaraunt.image}
                        cuisine={restaraunt.cuisine}
                        rating={restaraunt.rating}
                        deliveryTime={restaraunt.deliveryTime}
                        deliveryFee={restaraunt.deliveryFee}
                        location={restaraunt.location}
                        isOpen={restaraunt.isOpen}
                    />
                ))}
            </div>
        </Container>
    );
}
