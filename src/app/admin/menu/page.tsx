import Link from 'next/link';
import { Suspense } from 'react';
import { MenuComponent } from '@/components/admin/menu-component';
import { FiPlus } from 'react-icons/fi';
import { MenuComponentSkeleton } from '@/components/loading/skeletons/menu-component-skeleton';

export const dynamic = 'force-dynamic';

type MenuPageProps = {
    searchParams: Promise<{ page?: string }>;
};

export default async function MenuPage({ searchParams }: MenuPageProps) {
    const { page } = await searchParams;

    const currentPage = Math.max(1, Number(page) || 1);

    return (
        <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-text sm:text-3xl">Меню</h1>

                    <p className="mt-1 text-sm text-muted">
                        Управляйте меню блюд и их доступностью
                    </p>
                </div>

                <Link
                    href="/admin/menu/new"
                    className="flex w-fit items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
                >
                    <FiPlus size={18} />
                    Добавить блюдо
                </Link>
            </div>

            <Suspense fallback={<MenuComponentSkeleton />}>
                <MenuComponent currentPage={currentPage} />
            </Suspense>
        </div>
    );
}
