'use server';

import { db } from '@/db/db';
import { restaurant } from '@/db/schema';
import { desc } from 'drizzle-orm';

export async function getRestaurants() {
    const data = await db.query.restaurant.findMany({
        columns: {
            id: true,
            name: true,
            slug: true,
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

    return data.map((restaurant) => {
        const ratings = restaurant.reviews.map((review) => review.rating);

        const averageRating =
            ratings.length > 0
                ? ratings.reduce((total, rating) => total + rating, 0) / ratings.length
                : 0;

        return {
            id: restaurant.id,
            name: restaurant.name,
            image: restaurant.image,
            slug: restaurant.slug,
            cuisine: restaurant.cuisine,
            rating: Number(averageRating.toFixed(1)),
            deliveryTime: restaurant.deliveryTime,
            deliveryFee: restaurant.deliveryFee,
            location: `${restaurant.street}, ${restaurant.city}`,
            isOpen: restaurant.isOpen,
        };
    });
}
