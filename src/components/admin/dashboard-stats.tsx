import { StatsCard } from '@/components/admin/stats-card';
import { getDashboardStats } from '@/server-actions/dashboard/get-dashboard-stats';
import { FiBox, FiShoppingBag, FiHome } from 'react-icons/fi';

export async function DashboardStats() {
    const result = await getDashboardStats();

    if (!result.success) {
        return <p className="my-4 text-text">Не удалось получить статистику!</p>;
    }

    const stats = result.stats;

    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            <StatsCard title="Всего ресторанов" value={stats.restaraunts ?? 0} Icon={FiHome} />

            <StatsCard title="Всего заказов" value={stats.orders ?? 0} Icon={FiShoppingBag} />

            <StatsCard title="Всего блюд в меню" value={stats.menuItems ?? 0} Icon={FiBox} />
        </div>
    );
}
