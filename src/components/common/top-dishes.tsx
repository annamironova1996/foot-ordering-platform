import Link from 'next/link';
import Image from 'next/image';
import { GoPlus } from 'react-icons/go';
import { SectionHeader } from '../layouts/section-header';
import { DishCard } from './dish-card';
import { getTopDishes } from '@/server-actions/menu/get-top-dishes';
import { Suspense } from 'react';
import { DishCardSkeleton } from '../loading/skeletons/dish-card-skeleton';

async function TopDishesContent() {
    const result = await getTopDishes();

    if (!result.success || result.topDishes.length === 0) {
        return null;
    }

    const dishes = result.topDishes;

    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {dishes.map((dish) => (
                <DishCard
                    key={dish.id}
                    id={dish.id}
                    slug={dish.slug}
                    image={dish.image}
                    name={dish.name}
                    description={dish.description}
                    price={dish.price}
                />
            ))}
        </div>
    );
}

export async function TopDishes() {
    return (
        <section className="py-12">
            <div className="mb-8 flex items-end justify-between">
                <SectionHeader title={'Популярные блюда'} subtitle={'Выбор покупателей'} />
                <Link
                    href="/menu"
                    className="hidden text-sm font-medium text-primary transition hover:text-primary-hover sm:block"
                >
                    Посмотреть все
                </Link>
            </div>
            <Suspense
                fallback={
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {Array.from({ length: 4 }).map((_, index) => (
                            <DishCardSkeleton key={index} />
                        ))}
                    </div>
                }
            >
                <TopDishesContent />
            </Suspense>
        </section>
    );
}
