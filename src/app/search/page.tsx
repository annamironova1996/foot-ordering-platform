import { DishCard } from '@/components/common/dish-card';
import { Container } from '@/components/layouts/container';
import { SectionHeader } from '@/components/layouts/section-header';
import { getSearchMenuItems } from '@/server-actions/menu/get-search-menu-items';

type SearchPageProps = {
    searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
    const { q } = await searchParams;

    const searchQuery = q?.trim() ?? '';

    const result = await getSearchMenuItems(searchQuery);

    const results = result.menuItems;

    return (
        <Container className="min-h-screen pb-16">
            <SectionHeader
                as={'h1'}
                title={`Результаты поиска по запросу "${searchQuery}"`}
                subtitle={'Результаты поиска:'}
                description={'Найдите вкусные блюда по вашему запросу'}
            />
            {results.length === 0 ? (
                <div className="mt-6 rounded-xl border border-border bg-white px-6 py-12 text-center">
                    <p className="text-lg font-semibold text-text">Ничего не найдено!</p>
                    <p className="mt-2 text-sm text-muted">
                        Попробуйте поискать другое блюдо, еду или категорию
                    </p>
                </div>
            ) : (
                <>
                    <div className="mt-3 sm:mt-5">
                        <p className="text-sm leading-relaxed text-muted sm:text-base">
                            {results.length} результатов найдено
                        </p>
                        <h2 className="mt-2 font-bold leading-tight text-text text-2xl sm:text-3xl">
                            Вкусная еда, которую вы полюбите
                        </h2>
                    </div>
                    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {results.map((result) => (
                            <DishCard
                                key={result.id}
                                id={result.id}
                                slug={result.slug}
                                image={result.image}
                                name={result.name}
                                description={result.description}
                                price={result.price}
                                restaurantId={result.restaurant.id}
                            />
                        ))}
                    </div>
                </>
            )}
        </Container>
    );
}
