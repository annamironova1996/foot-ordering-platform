import Image from 'next/image';
import { Container } from '@/components/layouts/container';
import { FiClock, FiMapPin, FiStar } from 'react-icons/fi';
import { SectionHeader } from '@/components/layouts/section-header';
import { getPublicRestaurant } from '@/server-actions/restaurants/get-public-restaurant';
import { notFound } from 'next/navigation';
import { RatingForm } from '@/components/common/rating-form';
import { getMenuItemsByRestaurantId } from '@/server-actions/menu/get-menu-items-by-restaurant-id';
import { RestaurantMenuItems } from '@/components/common/restaurant-menu-items';
import { Suspense } from 'react';
import { RestaurantMenuItemsSkeleton } from '@/components/skeletons/restaurant-menu-items-skeleton';

type RestaurantPageType = {
    params: Promise<{ slug: string }>;
};

export default async function RestaurantPage({ params }: RestaurantPageType) {
    const { slug } = await params;

    const resultRestaurant = await getPublicRestaurant(slug);

    if (!resultRestaurant.success || !resultRestaurant.restaurant) {
        notFound();
    }

    const restaurant = resultRestaurant.restaurant;

    const menuResult = await getMenuItemsByRestaurantId(restaurant.id, 1);

    return (
        <Container className="min-h-screen pb-16">
            <section className="relative">
                <div className="relative h-56 overflow-hidden sm:h-72 md:h-80 w-full">
                    <Image
                        src={restaurant.image}
                        alt={restaurant.name}
                        fill
                        className="object-cover"
                        loading="eager"
                    />
                    <div className="absolute inset-0 bg-black/45" />
                    <div className="absolute inset-0 mx-auto flex max-w-7xl items-end px-6 pb-8 md:px-16 lg:px-24 xl:px-32">
                        <div className="text-white">
                            <span
                                className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                                    restaurant.isOpen ? 'bg-green-500' : 'bg-black/70'
                                }`}
                            >
                                {restaurant.isOpen ? 'Сейчас открыто' : 'Закрыто'}
                            </span>
                            <h1 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">
                                {restaurant.name}
                            </h1>
                            <p className="mt-2 text-sm text-white/80">{restaurant.location}</p>
                        </div>
                    </div>
                </div>
            </section>
            <section className="border-b border-border bg-white">
                <div className="mx-auto flex max-w-7xl flex-col gap-5 py-6 md:flex-row md:items-start md:justify-between md:px-16 lg:px-24 xl:px-32">
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
                        <div className="flex items-center gap-2">
                            <FiStar size={16} className="fill-current text-orange-500" />
                            <span className="font-medium text-text">
                                {restaurant.rating.toLocaleString('en-US', {
                                    minimumFractionDigits: 1,
                                    maximumFractionDigits: 1,
                                })}
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FiClock size={16} />
                            <span>{restaurant.deliveryTime}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FiMapPin size={16} />
                            <span>{restaurant.location}</span>
                        </div>
                        <span>
                            Стоимость доставки{' '}
                            <strong className="font-medium text-text">
                                {restaurant.deliveryFee} ₽
                            </strong>
                        </span>
                    </div>
                    <p className="max-w-xl text-sm leading-relaxed text-muted">
                        {restaurant.description}
                    </p>
                </div>
            </section>
            {menuResult.items.length > 0 && (
                <Suspense fallback={<RestaurantMenuItemsSkeleton />}>
                    <RestaurantMenuItems
                        restaurantId={restaurant.id}
                        initialItems={menuResult.items.map((item) => ({
                            ...item,
                            restaurantId: restaurant.id,
                        }))}
                        initialHasMore={menuResult.pagination.hasMore}
                    />
                </Suspense>
            )}

            <RatingForm restaurantId={restaurant.id} />
            {restaurant.reviews.length > 0 && (
                <section className="mx-auto mt-8 max-w-7xl pb-10 md:px-16 lg:px-24 xl:px-32">
                    <div className="rounded-xl border border-border bg-white sm:p-8">
                        <SectionHeader
                            title={'Отзывы наших посетителей'}
                            subtitle={'Отзывы наших гостей'}
                            description="Узнайте, что другие посетители думают о своём опыте посещения ресторана Tomato"
                        />
                        <div className="mt-8 divide-y divide-border">
                            {restaurant.reviews.map((review) => (
                                <div key={review.id} className="py-6 first:pt-0 last:pb-0">
                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                        <div>
                                            <h4 className="font-semibold text-text">
                                                {review.user.name}
                                            </h4>
                                            <div className="mt-1 flex items-center gap-1">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <FiStar
                                                        key={star}
                                                        size={15}
                                                        className={
                                                            star <= review.rating
                                                                ? 'fill-current text-orange-500'
                                                                : 'text-gray-300'
                                                        }
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                        <span className="text-sm text-mited">
                                            {review.createdAt.toLocaleDateString()}
                                        </span>
                                    </div>
                                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
                                        {review.comment}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </Container>
    );
}
