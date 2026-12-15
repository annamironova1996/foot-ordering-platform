import { db } from '@/db/db';
import { menuItem, restaurant } from '@/db/schema';
import { requireAdmin } from '@/server-actions/auth/require-admin';
import { generateSlug } from '@/services/generate-slug';
import { CloudinaryUploadResult, uploadToCloudinary } from '@/services/upload-to-cloudinary';
import { eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const createMenuItemSchema = z.object({
    restaurantId: z.string().min(1, 'Ресторан является обязательным полем!'),
    name: z.string().min(1, 'Наименование блюда обязательным полем!'),
    description: z.string().min(1, 'Описание блюда является обязательным полем!'),
    category: z.string().min(1, 'Категория блюда является обязательным полем!'),
    price: z.coerce.number().min(0, 'Стоимость блюда не может быть отрицательным числом!'),
    available: z.string().transform((value) => value === 'true'),
    topDish: z.string().transform((value) => value === 'true'),
});

export async function POST(request: Request) {
    await requireAdmin();

    try {
        const formData = await request.formData();

        const image = formData.get('image');

        if (!(image instanceof File)) {
            return NextResponse.json(
                {
                    success: false,
                    error: 'Изображение блюда является обязательным полем!',
                },
                {
                    status: 400,
                }
            );
        }

        const getString = (value: FormDataEntryValue | null) =>
            typeof value === 'string' ? value : '';

        const data = createMenuItemSchema.parse({
            restaurantId: getString(formData.get('restaurantId')),
            name: getString(formData.get('name')),
            description: getString(formData.get('description')),
            category: getString(formData.get('category')),
            price: getString(formData.get('price')),
            available: getString(formData.get('available') || 'true'),
            topDish: getString(formData.get('topDish') || 'false'),
        });

        const existingRestaurant = await db.query.restaurant.findFirst({
            where: eq(restaurant.id, data.restaurantId),
            columns: {
                id: true,
            },
        });

        if (!existingRestaurant) {
            return NextResponse.json(
                {
                    success: false,
                    error: 'Ресторан не найден',
                },
                {
                    status: 404,
                }
            );
        }

        /* Генерация slug изображения */
        const slug = generateSlug(data.name);

        const existingMenuItem = await db.query.menuItem.findFirst({
            where: eq(menuItem.slug, slug),
            columns: {
                id: true,
            },
        });

        if (existingMenuItem) {
            return NextResponse.json(
                {
                    success: false,
                    error: 'Блюдо с таким наименованием уже существует!',
                },
                {
                    status: 409,
                }
            );
        }

        /* Загрузка изображения в облако (cloudinary) */
        const imageData: CloudinaryUploadResult = await uploadToCloudinary(image);

        /* Сохранение ресторана в БД */
        const [newMenuItem] = await db
            .insert(menuItem)
            .values({
                id: crypto.randomUUID(),
                restaurantId: data.restaurantId,
                name: data.name,
                description: data.description,
                category: data.category,
                price: data.price.toFixed(2),
                image: imageData.secure_url,
                imagePublicId: imageData.public_id,
                slug,
                available: data.available,
                topDish: data.topDish,
            })
            .returning();

        return NextResponse.json({ succes: true, menuItem: newMenuItem }, { status: 201 });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { success: false, error: error.issues[0]?.message ?? 'Некорректные данные' },
                { status: 400 }
            );
        }

        console.error('Ошибка при создании блюда', error);

        return NextResponse.json(
            {
                success: false,
                error: 'Неудачная попытка при создании блюда',
            },
            { status: 500 }
        );
    }
}
