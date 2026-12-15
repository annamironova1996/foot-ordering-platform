'use server';

import { db } from '@/db/db';
import { restaurant } from '@/db/schema';
import { deleteFromCloudinary } from '@/services/upload-to-cloudinary';
import { eq } from 'drizzle-orm';

export async function deleteRestaurant(id: string) {
    try {
        if (!id) {
            return {
                success: false,
                message: 'Указание ID ресторана является обязательным!',
            };
        }

        const existingRestaurant = await db.query.restaurant.findFirst({
            where: eq(restaurant.id, id),
            columns: {
                imagePublicId: true,
                id: true,
            },
        });

        if (!existingRestaurant) {
            return {
                success: false,
                message: 'Ресторан не найден',
            };
        }

        if (existingRestaurant.imagePublicId) {
            await deleteFromCloudinary(existingRestaurant.imagePublicId);
        }

        await db.delete(restaurant).where(eq(restaurant.id, id));

        return {
            success: true,
            message: 'Ресторан успешно удален!',
        };
    } catch (error) {
        console.error('Неудачная попытка при удалении ресторана', error);

        return {
            success: false,
            message: 'Неудачная попытка при удалении ресторана',
        };
    }
}
