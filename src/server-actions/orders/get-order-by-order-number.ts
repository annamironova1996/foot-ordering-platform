'use server';

import { db } from '@/db/db';
import { requireAdmin } from '../auth/require-admin';
import { eq } from 'drizzle-orm';
import { order, paymentStatusEnum } from '@/db/schema';

export async function getOrderByOrderNumber(orderNumber: string) {
    try {
        await requireAdmin();

        const orderData = await db.query.order.findFirst({
            where: eq(order.orderNumber, orderNumber),
            with: {
                user: {
                    columns: {
                        name: true,
                        email: true,
                    },
                },
                orderItems: {
                    columns: {
                        id: true,
                        price: true,
                        quantity: true,
                    },
                    with: {
                        menuItem: {
                            columns: {
                                image: true,
                                category: true,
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
        });

        if (!orderData) {
            return {
                success: false,
                order: null,
                error: 'Заказ не найден!',
            };
        }

        const formattedOrder = {
            id: orderData.id,
            orderNumber: orderData.orderNumber,
            customer: {
                name: orderData.user.name,
                email: orderData.user.email,
                phone: orderData.phone,
            },
            address: {
                firstName: orderData.firstName,
                lastName: orderData.lastName,
                street: orderData.street,
                city: orderData.city,
            },
            items: orderData.orderItems.map((item) => ({
                id: item.id,
                name: item.menuItem.name,
                category: item.menuItem.category,
                image: item.menuItem.image,
                price: Number(item.price),
                quantity: item.quantity,
            })),
            paymentMethod: orderData.paymentMethod,
            paymentStatus: orderData.paymentStatus === 'paid' ? 'paid' : 'pending',
            orderStatus: orderData.status,
            orderDate: orderData.createdAt.toLocaleDateString('ru-RU', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
            }),
            subtotal: Number(orderData.subtotal),
            deliveryFee: Number(orderData.deliveryFee),
            tax: Number(orderData.tax),
            total: Number(orderData.total),
        };

        return {
            succes: true,
            order: formattedOrder,
        };
    } catch (error) {
        console.error('Неудачная поптыка при получении заказа:', error);

        return {
            success: false,
            order: null,
            error: 'Неудачная попытка при получении заказа',
        };
    }
}
