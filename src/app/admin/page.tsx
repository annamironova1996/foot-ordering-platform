import { DashboardStats } from '@/components/common/dashboard-stats';
import { DashboardStatsSkeleton } from '@/components/loading/skeletons/dashboard-stats-skeleton';
import { Suspense } from 'react';

export default function Dashboard() {
    return (
        <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
            <div className="mb-8">
                <h1 className="text-2xl font-semibold text-text sm:text-3xl">
                    Панель администратора
                </h1>

                <p className="mt-1 text-sm text-muted">
                    С возвращением! Здесь представлена актуальная информация о работе вашей
                    платформы заказа еды
                </p>
            </div>
            <Suspense fallback={<DashboardStatsSkeleton />}>
                <DashboardStats />
            </Suspense>
        </div>
    );
}
