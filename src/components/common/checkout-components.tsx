'use client';

import Image from 'next/image';
import { Container } from '@/components/layouts/container';
import { FaMapMarkedAlt, FaMinus, FaMoneyBillWave, FaPlus, FaTrash } from 'react-icons/fa';
import { useCartStore } from '@/store/cart-store';
import { getUserAddress } from '@/server-actions/checkout/get-user-address';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { placeOrder } from '@/server-actions/checkout/place-order';
import { getDeliveryFeeByRestaurantId } from '@/server-actions/restaurants/get-delivery-fee-by-restaurant-id';

interface CheckoutComponentsProps {
    address: Awaited<ReturnType<typeof getUserAddress>>['address'];
}

export function CheckoutComponents({ address }: CheckoutComponentsProps) {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [deliveryFee, setDeliveryFee] = useState(0);
    const [isDeliveryFeeLoading, setIsDeliveryFeeLoading] = useState(false);
    const cartItems = useCartStore((state) => state.items);
    const getSubtotal = useCartStore((state) => state.getSubtotal);
    const removeFromCart = useCartStore((state) => state.removeFromCart);
    const updateQuantity = useCartStore((state) => state.updateQuantity);
    const clearCart = useCartStore((state) => state.clearCart);

    const restaurantId = useCartStore((state) => state.items[0]?.restaurantId ?? null);

    useEffect(() => {
        if (!restaurantId) return;

        let isActive = true;

        const fetchDeliveryFee = async () => {
            setIsDeliveryFeeLoading(true);

            try {
                const result = await getDeliveryFeeByRestaurantId(restaurantId);

                if (!isActive) return;

                if (result.success) {
                    setDeliveryFee(Number(result.deliveryFee));
                } else {
                    toast.error('Не удалось получить стоимость доставки!');
                }
            } catch {
                if (isActive) {
                    toast.error('Не удалось получить стоимость доставки!');
                }
            } finally {
                if (isActive) {
                    setIsDeliveryFeeLoading(false);
                }
            }
        };

        fetchDeliveryFee();

        return () => {
            isActive = false;
        };
    }, [restaurantId]);

    const subtotal = getSubtotal();

    const total = subtotal + deliveryFee;
    const totalContent = isDeliveryFeeLoading ? (
        <span className="inline-block h-6 w-24 animate-pulse rounded bg-gray-200" />
    ) : (
        <>
            {total.toLocaleString('ru-RU', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            })}{' '}
            ₽
        </>
    );

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (cartItems.length === 0) {
            toast.error('Ваша корзина пустая!');
            return;
        }

        setIsSubmitting(true);

        try {
            const formData = new FormData(e.currentTarget);

            const result = await placeOrder(
                formData,
                cartItems.map((item) => ({
                    id: item.id,
                    quantity: item.quantity,
                }))
            );

            if (!result.success) {
                toast.error(result.error as string);
                return;
            }

            clearCart();
            toast.success('Ваш заказ успешно оформлен!');
            router.push('/orders');
        } catch (error) {
            console.error('Неуачная попытка при оформлении заказа!', error);
            toast.error('Что-то пошло не так! Попробуйте снова!');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Container className="min-h-screen pb-16">
            <form
                className="mx-auto mt-8 grid grid-cols-1 gap-6 md:px-16 lg:grid-cols-[1fr_380px]"
                onSubmit={handleSubmit}
            >
                <div className="space-y-6">
                    <div className="rounded-xl border border-border bg-white">
                        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF1E8] text-primary">
                                <FaMapMarkedAlt size={16} />
                            </div>
                            <div>
                                <h2 className="font-semibold text-text">Информация о доставке</h2>
                                <p className="text-xs text-muted">Куда доставить ваш заказ?</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="firstName"
                                    className="text-sm font-medium text-text"
                                >
                                    Имя
                                </label>
                                <input
                                    defaultValue={address?.firstName ?? ''}
                                    name="firstName"
                                    id="firstName"
                                    type="text"
                                    placeholder="Иван"
                                    className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                                />
                            </div>
                            <div>
                                <label htmlFor="lastName" className="text-sm font-medium text-text">
                                    Фамилия
                                </label>
                                <input
                                    defaultValue={address?.lastName ?? ''}
                                    name="lastName"
                                    id="lastName"
                                    type="text"
                                    placeholder="Иванов"
                                    className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label htmlFor="phone" className="text-sm font-medium text-text">
                                    Номер телефона
                                </label>
                                <input
                                    defaultValue={address?.phone ?? ''}
                                    name="phone"
                                    id="phone"
                                    type="tel"
                                    placeholder="+7 (999) 999-99-99"
                                    className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label htmlFor="street" className="text-sm font-medium text-text">
                                    Улица, дом
                                </label>
                                <input
                                    defaultValue={address?.street ?? ''}
                                    name="street"
                                    id="street"
                                    type="text"
                                    placeholder="улица Тверская, дом 15"
                                    className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label htmlFor="city" className="text-sm font-medium text-text">
                                    Город
                                </label>
                                <input
                                    defaultValue={address?.city ?? ''}
                                    name="city"
                                    id="city"
                                    type="text"
                                    placeholder="Москва"
                                    className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label htmlFor="notes" className="text-sm font-medium text-text">
                                    Комментарий к доставке{' '}
                                    <span className="font-normal text-muted">(Необязательно)</span>
                                </label>
                                <textarea
                                    name="notes"
                                    id="notes"
                                    rows={3}
                                    placeholder="Укажите дополнительные пожелания для курьера"
                                    className="mt-2 w-full resize-none rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="rounded-xl border border-border bg-white">
                        <div className="border-b border-border px-5 py-4">
                            <h2 className="font-semibold text-text">Ваш заказ</h2>
                            <p className="mt-1 text-xs text-muted">
                                {cartItems.length} товаров в Вашем заказе
                            </p>
                        </div>
                        <div className="divide-y divide-border">
                            {cartItems.map((item) => (
                                <div key={item.id} className="flex gap-4 p-5">
                                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-background">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            className="object-cover"
                                            fill
                                        />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <h3 className="truncate font-medium text-text">
                                            {item.name}
                                        </h3>
                                        <div className="mt-3 flex items-center gap-2">
                                            <button
                                                type="button"
                                                className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-muted transition hover:border-primary hover:text-primary"
                                                aria-label="Уменьшить количество"
                                                onClick={() =>
                                                    updateQuantity(item.id, item.quantity - 1)
                                                }
                                            >
                                                <FaMinus size={10} />
                                            </button>
                                            <span className="w-5 text-center text-sm font-medium text-text">
                                                {item.quantity}
                                            </span>
                                            <button
                                                type="button"
                                                className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-muted transition hover:border-primary hover:text-primary"
                                                aria-label="Увеличить количество"
                                                onClick={() =>
                                                    updateQuantity(item.id, item.quantity + 1)
                                                }
                                            >
                                                <FaPlus size={10} />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end justify-between">
                                        <button
                                            type="button"
                                            className="text-muted transition hover:text-error"
                                            aria-label={`Удалить ${item.name}`}
                                            onClick={() => removeFromCart(item.id)}
                                        >
                                            <FaTrash size={13} />
                                        </button>
                                        <p className="font-semibold text-text">
                                            {(item.price * item.quantity).toLocaleString('ru-RU', {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2,
                                            })}{' '}
                                            ₽
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="sticky top-6 rounded-xl border border-border bg-white max-h-max">
                    <div className="border-b border-border px-5 py-4">
                        <h2 className="font-semibold text-text">Итоги заказа</h2>
                    </div>
                    <div className="space-y-4 p-5">
                        <div className="flex justify-between text-sm text-muted">
                            <span>Сумма заказа</span>
                            <span>
                                {subtotal.toLocaleString('ru-RU', {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                })}{' '}
                                ₽
                            </span>
                        </div>
                        <div className="flex justify-between text-sm text-muted">
                            <span>Стоимость доставки</span>
                            <span>
                                {isDeliveryFeeLoading ? (
                                    <span className="inline-block h-4 w-16 animate-pulse rounded bg-gray-100" />
                                ) : (
                                    `${deliveryFee.toLocaleString('ru-RU', {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    })} ₽`
                                )}
                            </span>
                        </div>
                        <div className="border-t border-border" />
                        <div className="flex items-center justify-between">
                            <span className="font-semibold text-text">Итого</span>
                            <span className="text-xl font-bold text-primary">{totalContent}</span>
                        </div>
                        <div className="rounded-lg bg-background p-3">
                            <div className="flex items-start gap-2">
                                <FaMoneyBillWave
                                    size={15}
                                    className="mt-0.5 shrink-0 text-primary"
                                />
                                <p className="text-xs leading-relaxed text-muted">
                                    Вы оплатите{' '}
                                    <span className="font-semibold text-text">{totalContent}</span>{' '}
                                    наличными при получении заказа
                                </p>
                            </div>
                        </div>
                        <button
                            type="submit"
                            disabled={isSubmitting || isDeliveryFeeLoading}
                            className="w-full rounded-lg bg-primary py-3 text-sm font-semibold text-white transition hover:bg-primary-hover"
                        >
                            Оформить заказ
                        </button>
                    </div>
                </div>
            </form>
        </Container>
    );
}
