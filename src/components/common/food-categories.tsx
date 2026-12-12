import Link from 'next/link';
import Image from 'next/image';
import { SectionHeader } from '../layouts/section-header';

const categories = [
    {
        id: 1,
        name: 'Завтраки',
        slug: 'breakfast',
        image: '/images/breakfast.png',
    },
    {
        id: 2,
        name: 'Десерты',
        slug: 'desserts',
        image: '/images/dessert.png',
    },
    {
        id: 3,
        name: 'Мороженое',
        slug: 'ice-cream',
        image: '/images/ice-cream.png',
    },
    {
        id: 4,
        name: 'Лапша',
        slug: 'noodles',
        image: '/images/noodles.png',
    },
    {
        id: 5,
        name: 'Паста',
        slug: 'pasta',
        image: '/images/pasta.png',
    },
    {
        id: 6,
        name: 'Пицца',
        slug: 'pizza',
        image: '/images/pizza.png',
    },
    {
        id: 7,
        name: 'Роллы',
        slug: 'rolls',
        image: '/images/rolls.png',
    },
    {
        id: 8,
        name: 'Овощи',
        slug: 'vegetables',
        image: '/images/vegetables.png',
    },
];

export function FoodCategories() {
    return (
        <section className="py-12">
            <SectionHeader
                title={'Меню по категориям'}
                subtitle={'Посмотрите наше меню'}
                className="mb-8"
            />
            <div className="grid grid-cols-4 gap-x-4 gap-y-8 md:grid-cols-8 md:gap-6">
                {categories.map((category) => (
                    <Link
                        href={`/menu?category=${category.slug
                            .toLocaleLowerCase()
                            .replaceAll(' ', '-')}`}
                        key={category.id}
                        className="group flex flex-col items-center cursor-pointer"
                    >
                        <div className="relative w-20 h-20 overflow-hidden rounded-full bg-background sm:h-24 sm:w-24">
                            <Image
                                src={category.image}
                                alt={category.name}
                                className="object-cover transition duration-300 group-hover:scale-110"
                                fill
                            />
                        </div>
                        <span className="mt-3 text-center text-sm font-medium text-text transition group-hover:text-primary">
                            {category.name}
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    );
}
