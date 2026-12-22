import { Container } from '@/components/layouts/container';
import Link from 'next/link';
import Image from 'next/image';
import { FiArrowDownLeft, FiClock, FiMapPin } from 'react-icons/fi';
import { getPublicMenuItem } from '@/server-actions/menu/get-public-menu-item';
import { notFound } from 'next/navigation';
import { AddToCartButton } from '@/components/ui/add-to-cart-button';
import { menuCategories } from '@/constants/menu-categories';

type DishPageProps = {
    params: Promise<{ slug: string }>;
};

export default async function DishPage({ params }: DishPageProps) {
    const { slug } = await params;

    const result = await getPublicMenuItem(slug);

    if (!result.success || !result.menuItem) {
        return notFound();
    }

    const dish = result.menuItem;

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
                        <p className="text-sm font-medium text-primary">
                            {
                                menuCategories.find(
                                    (menuCategory) => menuCategory.slug === dish.category
                                )?.name
                            }
                        </p>
                        <h1 className="mt-2 text-3xl font-bold tracking-tight text-text sm:text-4xl">
                            {dish.name}
                        </h1>

                        <p className="mt-6 text-3xl font-bold text-primary">
                            {dish.price.toLocaleString('ru-RU', {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                            })}{' '}
                            ₽
                        </p>
                        <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
                            {dish.description}
                        </p>
                        <div className="mt-6 rounded-xl border border-border bg-white p-4">
                            <p className="text-xs font-medium uppercase tracking-wide text-muted">
                                Ресторан
                            </p>
                            <Link
                                href={`/restaurants/${dish.restaurant.slug}`}
                                className="mt-2 block font-semibold text-text transition hover:text-primary"
                            >
                                {dish.restaurant.name}
                            </Link>
                            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                                <span className="flex items-center gap-1.5">
                                    <FiClock size={15} />
                                    {dish.restaurant.deliveryTime}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <FiMapPin size={15} />
                                    {dish.restaurant.location}
                                </span>
                            </div>
                            <p className="mt-2 text-xs text-muted">
                                Стоимость доставки:{' '}
                                {dish.restaurant.deliveryFee.toLocaleString('ru-RU', {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                })}{' '}
                                ₽
                            </p>
                        </div>
                        <AddToCartButton
                            id={dish.id}
                            name={dish.name}
                            price={dish.price}
                            image={dish.image}
                            restaurantId={dish.restaurant.id}
                        />
                    </div>
                </div>
            </section>
        </Container>
    );
}
