import { StatsCard } from '@/components/common/stats-card';
import { getDashboardStats } from '@/server-actions/dashboard/get-dashboard-stats';
import { FiBox, FiShoppingBag, FiHome } from 'react-icons/fi';

export async function DashboardStats() {
    const result = await getDashboardStats();

    if (!result.success) {
        <p className="my-4 text-text">Не удалось получить статистику!</p>;
    }

    const stats = result.stats;

    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {stats.restaraunts && (
                <StatsCard title="Всего ресторанов" value={stats.restaraunts} Icon={FiHome} />
            )}
            {stats.orders && (
                <StatsCard title="Всего заказов" value={stats.orders} Icon={FiShoppingBag} />
            )}
            {stats.menuItems && (
                <StatsCard title="Всего блюд в меню" value={stats.menuItems} Icon={FiBox} />
            )}
        </div>
    );
}
