import { DishCard } from '@/components/common/dish-card';
import { MenuItemsComponent } from '@/components/common/menu-items-component';
import { Container } from '@/components/layouts/container';
import { SectionHeader } from '@/components/layouts/section-header';
import { MenuItemsComponentSkeleton } from '@/components/skeletons/menu-items-component-skeleton';
import { menuCategories } from '@/constants/menu-categories';
import { getPublicMenuItems } from '@/server-actions/menu/get-public-menu-items';
import Link from 'next/link';
import { Suspense } from 'react';

export const dynamic = 'force-dynamic';

type MenuPageProps = {
    searchParams: Promise<{
        category?: string;
        page?: number;
    }>;
};

export default async function MenuPage({ searchParams }: MenuPageProps) {
    const { category, page } = await searchParams;

    const selectedCategory = category ?? 'all';

    const selectedCategoryLabel =
        selectedCategory === 'all'
            ? 'Все блюда'
            : menuCategories.find((item) => item.slug === selectedCategory)?.name ?? 'Все блюда';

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
            <section className="mx-auto mt-8 max-w-7xl px-6 lg:px-24 xl:px-32">
                <div className="flex items-center flex-wrap justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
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
            <Suspense fallback={<MenuItemsComponentSkeleton />}>
                <MenuItemsComponent page={Number(page) | 1} category={category} />
            </Suspense>
        </Container>
    );
}
