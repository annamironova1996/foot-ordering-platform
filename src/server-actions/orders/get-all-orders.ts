'use server';

import { db } from '@/db/db';
import { requireAdmin } from '../auth/require-admin';
import { desc } from 'drizzle-orm';
import { order } from '@/db/schema';

export async function getAllOrders() {
    try {
        await requireAdmin();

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
        };
    } catch (error) {
        console.error('Неудачная попытка при получении всех заказов:', error);

        return {
            success: false,
            orders: [],
            error: 'Неудачная попытка при получении всех заказов',
        };
    }
}
