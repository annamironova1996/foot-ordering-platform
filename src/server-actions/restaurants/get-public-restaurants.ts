'use server';

import { PAGE_SIZE_ADMIN } from '@/constants/pagination';
import { getRestaurants } from '@/server-actions/restaurants/get-restaurants';
import { RestaurantsSource } from '@/types/restaurant';

export async function getPublicRestaurants(page: number = 1, source: RestaurantsSource = 'admin') {
    try {
        const result = await getRestaurants(page, source);

        return {
            success: true,
            ...result,
        };
    } catch (error) {
        console.error('Неудачная попытка при получении ресторанов', error);

        return {
            success: false,
            restaurants: [],
            pagination: {
                currentPage: 1,
                totalPages: 0,
                totalItems: 0,
                pageSize: PAGE_SIZE_ADMIN,
            },
            message: 'Неудачная попытка при получении ресторанов',
        };
    }
}
