'use server';

import { PAGE_SIZE } from '@/constants/pagination';
import { db } from '@/db/db';
import { menuItem } from '@/db/schema';
import { count, desc } from 'drizzle-orm';
import { requireAdmin } from '../auth/require-admin';

export async function getMenuItems(page: number = 1) {
    try {
        await requireAdmin();

        const totalResult = await db.select({ count: count() }).from(menuItem);

        const totalItems = totalResult[0].count;

        const totalPages = Math.ceil(totalItems / PAGE_SIZE);

        const currentPage = Math.min(Math.max(1, page), Math.max(1, totalPages));

        const items = await db.query.menuItem.findMany({
            columns: {
                id: true,
                name: true,
                category: true,
                price: true,
                topDish: true,
                available: true,
                image: true,
            },
            with: {
                restaurant: {
                    columns: {
                        name: true,
                    },
                },
            },
            orderBy: desc(menuItem.createdAt),
            limit: PAGE_SIZE,
            offset: (currentPage - 1) * PAGE_SIZE,
        });

        const formattedMenuItems = items.map((item) => ({
            id: item.id,
            name: item.name,
            category: item.category,
            restaurant: item.restaurant.name,
            price: Number(item.price),
            available: item.available,
            image: item.image,
            topDish: item.topDish,
        }));

        return {
            success: true,
            menuItems: formattedMenuItems,
            pagination: {
                currentPage,
                totalPages,
                totalItems,
                pageSize: PAGE_SIZE,
            },
        };
    } catch (error) {
        console.error('Не удалось получить все блюда:', error);

        return {
            success: false,
            menuItems: [],
            pagination: {
                currentPage: 1,
                totalPages: 0,
                totalItems: 0,
                pageSize: PAGE_SIZE,
            },
            error: 'Неудачная попытка получения всех блюд',
        };
    }
}
