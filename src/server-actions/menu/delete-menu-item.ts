'use server';

import { db } from '@/db/db';
import { requireAdmin } from '../auth/require-admin';
import { eq } from 'drizzle-orm';
import { menuItem } from '@/db/schema';
import { deleteFromCloudinary } from '@/services/upload-to-cloudinary';

export async function deleteMenuItem(id: string) {
    await requireAdmin();

    try {
        const existingMenuItem = await db.query.menuItem.findFirst({
            where: eq(menuItem.id, id),
            columns: {
                id: true,
                imagePublicId: true,
            },
        });

        if (!existingMenuItem) {
            return {
                success: false,
                error: 'Блюдо не найдено!',
            };
        }

        await deleteFromCloudinary(existingMenuItem.imagePublicId);

        await db.delete(menuItem).where(eq(menuItem.id, id));

        return {
            success: true,
            message: 'Блюдо успешно удалено!',
        };
    } catch (error) {
        console.error('Неудачная попытка при удалении блюда', error);

        return {
            success: false,
            message: 'Неудачная попытка при удалении блюда',
        };
    }
}
