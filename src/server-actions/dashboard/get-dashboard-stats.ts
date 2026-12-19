'use server';

import { db } from '@/db/db';
import { requireAdmin } from '../auth/require-admin';
import { menuItem, order, restaurant } from '@/db/schema';
import { count } from 'drizzle-orm';

export async function getDashboardStats() {
    try {
        await requireAdmin();

        const [restaraunts, orders, menuItems] = await Promise.all([
            db.select({ count: count() }).from(restaurant),
            db.select({ count: count() }).from(order),
            db.select({ count: count() }).from(menuItem),
        ]);

        return {
            success: true,
            stats: {
                restaraunts: restaraunts[0].count,
                orders: orders[0].count,
                menuItems: menuItems[0].count,
            },
        };
    } catch (error) {
        console.error('Неудачная попытка при получении статистики:', error);

        return {
            success: false,
            stats: {},
            error: 'Неудачная попытка при получении статистики',
        };
    }
}
