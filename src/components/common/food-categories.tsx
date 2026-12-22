import Link from 'next/link';
import Image from 'next/image';
import { SectionHeader } from '../layouts/section-header';
import { menuCategories } from '@/constants/menu-categories';



export function FoodCategories() {
    return (
        <section className="py-12">
            <SectionHeader
                title={'Меню по категориям'}
                subtitle={'Посмотрите наше меню'}
                className="mb-8"
            />
            <div className="grid grid-cols-4 gap-x-4 gap-y-8 md:grid-cols-8 md:gap-6">
                {menuCategories.map((category) => (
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
