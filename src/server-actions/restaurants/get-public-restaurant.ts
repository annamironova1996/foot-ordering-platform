'use server';

import { db } from '@/db/db';
import { restaurant, review } from '@/db/schema';
import { desc, eq } from 'drizzle-orm';

export async function getPublicRestaurant(slug: string) {
    try {
        const restaurantData = await db.query.restaurant.findFirst({
            where: eq(restaurant.slug, slug),
            with: {
                reviews: {
                    columns: {
                        id: true,
                        rating: true,
                        comment: true,
                        createdAt: true,
                    },
                    with: {
                        user: {
                            columns: {
                                name: true,
                            },
                        },
                    },
                    orderBy: desc(review.createdAt),
                },
            },
        });

        if (!restaurantData) {
            return {
                success: false,
                restaurant: null,
                message: 'Ресторан не найден!',
            };
        }

        const rating = restaurantData.reviews.map((review) => review.rating);
        const averageRating =
            rating.length > 0
                ? rating.reduce((total, rating) => total + rating, 0) / rating.length
                : 0;

        const fornattedRestaurant = {
            id: restaurantData.id,
            name: restaurantData.name,
            description: restaurantData.description,
            slug: restaurantData.slug,
            cuisine: restaurantData.cuisine,
            image: restaurantData.image,
            deliveryFee: restaurantData.deliveryFee,
            deliveryTime: restaurantData.deliveryTime,
            location: `${restaurantData.street}, ${restaurantData.city}`,
            isOpen: restaurantData.isOpen,
            rating: Number(averageRating.toFixed(1)),
            reviews: restaurantData.reviews,
        };

        return {
            success: true,
            restaurant: fornattedRestaurant,
        };
    } catch (error) {
        console.error('Неудачная попытка при получении ресторана:', error);

        return {
            success: false,
            restaurant: null,
            message: 'Неудачная попытка при получении ресторана',
        };
    }
}
