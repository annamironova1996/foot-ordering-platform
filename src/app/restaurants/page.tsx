import { Container } from '@/components/layouts/container';
import { SectionHeader } from '@/components/layouts/section-header';
import { RestaurantCard } from '@/components/common/restaraunt-card';

const restaurants = [
    {
        id: 1,
        slug: 'tomato',
        name: 'Томато',
        image: '/images/fresh-bowl.jpg',
        cuisine: 'Итальянская, пицца',
        rating: 4.9,
        deliveryTime: '20-30 минут',
        deliveryFee: '300',
        location: 'Москва, Арбат',
        isOpen: true,
    },
    {
        id: 2,
        slug: 'wok-house',
        name: 'Вок Хаус',
        image: '/images/pasta-corner.jpg',
        cuisine: 'Азиатская, китайская',
        rating: 4.8,
        deliveryTime: '25-35 минут',
        deliveryFee: '200',
        location: 'Москва, Тверская',
        isOpen: true,
    },
    {
        id: 3,
        slug: 'burger-house',
        name: 'Бургер Хаус',
        image: '/images/golden-wok.jpg',
        cuisine: 'Американская, бургеры',
        rating: 4.7,
        deliveryTime: '30-40 минут',
        deliveryFee: '500',
        location: 'Москва, Хамовники',
        isOpen: false,
    },
    {
        id: 4,
        slug: 'sushi-time',
        name: 'Суши Тайм',
        image: '/images/sweet-cravings.jpg',
        cuisine: 'Японская, суши и роллы',
        rating: 4.9,
        deliveryTime: '20-40 минут',
        deliveryFee: '700',
        location: 'Москва, Пресненский район',
        isOpen: true,
    },
];

export default function RestaurantsPage() {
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
