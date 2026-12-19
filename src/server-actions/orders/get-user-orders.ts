'use server';

import { db } from '@/db/db';
import { getCurrentUser } from '../auth/get-current-user';
import { desc, eq } from 'drizzle-orm';
import { order } from '@/db/schema';

export async function getUserOrders() {
    try {
        const currentUser = await getCurrentUser();

        if (!currentUser) {
            return {
                success: false,
                orders: [],
                error: 'Для того, чтобы отобразить заказы, пользователь должен быть авторизован!',
            };
        }

        const orders = await db.query.order.findMany({
            where: eq(order.userId, currentUser.id),
            with: {
                orderItems: {
                    with: {
                        menuItem: {
                            columns: {
                                name: true,
                            },
                        },
                    },
                },
            },
            orderBy: [desc(order.createdAt)],
        });

        const formattedOrders = orders.map((order) => ({
            id: order.orderNumber,
            orderDate: order.createdAt.toLocaleDateString('ru-RU', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
            }),

            status: order.status,
            items: order.orderItems.map((item) => ({
                product: {
                    name: item.menuItem.name,
                },
                quantity: item.quantity,
            })),
            address: {
                firstName: order.firstName,
                lastName: order.lastName,
                street: order.street,
                city: order.city,
            },
            total: order.total,
            paymentType: order.paymentMethod,
            isPaid: order.paymentStatus === 'paid',
        }));

        return {
            success: true,
            orders: formattedOrders,
        };
    } catch (error) {
        console.error('Неудачная попытка при получении заказов', error);

        return {
            success: false,
            orders: [],
            error: 'Неудачная попытка при получении заказов',
        };
    }
}
