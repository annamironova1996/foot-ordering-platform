'use server';

import { db } from '@/db/db';
import { restaurant } from '@/db/schema';
import { count, desc } from 'drizzle-orm';
import { PAGE_SIZE_ADMIN, PAGE_SIZE_SHOP } from '@/constants/pagination';
import { RestaurantsSource } from '@/types/restaurant';


export async function getRestaurants(page: number = 1, source: RestaurantsSource = 'admin') {
    const pageSize = source === 'admin' ? PAGE_SIZE_ADMIN : PAGE_SIZE_SHOP;

    const totalResult = await db.select({ count: count() }).from(restaurant);

    const totalItems = totalResult[0].count;
    const totalPages = Math.ceil(totalItems / pageSize);

    const currentPage = Math.min(
        Math.max(1, Number.isInteger(page) ? page : 1),
        Math.max(1, totalPages)
    );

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
        limit: pageSize,
        offset: (currentPage - 1) * pageSize,
    });

    const formattedRestaurants = data.map((restaurant) => {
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

    return {
        restaurants: formattedRestaurants,
        pagination: {
            currentPage,
            totalPages,
            totalItems,
            pageSize: pageSize,
        },
    };
}
