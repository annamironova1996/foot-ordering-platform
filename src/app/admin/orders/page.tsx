'use client';

import Link from 'next/link';
import { FaBoxOpen } from 'react-icons/fa';

const orders = [
    {
        id: 'NF-1001',
        customer: 'Джон Доу',
        email: 'john@example.com',
        restaurant: 'Фреш Боул',
        items: 3,
        amount: 42.5,
        paymentMethod: 'Картой',
        status: 'Доставлен',
        orderDate: '1 октября 2026',
    },
    {
        id: 'NF-1002',
        customer: 'Сара Уильямс',
        email: 'sarah@example.com',
        restaurant: 'Паста Корнер',
        items: 5,
        amount: 67.25,
        paymentMethod: 'Наличными при получении',
        status: 'Готовится',
        orderDate: '1 октября 2026',
    },
    {
        id: 'NF-1003',
        customer: 'Майкл Браун',
        email: 'michael@example.com',
        restaurant: 'Голден Вок',
        items: 2,
        amount: 24.99,
        paymentMethod: 'Картой',
        status: 'Передан курьеру',
        orderDate: '30 сентября 2026',
    },
    {
        id: 'NF-1004',
        customer: 'Эмили Джонсон',
        email: 'emily@example.com',
        restaurant: 'Сладкие соблазны',
        items: 4,
        amount: 39.75,
        paymentMethod: 'Наличными при получении',
        status: 'Ожидает подтверждения',
        orderDate: '30 сентября 2026',
    },
    {
        id: 'NF-1005',
        customer: 'Дэвид Уилсон',
        email: 'david@example.com',
        restaurant: 'Фреш Боул',
        items: 4,
        amount: 51.4,
        paymentMethod: 'Картой',
        status: 'Доставлен',
        orderDate: '29 сентября 2026',
    },
];

const statusStyles: Record<string, string> = {
    Pending: 'bg-yellow-100 text-yellow-700',
    Preparing: 'bg-blue-100 text-blue-700',
    'Out for Delivery': 'bg-purple-100 text-purple-700',
    Delivered: 'bg-green-100 text-green-700',
};

export default function OrdersPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <div className="mb-6">
                <h1 className="text-2xl font-semibold text-text">Заказы</h1>

                <p className="mt-1 text-sm text-muted">
                    Управляйте заказами клиентов и отслеживайте их выполнение
                </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="hidden lg:grid grid-cols-[1.1fr_1.4fr_1.3fr_0.8fr_0.9fr_1.2fr_1fr_1fr] gap-4 border-b border-border bg-background px-5 py-4 text-sm font-medium text-muted">
                    <p>Номер заказа</p>
                    <p>Клиент</p>
                    <p>Ресторан</p>
                    <p>Блюда</p>
                    <p>Сумма</p>
                    <p>Статус</p>
                    <p>Действие</p>
                </div>

                <div className="divide-y divide-border">
                    {orders.map((order) => (
                        <div key={order.id} className="px-5 py-5 transition hover:bg-background">
                            <div className="hidden lg:grid grid-cols-[1.1fr_1.4fr_1.3fr_0.8fr_0.9fr_1.2fr_1fr_1fr] items-center gap-4 text-sm">
                                <p className="font-medium text-text">{order.id}</p>

                                <div>
                                    <p className="font-medium text-text">{order.customer}</p>

                                    <p className="text-xs text-muted">{order.email}</p>
                                </div>

                                <p className="text-muted">{order.restaurant}</p>

                                <p className="text-muted">
                                    {order.items} {order.items === 1 ? 'item' : 'items'}
                                </p>

                                <p className="font-medium text-text">${order.amount.toFixed(2)}</p>

                                <span
                                    className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${statusStyles[order.status]}`}
                                >
                                    {order.status}
                                </span>

                                <Link
                                    href={`/admin/orders/${order.id}`}
                                    className="w-fit rounded-lg bg-[#FFF1E8] px-3 py-2 text-xs font-medium text-primary transition hover:bg-primary hover:text-white"
                                >
                                    Посмотреть заказ
                                </Link>
                            </div>

                            <div className="lg:hidden">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF1E8] text-primary">
                                            <FaBoxOpen size={18} />
                                        </div>

                                        <div>
                                            <p className="font-medium text-text">{order.id}</p>

                                            <p className="text-sm text-muted">{order.customer}</p>
                                        </div>
                                    </div>

                                    <span
                                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                                            statusStyles[order.status]
                                        }`}
                                    >
                                        {order.status}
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

                                        <p className="mt-1 font-medium text-text">{order.items}</p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-muted">Сумма</p>

                                        <p className="mt-1 font-medium text-text">
                                            {order.amount.toFixed(2)} ₽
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
                        </div>
                    ))}
                </div>

                {orders.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <FaBoxOpen className="mb-3 text-4xl text-muted" />

                        <h3 className="font-medium text-text">Заказы не найдены</h3>

                        <p className="mt-1 text-sm text-muted">
                            Здесь будут отображаться заказы клиентов
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
