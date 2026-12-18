'use server';

import z from 'zod';
import { requireAdmin } from '../auth/require-admin';
import { db } from '@/db/db';
import { eq } from 'drizzle-orm';
import { order } from '@/db/schema';

const updateOrderStatusSchema = z.object({
    orderNumber: z.string().min(1, 'Номер заказа является обязательным!'),
    status: z.enum(['pending', 'preparing', 'out-for-delivery', 'delivered']),
});

export async function updateOrderStatus(orderNumber: string, status: string) {
    try {
        await requireAdmin();

        const validateData = updateOrderStatusSchema.safeParse({
            orderNumber,
            status,
        });

        if (!validateData.success) {
            return {
                success: false,
                error: 'Некорректные данные!',
            };
        }
        const existingOrder = await db.query.order.findFirst({
            where: eq(order.orderNumber, validateData.data.orderNumber),
            columns: {
                id: true,
            },
        });

        if (!existingOrder) {
            return {
                success: false,
                error: 'Заказ не найден!',
            };
        }

        await db
            .update(order)
            .set({
                status: validateData.data.status,
            })
            .where(eq(order.orderNumber, validateData.data.orderNumber));

        return {
            success: true,
            message: 'Статус заказа успешно обновлен!',
        };
    } catch (error) {
        console.error('Неудачная попытка при обновлении статуса заказа:', error);

        return {
            success: false,
            error: 'Неудачная попытка при обновлении статуса заказа',
        };
    }
}
