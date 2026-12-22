'use server';

import { db } from '@/db/db';
import { getCurrentUser } from '../auth/get-current-user';
import { desc, eq } from 'drizzle-orm';
import { order } from '@/db/schema';
import { PAGE_SIZE_SHOP } from '@/constants/pagination';
import { GetUserOrdersResult } from '@/types/user-orders';

export async function getUserOrders(offset = 0): Promise<GetUserOrdersResult> {
    try {
        const currentUser = await getCurrentUser();

        if (!currentUser) {
            return {
                success: false,
                orders: [],
                hasMore: false,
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
            limit: PAGE_SIZE_SHOP + 1,
            offset,
        });

        const hasMore = orders.length > PAGE_SIZE_SHOP;
        const visibleOrders = orders.slice(0, PAGE_SIZE_SHOP);

        const formattedOrders = visibleOrders.map((order) => ({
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
            hasMore,
        };
    } catch (error) {
        console.error('Неудачная попытка при получении заказов', error);

        return {
            success: false,
            orders: [],
            hasMore: false,
            error: 'Неудачная попытка при получении заказов',
        };
    }
}
