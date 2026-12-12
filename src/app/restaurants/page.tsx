import Link from 'next/link';
import Image from 'next/image';
import { FiClock, FiMapPin, FiStar } from 'react-icons/fi';
import { Container } from '@/components/layouts/container';
import { SectionHeader } from '@/components/layouts/section-header';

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
                    <Link
                        key={restaraunt.id}
                        href={`/restaurants/${restaraunt.slug
                            .toLocaleLowerCase()
                            .replaceAll(' ', '-')}`}
                        className="group relative overflow-hidden rounded-xl border border-border bg-white transition hover:-translate-y-1 hover:shadow-lg"
                    >
                        <div className="relative aspect-16/10 overflow-hidden bg-background">
                            <Image
                                src={restaraunt.image}
                                alt={restaraunt.name}
                                className="object-cover transition duration-300 group-hover:scale-105"
                                fill
                            />
                        </div>

                        <div className="absolute left-3 top-3 z-1">
                            <span
                                className={`rounded-full px-3 py-1 text-xs font-medium ${
                                    restaraunt.isOpen
                                        ? 'bg-white text-green-600'
                                        : 'bg-black/70 text-white'
                                }`}
                            >
                                {restaraunt.isOpen ? 'Открыто' : 'Закрыто'}
                            </span>
                        </div>

                        <div className="p-4">
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <h3 className="font-semibold text-text transition group-hover:text-primary">
                                        {restaraunt.name}
                                    </h3>
                                    <p className="mt-1 text-sm text-muted">{restaraunt.cuisine}</p>

                                    <div className="flex shrink-0 items-center gap-1 rounded-md bg-orange-50 px-2 py-1 text-sm font-medium text-orange-600">
                                        <FiStar size={12} className="fill-current" />
                                        {restaraunt.rating}
                                    </div>
                                </div>
                            </div>
                             <div className="mt-4 flex flex-col items-start gap-y-2 text-xs text-muted">
                                    <div className="flex items-center gap-1.5">
                                        <FiClock size={14} />
                                        {restaraunt.deliveryTime}
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <FiMapPin size={14} />
                                        {restaraunt.location}
                                    </div>
                                </div>
                                <div className="mt-3 border-t border-border pt-3 text-xs text-muted">
                                    Стоимость доставки{' '}
                                    <span className="font-medium text-text">
                                        {restaraunt.deliveryFee} ₽
                                    </span>
                                </div>
                        </div>
                    </Link>
                ))}
            </div>
        </Container>
    );
}
