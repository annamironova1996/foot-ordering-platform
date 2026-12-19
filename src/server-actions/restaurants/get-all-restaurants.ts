'use server';

import { getRestaurants } from '@/server-actions/restaurants/get-restaurants';
import { requireAdmin } from '../auth/require-admin';

export async function getAllRestaurants() {
    try {
        await requireAdmin();

        const restaurants = await getRestaurants();

        return {
            success: true,
            restaurants,
        };
    } catch (error) {
        console.error('Неудачная попытка при получении ресторанов', error);

        return {
            success: false,
            restaurants: [],
            message: 'Неудачная попытка при получении ресторанов',
        };
    }
}
