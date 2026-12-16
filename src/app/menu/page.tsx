import { DishCard } from '@/components/common/dish-card';
import { Container } from '@/components/layouts/container';
import { SectionHeader } from '@/components/layouts/section-header';
import { menuCategories } from '@/constants/menu-categories';
import { getPublicMenuItems } from '@/server-actions/menu/get-public-menu-items';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

type MenuPageProps = {
    searchParams: Promise<{
        category?: string;
    }>;
};

export default async function MenuPage({ searchParams }: MenuPageProps) {
    const { category } = await searchParams;

    const selectedCategory = category ?? 'all';

    const result = await getPublicMenuItems(
        selectedCategory === 'all' ? undefined : selectedCategory
    );

    const menuItems = result.menuItems;

    const selectedCategoryLabel =
        selectedCategory === 'all'
            ? 'Все блюда'
            : menuCategories.find((item) => item.slug === selectedCategory)?.name ?? 'Все блюда';

    console.log('Selected category:', category);
    console.log('Fetched menu items:', menuItems);
    return (
        <Container className="min-h-screen pb-16">
            <section className="mx-auto max-w-3xl px-6 pt-10 text-center">
                <SectionHeader
                    as="h1"
                    title={'Вкусная еда на любой вкус'}
                    subtitle={'Ознакомьтесь с нашим меню'}
                    description={
                        'Откройте для себя разнообразие вкусных блюд, десертов и напитков из ресторанов поблизости'
                    }
                />
            </section>
            <section className="mx-auto mt-8 max-w-7xl px-6 md:px-16 lg:px-24 xl:px-32">
                <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                    <Link
                        href="/menu"
                        className={`cursor-pointer shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition   ${
                            selectedCategory === 'all'
                                ? 'bg-primary text-white'
                                : 'border border-border bg-white text-mited hover:border-primary hover:text-primary'
                        }`}
                    >
                        Все
                    </Link>
                    {menuCategories.map((category) => (
                        <Link
                            href={`/menu?category=${category.slug}`}
                            type="button"
                            key={category.slug}
                            className={`cursor-pointer shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition  ${
                                selectedCategory === category.slug
                                    ? 'bg-primary text-white'
                                    : 'border border-border bg-white text-mited hover:border-primary hover:text-primary'
                            }`}
                        >
                            {category.name}
                        </Link>
                    ))}
                </div>
            </section>
            {menuItems.length > 0 ? (
                <section className="mx-auto mt-8 max-w-7xl px-6">
                    <SectionHeader
                        title={'Все блюда'}
                        subtitle={`${menuItems.length} вкусных блюд`}
                    />

                    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {menuItems.map((item) => (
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
                </section>
            ) : (
                <div className="mt-6 rounded-xl border border-border bg-white px-6 py-12 text-center">
                    <p className="font-medium text-text">Ни одного блюда не найдено!</p>
                    <p className="mt-1 text-sm text-muted">
                        В этой категории пока нет доступных блюд.
                    </p>
                </div>
            )}
        </Container>
    );
}
