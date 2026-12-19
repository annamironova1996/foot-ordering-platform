'use server';

import { getRestaurants } from '@/services/get-restaurants';

export async function getPublicRestaurants() {
    try {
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
