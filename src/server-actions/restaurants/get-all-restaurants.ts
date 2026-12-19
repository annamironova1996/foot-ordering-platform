'use server';

import { getRestaurants } from '@/server-actions/restaurants/get-restaurants';
import { requireAdmin } from '../auth/require-admin';
import { PAGE_SIZE } from '@/constants/pagination';

export async function getAllRestaurants(page: number = 1) {
    try {
        await requireAdmin();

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
