'use server';

import { z } from 'zod';
import { getCurrentUser } from '../auth/get-current-user';
import { db } from '@/db/db';
import { eq } from 'drizzle-orm';
import { restaurant, review } from '@/db/schema';

const createReviewSchema = z.object({
    restaurantId: z.string().min(1, 'Указание ресторана является обязательным'),
    rating: z.coerce
        .number()
        .int()
        .min(1, 'Рейтинг должен быть не менее 1')
        .max(5, 'Рейтинг должен быть не более 5'),
    comment: z.string().trim().max(1000, 'Отзыв не может содержать более 1000 символов').optional(),
});

export async function createReview(restaurantId: string, rating: number, comment?: string) {
    try {
        const currentUser = await getCurrentUser();
        if (!currentUser) {
            return {
                success: false,
                error: 'Для создания отзыва пользователь должен быть авторизован!',
            };
        }

        const data = createReviewSchema.parse({
            restaurantId,
            rating,
            comment,
        });

        const existingRestaurant = await db.query.restaurant.findFirst({
            where: eq(restaurant.id, restaurantId),
            columns: {
                id: true,
            },
        });

        if (!existingRestaurant) {
            return {
                success: false,
                error: 'Ресторан не найден!',
            };
        }

        const [newReview] = await db
            .insert(review)
            .values({
                id: crypto.randomUUID(),
                userId: currentUser.id,
                restaurantId: data.restaurantId,
                rating: data.rating,
                comment: data.comment || null,
            })
            .returning();

        return {
            success: true,
            review: newReview,
        };
    } catch (error) {
        if (error instanceof z.ZodError) {
            return {
                success: false,
                error: error.issues[0]?.message ?? 'Некорректные данные!',
            };
        }

        console.error('Неудачная попытка при создании отзыва', error);

        return {
            success: false,
            error: 'Неудачная попытка при создании отзыва',
        };
    }
}
