import Image from 'next/image';
import { Container } from '@/components/layouts/container';
import { FiClock, FiMapPin, FiStar } from 'react-icons/fi';
import { SectionHeader } from '@/components/layouts/section-header';
import { DishCard } from '@/components/common/dish-card';
import { getPublicRestaurant } from '@/server-actions/restaurants/get-public-restaurant';
import { notFound } from 'next/navigation';

type RestaurantPageType = {
    params: Promise<{ slug: string }>;
};

export default async function RestaurantPage({ params }: RestaurantPageType) {
    const { slug } = await params;

    const result = await getPublicRestaurant(slug);

    if (!result.success || !result.restaurant) {
        notFound();
    }

    const restaurant = result.restaurant;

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
                <div className="mx-auto flex max-w-7xl flex-col gap-5 py-6 md:flex-row md:items-center md:justify-between md:px-16 lg:px-24 xl:px-32">
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
                        <div className="flex items-center gap-2">
                            <FiStar size={16} className="fill-current text-orange-500" />
                            <span className="font-medium text-text">{restaurant.rating}</span>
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
            <section className="mx-auto max-w-7xl pt-10 md:px-16 lg:px-24">
                <SectionHeader title={'Посмотрите наше меню'} subtitle={'Меню свежих боулов'} />
                <div className="mt-8">
                    <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {restaurant.menuItems.map((item) => (
                            <DishCard
                                key={item.id}
                                id={item.id}
                                slug={item.slug}
                                image={item.image}
                                name={item.name}
                                description={item.description}
                                price={item.price}
                            />
                        ))}
                    </div>
                </div>
            </section>
            <section className="mx-auto mt-12 max-w-7xl pt-10 md:px-16 lg:px-24 xl:px-32">
                <div className="rounded-xl border border-border bg-white sm:p-8">
                    <div className="max-w-xl">
                        <p className="text-sm font-medium text-primary">
                            Поделитесь своими впечатлениями
                        </p>
                        <h2 className="mt-1 text-2xl leading-relaxed text-muted">
                            Оставьте оценку
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                            Поделитесь впечатлениями о ресторане Tomato и расскажите другим гостям,
                            что вы о нём думаете!
                        </p>
                        <div className="mt-6 ">
                            <p className="text-sm font-medium text-text">Ваша оценка</p>
                            <div className="mt-3 flex items-center gap-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        type="button"
                                        key={star}
                                        className="text-gray-300 transition hover:scale-110 hover:text-orange-500"
                                    >
                                        <FiStar size={28} />
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="mt-6">
                            <label htmlFor="review" className="text-sm font-medium text-text">
                                Ваш отзыв
                            </label>
                            <textarea
                                id="review"
                                rows={4}
                                placeholder="Поделитесь своими впечатлениями о посещении ресторана"
                                className="mt-2 w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm text-text outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
                            />
                        </div>
                        <button
                            type="button"
                            className="mt-4 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
                        >
                            Отправить отзыв
                        </button>
                    </div>
                </div>
            </section>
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
