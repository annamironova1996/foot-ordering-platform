'use server';

import { db } from '@/db/db';
import { restaurant } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function getDeliveryFeeByRestaurantId(restaurantId: string) {
    try {
        const result = await db.query.restaurant.findFirst({
            where: eq(restaurant.id, restaurantId),
            columns: {
                deliveryFee: true,
            },
        });

        if (!result) {
            return {
                success: false,
                deliveryFee: 0,
            };
        }

        return {
            success: true,
            deliveryFee: result.deliveryFee,
        };
    } catch (error) {
        console.error('Неудачная попытка при получении стоимости доставки ресторана', error);

        return {
            success: false,
            deliveryFee: 0,
            error: 'Неудачная попытка при получении стоимости доставки ресторана',
        };
    }
}
