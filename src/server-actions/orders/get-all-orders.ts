'use server';

import { db } from '@/db/db';
import { requireAdmin } from '../auth/require-admin';
import { count, desc } from 'drizzle-orm';
import { order } from '@/db/schema';
import { PAGE_SIZE_ADMIN, PAGE_SIZE_SHOP } from '@/constants/pagination';
import { RestaurantsSource } from '@/types/restaurant';

export async function getAllOrders(page: number = 1, source: RestaurantsSource = 'admin') {
    const pageSize = source === 'admin' ? PAGE_SIZE_ADMIN : PAGE_SIZE_SHOP;

    try {
        await requireAdmin();

        const totalResult = await db.select({ count: count() }).from(order);

        const totalItems = totalResult[0].count;

        const totalPages = Math.ceil(totalItems / pageSize);

        const currentPage = Math.min(Math.max(1, page), Math.max(1, totalPages));

        const orders = await db.query.order.findMany({
            with: {
                user: {
                    columns: {
                        name: true,
                        email: true,
                    },
                },
                orderItems: {
                    with: {
                        menuItem: {
                            columns: {
                                name: true,
                            },
                            with: {
                                restaurant: {
                                    columns: {
                                        name: true,
                                    },
                                },
                            },
                        },
                    },
                },
            },
            orderBy: desc(order.createdAt),
            limit: pageSize,
            offset: (currentPage - 1) * pageSize,
        });

        const formattedOrders = orders.map((order) => {
            const restaurant = order.orderItems[0]?.menuItem.restaurant;

            return {
                id: order.orderNumber,
                customer: order.user.name,
                email: order.user.email,
                items: order.orderItems.reduce((total, item) => total + item.quantity, 0),
                restaurant: restaurant.name ?? 'Неизвестный',
                amount: Number(order.total),
                paymentMethod: order.paymentMethod,
                status: order.status,
                orderDate: order.createdAt.toLocaleDateString('ru-RU', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                }),
            };
        });

        return {
            success: true,
            orders: formattedOrders,
            pagination: {
                currentPage,
                totalPages,
                totalItems,
                pageSize: pageSize,
            },
        };
    } catch (error) {
        console.error('Неудачная попытка при получении всех заказов:', error);

        return {
            success: false,
            orders: [],
            pagination: {
                currentPage: 1,
                totalPages: 0,
                totalItems: 0,
                pageSize: pageSize,
            },
            error: 'Неудачная попытка при получении всех заказов',
        };
    }
}
