'use server';

import { db } from '@/db/db';
import { menuItem } from '@/db/schema';
import { desc, eq } from 'drizzle-orm';

export async function getTopDishes() {
    try {
        const topDishes = await db.query.menuItem.findMany({
            where: eq(menuItem.topDish, true),
            with: {
                restaurant: {
                    columns: {
                        id: true,
                        name: true,
                    },
                },
            },
            columns: {
                id: true,
                name: true,
                description: true,
                category: true,
                price: true,
                image: true,
                available: true,
                topDish: true,
                slug: true,
            },
            limit: 8,
            orderBy: desc(menuItem.createdAt),
        });

        return {
            success: true,
            topDishes: topDishes.map((item) => ({
                ...item,
                price: Number(item.price),
                restaurant: {
                    id: item.restaurant.id,
                    name: item.restaurant.name,
                },
            })),
        };
    } catch (error) {
        console.error('При получении популярных блюд возникла ошибка:', error);

        return {
            success: false,
            topDishes: [],
            error: 'Неудачная попытка получения популярных блюд',
        };
    }
}
