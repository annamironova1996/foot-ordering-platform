import { requireAdmin } from '@/server-actions/auth/require-admin';
import { generateSlug } from '@/services/generate-slug';
import { CloudinaryUploadResult, uploadToCloudinary } from '@/services/upload-to-cloudinary';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/db/db';
import { restaurant } from '@/db/schema';

const createRestaurantSchema = z.object({
    name: z.string().min(1, 'Название ресторана является обязательным полем!'),
    description: z.string().min(1, 'Описание ресторана является обязательным полем!'),
    cuisine: z.string().min(1, 'Тип кухни ресторана является обязательным полем!'),
    deliveryFee: z.coerce.number().min(0, 'Стоимость доставки не может быть отрицательным числом!'),
    deliveryTime: z.string().min(1, 'Время доставки является обязательным полем!'),
    street: z.string().min(1, 'Улица и номер дома является обязательным полем!'),
    city: z.string().min(1, 'Город является обязательным полем!'),
    isOpen: z.coerce.boolean(),
});

export async function POST(request: Request) {
    try {
        await requireAdmin();

        const formData = await request.formData();

        const image = formData.get('image');

        if (!(image instanceof File)) {
            return NextResponse.json(
                {
                    success: false,
                    error: 'Изображение ресторана является обязательным полем!',
                },
                { status: 400 }
            );
        }

        const data = createRestaurantSchema.parse({
            name: formData.get('name'),
            description: formData.get('description'),
            cuisine: formData.get('cuisine'),
            deliveryFee: formData.get('deliveryFee'),
            deliveryTime: formData.get('deliveryTime'),
            street: formData.get('street'),
            city: formData.get('city'),
            isOpen: formData.get('isOpen'),
        });

        /* Загрузка изображения в облако (cloudinary) */
        const imageData: CloudinaryUploadResult = await uploadToCloudinary(image);

        /* Генерация slug изображения */
        const slug = generateSlug(data.name);

        /* Сохранение ресторана в БД */
        const [newRestaurant] = await db
            .insert(restaurant)
            .values({
                id: crypto.randomUUID(),
                name: data.name,
                slug,
                description: data.description,
                cuisine: data.cuisine,
                image: imageData.secure_url,
                imagePublicId: imageData.public_id,
                deliveryFee: data.deliveryFee,
                deliveryTime: data.deliveryTime,
                street: data.street,
                city: data.city,
                isOpen: data.isOpen,
            })
            .returning();

        return NextResponse.json({ succes: true, restaurant: newRestaurant }, { status: 201 });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { success: false, error: error.issues[0]?.message ?? 'Некорректные данные' },
                { status: 400 }
            );
        }

        console.error('Ошибка при создании ресторана', error);

        return NextResponse.json(
            {
                success: false,
                error: 'Неудачная попытка при создании ресторана',
            },
            { status: 500 }
        );
    }
}
