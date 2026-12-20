'use server';

import { PAGE_SIZE_MENU_ITEMS_ON_RESTAURANT } from '@/constants/pagination';
import { db } from '@/db/db';
import { menuItem } from '@/db/schema';
import { and, count, desc, eq } from 'drizzle-orm';

export async function getMenuItemsByRestaurantId(restaurantId: string, page: number = 1) {
    const currentPage = Number.isInteger(page) && page > 1 ? page : 1;

    const [totalResult, items] = await Promise.all([
        db
            .select({ count: count() })
            .from(menuItem)
            .where(and(eq(menuItem.restaurantId, restaurantId), eq(menuItem.available, true))),

        db.query.menuItem.findMany({
            where: and(eq(menuItem.restaurantId, restaurantId), eq(menuItem.available, true)),
            columns: {
                id: true,
                name: true,
                description: true,
                slug: true,
                image: true,
                price: true,
            },
            orderBy: desc(menuItem.createdAt),
            limit: PAGE_SIZE_MENU_ITEMS_ON_RESTAURANT,
            offset: (currentPage - 1) * PAGE_SIZE_MENU_ITEMS_ON_RESTAURANT,
        }),
    ]);

    const totalItems = totalResult[0].count;

    return {
        items: items.map((item) => ({
            ...item,
            price: Number(item.price),
        })),
        pagination: {
            currentPage,
            totalPages: Math.ceil(totalItems / PAGE_SIZE_MENU_ITEMS_ON_RESTAURANT),
            totalItems,
            pageSize: PAGE_SIZE_MENU_ITEMS_ON_RESTAURANT,
            hasMore: currentPage * PAGE_SIZE_MENU_ITEMS_ON_RESTAURANT < totalItems,
        },
    };
}
