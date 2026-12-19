'use server';

import { PAGE_SIZE } from '@/constants/pagination';
import { getRestaurants } from '@/server-actions/restaurants/get-restaurants';

export async function getPublicRestaurants(page: number = 1) {
    try {
        const result = await getRestaurants(page);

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
                pageSize: PAGE_SIZE,
            },
            message: 'Неудачная попытка при получении ресторанов',
        };
    }
}
