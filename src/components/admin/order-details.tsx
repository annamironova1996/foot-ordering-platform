import Image from 'next/image';
import Link from 'next/link';
import { OrderStatus } from '@/components/admin/order-status';
import { menuCategories } from '@/constants/menu-categories';
import { statusLabels, statusStyles } from '@/constants/order-status';
import { getOrderByOrderNumber } from '@/server-actions/orders/get-order-by-order-number';

import { FaArrowLeft, FaMapMarkerAlt } from 'react-icons/fa';

type OrderDetailsProps = {
    orderNumber: string;
};

export async function OrderDetails({ orderNumber }: OrderDetailsProps) {
    const result = await getOrderByOrderNumber(orderNumber);

    if (!result.succes || !result.order) {
        return (
            <div className="p-4 sm:p-6 lg:p-8">
                <Link
                    href="/admin/orders"
                    className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-primary"
                >
                    <FaArrowLeft size={13} />
                    Вернуться к заказам
                </Link>
                <div className="mt-6 rounded-xl border border-border bg-card p-6">
                    <h1 className="text-lg font-semibold text-text">Заказ не найден!</h1>
                    <p className="mt-1 text-sm text-muted">
                        {result.error ?? 'Заправшиваемый Вами заказ не найден!'}
                    </p>
                </div>
            </div>
        );
    }

    const order = result.order;

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <div className="mb-6">
                <Link
                    href="/admin/orders"
                    className="mb-4 inline-flex items-center gap-2 text-sm text-muted transition hover:text-primary"
                >
                    <FaArrowLeft size={13} />
                    Вернуться к списку заказов
                </Link>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold text-text">
                            Заказ {order.orderNumber}
                        </h1>

                        <p className="mt-1 text-sm text-muted">
                            Дата оформления заказа {order.orderDate}
                        </p>
                    </div>

                    <span
                        className={`w-fit rounded-full px-4 py-2 text-sm font-medium ${
                            statusStyles[order.orderStatus]
                        }`}
                    >
                        {statusLabels[order.orderStatus]}
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
                <div className="space-y-6">
                    <div className="rounded-xl border border-border bg-card">
                        <div className="border-b border-border px-5 py-4">
                            <h2 className="font-semibold text-text">Состав заказа</h2>
                        </div>

                        <div className="divide-y divide-border">
                            {order.items.map((item) => (
                                <div key={item.id} className="flex flex-wrap sm:flex-nowrap gap-4 p-5">
                                    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-background">
                                        <Image
                                            width={80}
                                            height={80}
                                            src={item.image}
                                            alt={item.name}
                                            className="h-full w-full object-cover"
                                        />
                                    </div>

                                    <div className="flex min-w-0 flex-1 flex-col justify-center">
                                        <p className="truncate font-medium text-text">
                                            {item.name}
                                        </p>

                                        <p className="mt-1 text-sm text-muted">
                                            {
                                                menuCategories.find(
                                                    (menuCategory) =>
                                                        menuCategory.slug === item.category
                                                )?.name
                                            }
                                        </p>

                                        <p className="mt-1 text-sm text-muted">
                                            Количество: {item.quantity}
                                        </p>
                                    </div>

                                    <div className="flex w-full items-start sm:w-max flex-col sm:items-end justify-center">
                                        <p className="font-medium text-text">
                                            {(item.price * item.quantity).toLocaleString('ru-RU', {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2,
                                            })}{' '}
                                            ₽
                                        </p>

                                        <p className="mt-1 text-xs text-muted">
                                            {item.price.toLocaleString('ru-RU', {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2,
                                            })}{' '}
                                            ₽ за шт.
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-xl border border-border bg-card">
                        <div className="border-b border-border px-5 py-4">
                            <h2 className="font-semibold text-text">Информация о клиенте</h2>
                        </div>

                        <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
                            <div>
                                <p className="text-xs font-medium uppercase text-muted">Имя</p>

                                <p className="mt-1 text-sm font-medium text-text">
                                    {order.customer.name}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs font-medium uppercase text-muted">Email</p>

                                <p className="mt-1 break-all text-sm font-medium text-text">
                                    {order.customer.email}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs font-medium uppercase text-muted">Телефон</p>

                                <p className="mt-1 text-sm font-medium text-text">
                                    {order.customer.phone}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-border bg-card">
                        <div className="flex items-center gap-2 border-b border-border px-5 py-4">
                            <FaMapMarkerAlt className="text-primary" />

                            <h2 className="font-semibold text-text">Адрес доставки</h2>
                        </div>

                        <div className="p-5 text-sm text-muted">
                            <p>
                                улица {order.address.street}, г. {order.address.city}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="rounded-xl border border-border bg-card">
                        <div className="border-b border-border px-5 py-4">
                            <h2 className="font-semibold text-text">Итоги заказа</h2>
                        </div>

                        <div className="space-y-3 p-5 text-sm">
                            <div className="flex justify-between text-muted">
                                <span>Сумма заказа</span>
                                <span>
                                    {order.subtotal.toLocaleString('ru-RU', {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    })}{' '}
                                    ₽
                                </span>
                            </div>

                            <div className="flex justify-between text-muted">
                                <span>Стоимость доставки</span>

                                <span>
                                    {order.deliveryFee.toLocaleString('ru-RU', {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    })}{' '}
                                    ₽
                                </span>
                            </div>

                            <div className="my-4 border-t border-border" />

                            <div className="flex justify-between text-base font-semibold text-text">
                                <span>Итого</span>
                                <span>
                                    {order.total.toLocaleString('ru-RU', {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    })}{' '}
                                    ₽
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-border bg-card">
                        <div className="border-b border-border px-5 py-4">
                            <h2 className="font-semibold text-text">Информация об оплате</h2>
                        </div>

                        <div className="space-y-4 p-5 text-sm">
                            <div className="flex items-center justify-between gap-4">
                                <span className="text-muted">Способ оплаты</span>

                                <span className="text-right font-medium text-text">
                                    {order.paymentMethod}
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-4">
                                <span className="text-muted">Статус оплаты</span>

                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                                        order.paymentStatus === 'paid'
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-yellow-100 text-yellow-700'
                                    }`}
                                >
                                    {statusLabels[order.paymentStatus]}
                                </span>
                            </div>

                            <div className="rounded-lg bg-yellow-50 p-3 text-xs leading-relaxed text-yellow-700">
                                Клиент оплатит полную стоимость заказа наличными при получении.
                            </div>
                        </div>
                    </div>

                    <OrderStatus
                        orderNumber={order.orderNumber}
                        currentStatus={order.orderStatus}
                    />
                </div>
            </div>
        </div>
    );
}
