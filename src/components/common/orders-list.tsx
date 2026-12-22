'use client';

import { useState, useTransition } from 'react';
import { type UserOrder } from '@/types/user-orders';
import { getUserOrders } from '@/server-actions/orders/get-user-orders';
import { FiBox, FiCheckCircle, FiClock, FiTruck } from 'react-icons/fi';

type OrdersListProps = {
    initialOrders: UserOrder[];
    initialHasMore: boolean;
};

const orderStatusLabels = {
    pending: 'Ожидает подтверждения',
    preparing: 'Готовится',
    'out-for-delivery': 'В пути',
    delivered: 'Доставлен',
    cancelled: 'Отменён',
} as const;

export function OrdersList({ initialOrders, initialHasMore }: OrdersListProps) {
    const [orders, setOrders] = useState<UserOrder[]>(initialOrders);
    const [hasMore, setHasMore] = useState(initialHasMore);
    const [isPending, startTransition] = useTransition();

    const handleLoadMore = () => {
        startTransition(async () => {
            const result = await getUserOrders(orders.length);

            if (result.success) {
                setOrders((prev) => [...prev, ...result.orders]);
                setHasMore(result.hasMore);
            }
        });
    };

    return (
        <div className="space-y-5">
            {orders.map((order) => (
                <div
                    key={order.id}
                    className="overflow-hidden rounded-xl border border-border bg-white"
                >
                    <div className="flex flex-col gap-3 bg-background border-b border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <FiBox size={70} />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-text">Заказ №{order.id}</p>
                                <p className="text-xs text-muted">
                                    Дата оформления{' '}
                                    {typeof order.orderDate === 'string'
                                        ? order.orderDate
                                        : order.orderDate.toLocaleDateString('ru-RU')}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            {order.status === 'delivered' && (
                                <FiCheckCircle className="text-success" size={15} />
                            )}

                            {order.status === 'out-for-delivery' && (
                                <FiTruck className="text-primary" size={15} />
                            )}

                            {order.status === 'preparing' && (
                                <FiClock className="text-accent" size={15} />
                            )}

                            <span
                                className={`text-sm font-semibold ${
                                    order.status === 'delivered'
                                        ? 'text-success'
                                        : order.status === 'out-for-delivery'
                                        ? 'text-primary'
                                        : 'text-accent'
                                }`}
                            >
                                {orderStatusLabels[order.status]}
                            </span>
                        </div>
                    </div>
                    <div className="grid gap-6 p-5 md:grid-cols-[1fr_1fr_1.2fr]">
                        <div>
                            <h3 className="mb-3 text-sm font-semibold text-text">Элементы</h3>
                            <div className="space-y-3">
                                {order.items.map((item, index) => (
                                    <div key={index} className="flex items-center gap-3">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-background">
                                            <FiBox size={14} className="text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-text">
                                                {item.product.name}
                                            </p>
                                            <p className="text-xs text-muted">
                                                Количество: {item.quantity}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="mb-3 text-sm font-semibold text-text">Адрес доставки</h3>
                            <div className="text-sm leading-6 text-muted">
                                <p className="font-medium text-text">
                                    {order.address.firstName} {order.address.lastName}
                                </p>
                                <p>
                                    {order.address.street}, {order.address.city}
                                </p>
                            </div>
                        </div>
                        <div>
                            <h3 className="mb-3 text-sm font-semibold text-text">Детали заказа</h3>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between gap-4">
                                    <span className="text-muted">Итого</span>
                                    <span className="font-semibold text-text text-right">
                                        {Number(order.total).toLocaleString('ru-RU', {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        })}{' '}
                                        ₽
                                    </span>
                                </div>
                                <div className="flex justify-between gap-4">
                                    <span className="text-muted">Способ оплаты</span>
                                    <span className="font-semibold text-text text-right">
                                        {order.paymentType}
                                    </span>
                                </div>
                                <div className="flex justify-between gap-4">
                                    <span className="text-muted">Статус</span>
                                    <span
                                        className={
                                            order.isPaid
                                                ? 'font-medium text-success text-right'
                                                : 'font-medium text-accent text-right'
                                        }
                                    >
                                        {order.isPaid ? 'Оплачено' : 'Ожидает оплаты'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-border px-5 py-4">
                        <p className="text-sm text-muted">
                            {order.items.length} {order.items.length === 1 ? 'товар' : 'товаров'} в
                            этом заказе
                        </p>
                    </div>
                </div>
            ))}

            {hasMore && (
                <div className="flex justify-center pt-4">
                    <button
                        type="button"
                        onClick={handleLoadMore}
                        disabled={isPending}
                        className="rounded-lg bg-primary hover:bg-primary-hover px-6 py-3 text-sm font-medium text-white disabled:opacity-50"
                    >
                        {isPending ? 'Загрузка...' : 'Показать ещё'}
                    </button>
                </div>
            )}
        </div>
    );
}
