import { Container } from '@/components/layouts/container';
import Link from 'next/link';
import Image from 'next/image';
import {
    FiArrowDownLeft,
    FiClock,
    FiMapPin,
    FiMinus,
    FiPlus,
    FiShoppingBag,
    FiStar,
} from 'react-icons/fi';

const dish = {
    name: 'Паста Карбонара',
    description: 'Классическая итальянская паста с беконом, сливочным соусом и сыром пармезан.',
    category: 'Паста',
    price: 850,
    image: '/images/noodles.png',
    rating: 4.8,
    reviews: 120,
    restaraunt: 'Tomato',
    restarauntSlug: 'tomato',
    deliveryTime: '15-20 минут',
    location: 'Москва, Россия',
    deliveryFee: 300,
};

export default function DishPage() {
    return (
        <Container className="min-h-screen pb-16">
            <section className="mx-auto max-w-7xl pt-8 md:px-16">
                <Link
                    href="/menu"
                    className="inline-flex items-center gap-2 text-sm text-muted transparent hover:text-primary"
                >
                    <FiArrowDownLeft size={15} />
                    Меню
                </Link>
            </section>
            <section className="mx-auto mt-6 max-w-7xl md:px-16">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
                    <div className="relative overflow-hidden rounded-2xl bg-white aspect-square">
                        <Image src={dish.image} alt={dish.name} className="object-cover" fill />
                    </div>
                    <div className="flex flex-col justify-center">
                        <p className="text-sm font-medium text-primary">{dish.category}</p>
                        <h1 className="mt-2 text-3xl font-bold tracking-tight text-text sm:text-4xl">
                            {dish.name}
                        </h1>
                        <div className="mt-4 flex items-center gap-3">
                            <div className="flex items-center gap-1 rounded-md bg-[#FFF7E6] px-2.5 py-1.5 text-sm font-medium text-orange-600">
                                <FiStar size={14} className="fill-current" />
                                {dish.reviews}+ отзывов
                            </div>
                        </div>
                        <p className="mt-6 text-3xl font-bold text-primary">
                            {dish.price.toFixed()} ₽
                        </p>
                        <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
                            {dish.description}
                        </p>
                        <div className="mt-6 rounded-xl border border-border bg-white p-4">
                            <p className="text-xs font-medium uppercase tracking-wide text-muted">
                                Ресторан
                            </p>
                            <Link
                                href={`/restaurants/${dish.restarauntSlug}`}
                                className="mt-2 block font-semibold text-text transition hover:text-primary"
                            >
                                {dish.restaraunt}
                            </Link>
                            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                                <span className="flex items-center gap-1.5">
                                    <FiClock size={15} />
                                    {dish.deliveryTime}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <FiMapPin size={15} />
                                    {dish.location}
                                </span>
                            </div>
                            <p className="mt-2 text-xs text-muted">
                                Стоимость доставки: {dish.deliveryFee} ₽
                            </p>
                        </div>
                        <div className="mt-6">
                            <p className="text-sm font-medium text-text">Количество</p>
                            <div className="mt-2 flex w-fit items-center rounded-lg border border-border bg-white">
                                <button
                                    type="button"
                                    className="flex h-11 w-11 items-center justify-center text-muted transition hover:text-primary"
                                    aria-label="Уменьшить количество"
                                >
                                    <FiMinus size={16} />
                                </button>
                                <span className="flex h-11 w-12 items-center justify-center border-x border-border text-sm font-medium text-text">
                                    1
                                </span>
                                <button
                                    type="button"
                                    className="flex h-11 w-11 items-center justify-center text-muted transition hover:text-primary"
                                    aria-label="Увеличить количество"
                                >
                                    <FiPlus size={16} />
                                </button>
                            </div>
                        </div>
                        <button
                            type="button"
                            className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3.5 text-sm font-semibold text-white transition hover:bg-primary-hover sm:w-fit sm:min-w-60"
                        >
                            <FiShoppingBag size={18} />
                            Добавить в корзину
                        </button>
                    </div>
                </div>
            </section>
        </Container>
    );
}
