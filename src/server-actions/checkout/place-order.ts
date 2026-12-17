'use server';

import z from 'zod';
import { getCurrentUser } from '../auth/get-current-user';
import { db } from '@/db/db';
import { and, eq, inArray } from 'drizzle-orm';
import { address, menuItem, order, orderItem, restaurant } from '@/db/schema';
import { generateOrderNumber } from '@/services/generate-order-number';

const checkoutSchema = z.object({
    firstName: z.string().trim().min(1, 'Имя является обязательным полем!'),
    lastName: z.string().trim().min(1, 'Фамилия является обязательным полем!'),
    phone: z.string().trim().min(1, 'Телефон является обязательным полем!'),
    street: z.string().trim().min(1, 'Название улицы и номер дома является обязательным полем!'),
    city: z.string().trim().min(1, 'Город является обязательным полем!'),
    notes: z.string().trim().optional(),
});

const cartItemSchema = z.object({
    id: z.string().min(1),
    quantity: z.number().int().positive(),
});

const cartSchema = z.array(cartItemSchema).min(1, 'Твоя корзина пустая!');

type CartItemInput = z.infer<typeof cartItemSchema>;

export async function placeOrder(formData: FormData, cartItems: CartItemInput[]) {
    try {
        const currentUser = await getCurrentUser();

        if (!currentUser) {
            return {
                success: false,
                error: 'Для того, чтобы оформить заказ, пользователь должен быть авторизован!',
            };
        }

        const checkoutResult = checkoutSchema.safeParse({
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            phone: formData.get('phone'),
            street: formData.get('street'),
            city: formData.get('city'),
            notes: formData.get('notes') || undefined,
        });

        if (!checkoutResult.success) {
            return {
                success: false,
                error: checkoutResult.error.issues[0].message,
            };
        }

        const { firstName, lastName, phone, street, city, notes } = checkoutResult.data;

        const cartResult = cartSchema.safeParse(cartItems);

        if (!cartResult.success) {
            return {
                success: false,
                error: cartResult.error.issues[0].message,
            };
        }

        const validCartItems = cartResult.data;

        const menuItemsIds = validCartItems.map((item) => item.id);

        const menuItems = await db.query.menuItem.findMany({
            where: and(inArray(menuItem.id, menuItemsIds), eq(menuItem.available, true)),
            columns: {
                id: true,
                restaurantId: true,
                price: true,
            },
        });

        if (menuItems.length !== validCartItems.length) {
            return {
                success: false,
                error: 'Некоторые блюда из Вашей корзины недоступны!',
            };
        }

        const restaurantIds = [...new Set(menuItems.map((item) => item.restaurantId))];

        if (restaurantIds.length !== 1) {
            return {
                success: false,
                error: 'Вы можете оформлять заказ только из одного ресторана за раз',
            };
        }

        const restaurantId = restaurantIds[0];

        const restaurantData = await db.query.restaurant.findFirst({
            where: eq(restaurant.id, restaurantId),
            columns: {
                deliveryFee: true,
            },
        });

        if (!restaurantData) {
            return {
                success: false,
                error: 'Ресторан не найден!',
            };
        }

        const deliveryFee = Number(restaurantData.deliveryFee);

        let subTotal = 0;

        const itemsToCreate = validCartItems.map((cartItem) => {
            const menuItemData = menuItems.find((item) => item.id === cartItem.id);

            if (!menuItemData) {
                throw new Error('Блюдо не найдено!');
            }

            const price = Number(menuItemData.price);

            subTotal += price * cartItem.quantity;

            return {
                menuItemId: menuItemData.id,
                price: price.toFixed(2),
                quantity: cartItem.quantity,
            };
        });

        const tax = Number((subTotal * 0.22).toFixed(2));

        const total = Number((subTotal + deliveryFee + tax).toFixed(2));

        /* Создать/обновить адрес + создат заказ */
        const newOrder = await db.transaction(async (tx) => {
            const existingAddress = await tx.query.address.findFirst({
                where: eq(address.userId, currentUser.id),
                columns: {
                    id: true,
                },
            });

            let addressId: string;

            if (existingAddress) {
                await tx
                    .update(address)
                    .set({
                        firstName,
                        lastName,
                        phone,
                        street,
                        city,
                    })
                    .where(eq(address.id, existingAddress.id));

                addressId = existingAddress.id;
            } else {
                addressId = crypto.randomUUID();

                await tx.insert(address).values({
                    id: addressId,
                    userId: currentUser.id,
                    firstName,
                    lastName,
                    phone,
                    street,
                    city,
                });
            }

            const orderNumber = generateOrderNumber();

            const [createdOrder] = await tx
                .insert(order)
                .values({
                    id: crypto.randomUUID(),
                    orderNumber,
                    userId: currentUser.id,
                    addressId,
                    firstName,
                    lastName,
                    phone,
                    street,
                    city,
                    deliveryNotes: notes || null,
                    subtotal: subTotal.toFixed(2),
                    deliveryFee: deliveryFee.toFixed(2),
                    tax: tax.toFixed(2),
                    total: total.toFixed(2),
                    paymentMethod: 'Оплата наличными при получении',
                    paymentStatus: 'pending',
                    status: 'pending',
                })
                .returning({
                    id: order.id,
                    orderNumber: order.orderNumber,
                });

            await tx.insert(orderItem).values(
                itemsToCreate.map((item) => ({
                    id: crypto.randomUUID(),
                    orderId: createdOrder.id,
                    menuItemId: item.menuItemId,
                    price: item.price,
                    quantity: item.quantity,
                }))
            );

            return createdOrder;
        });

        return {
            success: true,
            orderId: newOrder.id,
            orderNumber: newOrder.orderNumber,
        };
    } catch (error) {
        console.error('Неудачная попытка при создании заказа:', error);

        return {
            success: false,
            error: 'Неудачная попытка при создании заказа',
        };
    }
}
