import { getPublicMenuItems } from '@/server-actions/menu/get-public-menu-items';
import { DishCard } from './dish-card';
import { PaginationComponent } from './pagination-component';
import { SectionHeader } from '../layouts/section-header';
import { menuCategories } from '@/constants/menu-categories';

type MenuItemsComponentProps = {
    category?: string;
    page?: number;
};

export async function MenuItemsComponent({ category, page }: MenuItemsComponentProps) {
    const result = await getPublicMenuItems(category, page);

    const { menuItems, pagination } = result;

    const selectedCategory = category ?? 'all';

    const selectedCategoryLabel =
        selectedCategory === 'all'
            ? 'Все блюда'
            : menuCategories.find((item) => item.slug === selectedCategory)?.name ?? 'Все блюда';

    return (
        <section className="mx-auto mt-8 max-w-7xl px-6">
            {menuItems.length > 0 ? (
                <section className="mx-auto mt-8 max-w-7xl px-6">
                    <SectionHeader
                        title={selectedCategoryLabel}
                        subtitle={`${pagination.totalItems} вкусных блюд`}
                    />
                    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {menuItems.map((item) => (
                            <DishCard
                                id={item.id}
                                slug={item.slug}
                                image={item.image}
                                name={item.name}
                                description={item.description}
                                price={item.price}
                                restaurantId={item.restaurant.id}
                            />
                        ))}
                    </div>
                    <PaginationComponent
                        currentPage={pagination.currentPage}
                        totalPages={pagination.totalPages}
                        linkUrl={'/menu'}
                        category={category}
                    />
                </section>
            ) : (
                <div className="mt-6 rounded-xl border border-border bg-white px-6 py-12 text-center">
                    <p className="font-medium text-text">Ни одного блюда не найдено!</p>
                    <p className="mt-1 text-sm text-muted">
                        В этой категории пока нет доступных блюд.
                    </p>
                </div>
            )}
        </section>
    );
}
