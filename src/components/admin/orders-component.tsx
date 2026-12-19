import Link from 'next/link';
import { PaginationComponent } from '@/components/common/pagination-component';
import { statusLabels, statusStyles } from '@/constants/order-status';
import { getAllOrders } from '@/server-actions/orders/get-all-orders';
import { FaBoxOpen } from 'react-icons/fa';

type OrdersComponentProps = {
    currentPage: number;
};

export async function OrdersComponent({ currentPage }: OrdersComponentProps) {
    const result = await getAllOrders(currentPage);

    const orders = result.orders;
    const pagination = result.pagination;
    return (
        <>
            <div className="overflow-hidden rounded-xl border border-border bg-card">
                {orders.length > 0 ? (
                    <>
                        <div className="hidden w-full overflow-x-auto lg:block">
                            <table className="w-full min-w-max border-collapse text-sm">
                                <thead>
                                    <tr className="border-b border-border bg-background text-left text-muted">
                                        <th className="whitespace-nowrap px-5 py-4 font-medium">
                                            Номер заказа
                                        </th>
                                        <th className="whitespace-nowrap px-5 py-4 font-medium">
                                            Клиент
                                        </th>
                                        <th className="whitespace-nowrap px-5 py-4 font-medium">
                                            Ресторан
                                        </th>
                                        <th className="whitespace-nowrap px-5 py-4 font-medium">
                                            Блюда
                                        </th>
                                        <th className="whitespace-nowrap px-5 py-4 font-medium">
                                            Сумма
                                        </th>
                                        <th className="whitespace-nowrap px-5 py-4 font-medium">
                                            Статус
                                        </th>
                                        <th className="whitespace-nowrap px-5 py-4 font-medium">
                                            Действие
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-border">
                                    {orders.map((order) => (
                                        <tr
                                            key={order.id}
                                            className="transition hover:bg-background"
                                        >
                                            <td className="whitespace-nowrap px-5 py-5 font-medium text-text">
                                                {order.id}
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-5">
                                                <p className="font-medium text-text">
                                                    {order.customer}
                                                </p>
                                                <p className="mt-1 text-xs text-muted">
                                                    {order.email}
                                                </p>
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-5 text-muted">
                                                {order.restaurant}
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-5 text-muted">
                                                {order.items} шт.
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-5 font-medium text-text">
                                                {order.amount.toLocaleString('ru-RU', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2,
                                                })}{' '}
                                                ₽
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-5">
                                                <span
                                                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                                                        statusStyles[order.status] ??
                                                        'bg-gray-100 text-gray-700'
                                                    }`}
                                                >
                                                    {statusLabels[order.status] ?? 'Неизвестно'}
                                                </span>
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-5">
                                                <Link
                                                    href={`/admin/orders/${order.id}`}
                                                    className="inline-flex rounded-lg bg-[#FFF1E8] px-3 py-2 text-xs font-medium text-primary transition hover:bg-primary hover:text-white"
                                                >
                                                    Посмотреть заказ
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="divide-y divide-border lg:hidden">
                            {orders.map((order) => (
                                <div
                                    key={order.id}
                                    className="px-5 py-5 transition hover:bg-background"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF1E8] text-primary">
                                                <FaBoxOpen size={18} />
                                            </div>

                                            <div>
                                                <p className="font-medium text-text">{order.id}</p>
                                                <p className="text-sm text-muted">
                                                    {order.customer}
                                                </p>
                                            </div>
                                        </div>

                                        <span
                                            className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                                                statusStyles[order.status] ??
                                                'bg-gray-100 text-gray-700'
                                            }`}
                                        >
                                            {statusLabels[order.status] ?? 'Неизвестно'}
                                        </span>
                                    </div>

                                    <div className="mt-4 grid grid-cols-2 gap-y-4 text-sm sm:grid-cols-4">
                                        <div>
                                            <p className="text-xs text-muted">Ресторан</p>
                                            <p className="mt-1 font-medium text-text">
                                                {order.restaurant}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-muted">Товары</p>
                                            <p className="mt-1 font-medium text-text">
                                                {order.items} шт.
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-muted">Сумма</p>
                                            <p className="mt-1 font-medium text-text">
                                                {order.amount.toLocaleString('ru-RU', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2,
                                                })}{' '}
                                                ₽
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-muted">Дата</p>
                                            <p className="mt-1 font-medium text-text">
                                                {order.orderDate}
                                            </p>
                                        </div>
                                    </div>

                                    <Link
                                        href={`/admin/orders/${order.id}`}
                                        className="mt-5 block w-full rounded-lg bg-primary py-2.5 text-center text-sm font-medium text-white transition hover:bg-primary-hover"
                                    >
                                        Просмотреть заказ
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <FaBoxOpen className="mb-3 text-4xl text-muted" />

                        <h3 className="font-medium text-text">Заказы не найдены</h3>

                        <p className="mt-1 text-sm text-muted">
                            Здесь будут отображаться заказы клиентов
                        </p>
                    </div>
                )}
            </div>
            <PaginationComponent
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                linkUrl="/admin/orders"
            />
        </>
    );
}
