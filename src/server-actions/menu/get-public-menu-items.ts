'use server';

import { PAGE_SIZE_SHOP } from '@/constants/pagination';
import { db } from '@/db/db';
import { menuItem } from '@/db/schema';
import { and, count, desc, eq } from 'drizzle-orm';

export async function getPublicMenuItems(category?: string, page: number = 1) {
    try {
        const limit = Number.isFinite(PAGE_SIZE_SHOP) ? Math.max(1, Math.floor(PAGE_SIZE_SHOP)) : 8;

        const requestedPage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;

        const where = category
            ? and(eq(menuItem.available, true), eq(menuItem.category, category))
            : eq(menuItem.available, true);

        const [totalResult] = await db.select({ count: count() }).from(menuItem).where(where);

        const totalItems = Number(totalResult.count);
        const totalPages = Math.ceil(totalItems / limit);

        // Не позволяем запросить страницу за пределами пагинации.
        const currentPage = Math.min(requestedPage, Math.max(totalPages, 1));

        const offset = (currentPage - 1) * limit;

        const menuItems = await db.query.menuItem.findMany({
            where,
            columns: {
                id: true,
                name: true,
                description: true,
                category: true,
                price: true,
                image: true,
                topDish: true,
                slug: true,
            },
            with: {
                restaurant: {
                    columns: {
                        id: true,
                        name: true,
                        slug: true,
                    },
                },
            },
            orderBy: [desc(menuItem.createdAt), desc(menuItem.id)],
            limit,
            offset,
        });

        const formattedMenuItems = menuItems.map((item) => ({
            id: item.id,
            name: item.name,
            description: item.description,
            category: item.category,
            price: Number(item.price),
            image: item.image,
            topDish: item.topDish,
            slug: item.slug,
            restaurant: {
                id: item.restaurant.id,
                name: item.restaurant.name,
                slug: item.restaurant.slug,
            },
        }));

        return {
            success: true,
            menuItems: formattedMenuItems,
            pagination: {
                currentPage,
                pageSize: limit,
                totalItems,
                totalPages,
                hasNextPage: currentPage < totalPages,
                hasPreviousPage: currentPage > 1,
            },
        };
    } catch (error) {
        console.error('Неудачная попытка получения блюд', error);

        return {
            success: false,
            menuItems: [],
            pagination: {
                currentPage: 1,
                pageSize: PAGE_SIZE_SHOP,
                totalItems: 0,
                totalPages: 0,
                hasNextPage: false,
                hasPreviousPage: false,
            },
            error: 'Неудачная попытка получения блюд',
        };
    }
}
