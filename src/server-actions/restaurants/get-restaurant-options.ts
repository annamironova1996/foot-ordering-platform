'use server';

import { db } from '@/db/db';
import { restaurant } from '@/db/schema';
import { asc } from 'drizzle-orm';

export async function getRestaurantOptions() {
    try {
        const restaurants = await db
            .select({
                id: restaurant.id,
                name: restaurant.name,
            })
            .from(restaurant)
            .orderBy(asc(restaurant.name));

        return {
            success: true,
            restaurants,
        };
    } catch (error) {
        console.error('Ошибка при получении списка ресторанов', error);

        return {
            success: false,
            restaurants: [],
            error: 'Ошибка при получении списка ресторанов',
        };
    }
}
