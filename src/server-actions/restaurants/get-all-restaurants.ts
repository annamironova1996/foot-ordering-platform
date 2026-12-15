import { db } from '@/db/db';
import { requireAdmin } from '../auth/require-admin';
import { restaurant } from '@/db/schema';
import { desc } from 'drizzle-orm';

export async function getAllRestaurants() {
    try {
        await requireAdmin();
        const data = await db.query.restaurant.findMany({
            columns: {
                id: true,
                name: true,
                slug: true,
                description: true,
                cuisine: true,
                image: true,
                deliveryFee: true,
                deliveryTime: true,
                street: true,
                city: true,
                isOpen: true,
            },
            with: {
                reviews: {
                    columns: {
                        rating: true,
                    },
                },
            },
            orderBy: desc(restaurant.createdAt),
        });

        const forattedRestaurants = data.map((restaurant) => {
            const ratings = restaurant.reviews.map((review) => review.rating);
            const averageRating =
                ratings.length > 0
                    ? ratings.reduce((total, rating) => total + rating, 0) / ratings.length
                    : 0;

            return {
                id: restaurant.id,
                name: restaurant.name,
                image: restaurant.image,
                cuisine: restaurant.cuisine,
                rating: Number(averageRating.toFixed(1)),
                deliveryTime: restaurant.deliveryTime,
                deliveryFee: restaurant.deliveryFee,
                location: `${restaurant.street}, ${restaurant.city}`,
                isOpen: restaurant.isOpen,
            };
        });

        return {
            success: true,
            restaurants: forattedRestaurants,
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
