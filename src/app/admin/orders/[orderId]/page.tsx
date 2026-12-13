import Image from 'next/image';
import Link from 'next/link';
import { FaArrowLeft, FaCheckCircle, FaClock, FaMapMarkerAlt } from 'react-icons/fa';

const order = {
    id: 'NF-1001',

    customer: {
        name: 'Джон Доу',
        email: 'john@example.com',
        phone: '+234 801 234 5678',
    },

    address: {
        firstName: 'Джон',
        lastName: 'Доу',
        street: 'Грин-авеню, 12',
        city: 'Бенин-Сити',
        state: 'Эдо',
        zipcode: '300001',
        country: 'Нигерия',
    },

    items: [
        {
            id: 1,
            name: 'Паста Альфредо со сливочным соусом',
            category: 'Паста',
            image: '/images/pasta.jpg',
            price: 12.99,
            quantity: 1,
        },
    ],

    paymentMethod: 'Наличными при получении',
    paymentStatus: 'Ожидает оплаты',
    orderStatus: 'Передан курьеру',
    orderDate: '1 октября 2026',
    deliveryFee: 2.49,
};

const statusStyles: Record<string, string> = {
    Pending: 'bg-yellow-100 text-yellow-700',
    Preparing: 'bg-blue-100 text-blue-700',
    'Out for Delivery': 'bg-purple-100 text-purple-700',
    Delivered: 'bg-green-100 text-green-700',
};

export default function OrderPage() {
    const subtotal = order.items.reduce((total, item) => total + item.price * item.quantity, 0);

    const tax = subtotal * 0.02;
    const total = subtotal + tax + order.deliveryFee;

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
                        <h1 className="text-2xl font-semibold text-text">Заказ {order.id}</h1>

                        <p className="mt-1 text-sm text-muted">
                            Дата оформления заказа {order.orderDate}
                        </p>
                    </div>

                    <span
                        className={`w-fit rounded-full px-4 py-2 text-sm font-medium ${
                            statusStyles[order.orderStatus]
                        }`}
                    >
                        {order.orderStatus}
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
                                <div key={item.id} className="flex gap-4 p-5">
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

                                        <p className="mt-1 text-sm text-muted">{item.category}</p>

                                        <p className="mt-1 text-sm text-muted">
                                            Количество: {item.quantity}
                                        </p>
                                    </div>

                                    <div className="flex flex-col items-end justify-center">
                                        <p className="font-medium text-text">
                                            {(item.price * item.quantity).toFixed(2)} ₽
                                        </p>

                                        <p className="mt-1 text-xs text-muted">
                                            {item.price.toFixed(2)} ₽ за шт.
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
                            <p className="font-medium text-text">
                                {order.address.firstName} {order.address.lastName}
                            </p>

                            <p className="mt-1">{order.address.street}</p>

                            <p>
                                {order.address.city}, {order.address.state} {order.address.zipcode}
                            </p>

                            <p>{order.address.country}</p>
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
                                <span>{subtotal.toFixed(2)} ₽</span>
                            </div>

                            <div className="flex justify-between text-muted">
                                <span>Стоимость доставки</span>

                                <span>{order.deliveryFee.toFixed(2)} ₽</span>
                            </div>

                            <div className="flex justify-between text-muted">
                                <span>Налог (2%)</span>
                                <span>{tax.toFixed(2)} ₽</span>
                            </div>

                            <div className="my-4 border-t border-border" />

                            <div className="flex justify-between text-base font-semibold text-text">
                                <span>Итого</span>
                                <span>{total.toFixed(2)} ₽</span>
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
                                        order.paymentStatus === 'Paid'
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-yellow-100 text-yellow-700'
                                    }`}
                                >
                                    {order.paymentStatus}
                                </span>
                            </div>

                            <div className="rounded-lg bg-yellow-50 p-3 text-xs leading-relaxed text-yellow-700">
                                Клиент оплатит полную стоимость заказа наличными при получении.
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-border bg-card">
                        <div className="border-b border-border px-5 py-4">
                            <h2 className="font-semibold text-text">Статус заказа</h2>
                        </div>

                        <div className="p-5">
                            <div className="flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF1E8] text-primary">
                                    {order.orderStatus === 'Delivered' ? (
                                        <FaCheckCircle size={16} />
                                    ) : (
                                        <FaClock size={16} />
                                    )}
                                </div>

                                <div>
                                    <p className="text-sm font-medium text-text">
                                        {order.orderStatus}
                                    </p>

                                    <p className="text-xs text-muted">Текущий статус заказа</p>
                                </div>
                            </div>

                            <select
                                defaultValue={order.orderStatus}
                                className="mt-5 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
                            >
                                <option>Ожидает подтверждения</option>
                                <option>Готовится</option>
                                <option>Передан курьеру</option>
                                <option>Доставлен</option>
                            </select>

                            <button
                                type="button"
                                className="mt-3 w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
                            >
                                Обновить статус
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
