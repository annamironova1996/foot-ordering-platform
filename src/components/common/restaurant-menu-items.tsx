'use client';

import { useState, useTransition } from 'react';
import { SectionHeader } from '../layouts/section-header';
import { DishCard, DishCardProps } from './dish-card';
import { getMenuItemsByRestaurantId } from '@/server-actions/menu/get-menu-items-by-restaurant-id';

type RestaurantMenuItemsProps = {
    restaurantId: string;
    initialItems: DishCardProps[];
    initialHasMore: boolean;
};

export function RestaurantMenuItems({
    restaurantId,
    initialItems,
    initialHasMore,
}: RestaurantMenuItemsProps) {
    const [items, setItems] = useState(initialItems);
    const [hasMore, setHasMore] = useState(initialHasMore);
    const [page, setPage] = useState(1);
    const [isPending, startTransition] = useTransition();

    const handleShowMore = () => {
        startTransition(async () => {
            const result = await getMenuItemsByRestaurantId(restaurantId, page + 1);
            setItems((prev) => [
                ...prev,
                ...result.items.map((item) => ({
                    ...item,
                    restaurantId,
                })),
            ]);
            setPage(result.pagination.currentPage);
            setHasMore(result.pagination.hasMore);
        });
    };

    return (
        <section className="mx-auto max-w-7xl pt-10 md:px-16 lg:px-24">
            <SectionHeader title={'Посмотрите наше меню'} subtitle={'Меню свежих боулов'} />
            <div className="mt-8">
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item) => (
                        <DishCard
                            key={item.id}
                            id={item.id}
                            slug={item.slug}
                            image={item.image}
                            name={item.name}
                            description={item.description}
                            price={item.price}
                            restaurantId={restaurantId}
                        />
                    ))}
                </div>
            </div>
            {hasMore && (
                <div className="mt-8 flex justify-center">
                    <button
                        type="button"
                        onClick={handleShowMore}
                        disabled={isPending}
                        className="rounded-lg bg-primary hover:bg-primary-hover px-6 py-3 text-sm font-medium text-white disabled:opacity-50"
                    >
                        {isPending ? 'Загрузка...' : 'Посмотреть больше'}
                    </button>
                </div>
            )}
        </section>
    );
}
