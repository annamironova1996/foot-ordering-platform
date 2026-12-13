import Link from 'next/link';
import Image from 'next/image';
import { GoPlus } from 'react-icons/go';
import { SectionHeader } from '../layouts/section-header';
import { DishCard } from './dish-card';

const dishes = [
    {
        id: 1,
        slug: 'creamy-pasta',
        name: 'Паста в сливочном соусе',
        description:
            'Нежная паста с насыщенным сливочным соусом, ароматным сыром и итальянскими травами. Идеальное сочетание мягкой текстуры, насыщенного вкуса и аппетитного аромата.',
        price: 699,
        image: '/images/pasta.jpg',
    },
    {
        id: 2,
        slug: 'pizza-margherita',
        name: 'Пицца Маргарита',
        description:
            'Классическая итальянская пицца с сочными томатами, нежной моцареллой, свежим базиликом и ароматным томатным соусом на тонком хрустящем тесте.',
        price: 599,
        image: '/images/pizza.jpg',
    },
    {
        id: 3,
        slug: 'chicken-noodles',
        name: 'Лапша с курицей',
        description:
            'Ароматная лапша с нежной курицей, свежими овощами и насыщенным соусом. Сытное блюдо с гармоничным сочетанием вкусов и приятной пикантностью.',
        price: 549,
        image: '/images/noodles.jpg',
    },
    {
        id: 4,
        slug: 'classic-cakes',
        name: 'Классические пирожные',
        description:
            'Нежные и воздушные пирожные с мягким бисквитом, аппетитным кремом и насыщенным вкусом. Идеальное сладкое дополнение к чашечке кофе или чая.',
        price: 399,
        image: '/images/cakes.jpg',
    },
];

export function TopDishes() {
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
        </section>
    );
}
