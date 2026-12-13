import { Container } from '@/components/layouts/container';
import { SectionHeader } from '@/components/layouts/section-header';
import { FiBox, FiCheckCircle, FiClock, FiTruck } from 'react-icons/fi';

const orders = [
    {
        id: 'ORD-001',
        orderDate: '10.12.2026',
        status: 'Доставлен',
        items: [
            {
                product: {
                    name: 'Бургер с говядиной',
                },
                quantity: 2,
            },
            {
                product: {
                    name: 'Картофель фри',
                },
                quantity: 1,
            },
        ],
        address: {
            firstName: 'Александр',
            lastName: 'Иванов',
            street: 'ул. Ленина, 15',
            city: 'Москва',
            state: 'Московская область',
            zipcode: '101000',
            country: 'Россия',
        },
        amount: 1250,
        paymentType: 'Карта',
        isPaid: true,
    },
    {
        id: 'ORD-002',
        orderDate: '11.12.2026',
        status: 'В пути',
        items: [
            {
                product: {
                    name: 'Пицца Маргарита',
                },
                quantity: 1,
            },
            {
                product: {
                    name: 'Кола',
                },
                quantity: 2,
            },
        ],
        address: {
            firstName: 'Мария',
            lastName: 'Смирнова',
            street: 'ул. Пушкина, 8',
            city: 'Санкт-Петербург',
            state: 'Ленинградская область',
            zipcode: '190000',
            country: 'Россия',
        },
        amount: 1450,
        paymentType: 'Карта',
        isPaid: true,
    },
    {
        id: 'ORD-003',
        orderDate: '12.12.2026',
        status: 'Обрабатывается',
        items: [
            {
                product: {
                    name: 'Паста Карбонара',
                },
                quantity: 1,
            },
            {
                product: {
                    name: 'Тирамису',
                },
                quantity: 1,
            },
        ],
        address: {
            firstName: 'Дмитрий',
            lastName: 'Петров',
            street: 'ул. Гагарина, 22',
            city: 'Казань',
            state: 'Республика Татарстан',
            zipcode: '420000',
            country: 'Россия',
        },
        amount: 980,
        paymentType: 'Карта',
        isPaid: false,
    },
    {
        id: 'ORD-004',
        orderDate: '12.12.2026',
        status: 'Обрабатывается',
        items: [
            {
                product: {
                    name: 'Чизбургер',
                },
                quantity: 2,
            },
            {
                product: {
                    name: 'Молочный коктейль',
                },
                quantity: 1,
            },
        ],
        address: {
            firstName: 'Анна',
            lastName: 'Кузнецова',
            street: 'ул. Мира, 10',
            city: 'Екатеринбург',
            state: 'Свердловская область',
            zipcode: '620000',
            country: 'Россия',
        },
        amount: 1100,
        paymentType: 'Наличные',
        isPaid: false,
    },
];

export default function OrdersPage() {
    return (
        <Container>
            <section className="mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-10">
                <SectionHeader
                    as="h1"
                    title={'Мои заказы'}
                    subtitle={'Ваши покупки'}
                    description={'Просматривайте свои предыдущие заказы и отслеживайте их статус'}
                    className="mb-8"
                />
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
                                        <p className="text-sm font-semibold text-text">
                                            Заказ №{order.id}
                                        </p>
                                        <p className="text-xs text-muted">
                                            Дата оформления {order.orderDate}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    {order.status === 'Доставлен' && (
                                        <FiCheckCircle className="text-success" size={15} />
                                    )}
                                    {order.status === 'В пути' && (
                                        <FiTruck className="text-primary" size={15} />
                                    )}
                                    {order.status === 'Обрабатывается' && (
                                        <FiClock className="text-accent" size={15} />
                                    )}
                                    <span
                                        className={`text-sm font-semibold ${
                                            order.status === 'Доставлен'
                                                ? 'text-success'
                                                : order.status === 'В пути'
                                                ? 'text-primary'
                                                : 'text-accent'
                                        }`}
                                    >
                                        {order.status}
                                    </span>
                                </div>
                            </div>
                            <div className="grid gap-6 p-5 md:grid-cols-[1.5fr_1fr_1fr]">
                                <div>
                                    <h3 className="mb-3 text-sm font-semibold text-text">
                                        Элементы
                                    </h3>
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
                                    <h3 className="mb-3 text-sm font-semibold text-text">
                                        Адрес доставки
                                    </h3>
                                    <div className="text-sm leading-6 text-muted">
                                        <p className="font-medium text-text">
                                            {order.address.firstName} {order.address.lastName}
                                        </p>
                                        <p>{order.address.street}</p>
                                        <p>
                                            {order.address.city}, {order.address.state}{' '}
                                            {order.address.zipcode}
                                        </p>
                                        <p>{order.address.country}</p>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="mb-3 text-sm font-semibold text-text">
                                        Детали заказа
                                    </h3>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between gap-4">
                                            <span className="text-muted">Итого</span>
                                            <span className="font-semibold text-text">
                                                {order.amount.toFixed(2)} ₽
                                            </span>
                                        </div>
                                        <div className="flex justify-between gap-4">
                                            <span className="text-muted">Способ оплаты</span>
                                            <span className="font-semibold text-text">
                                                {order.paymentType}
                                            </span>
                                        </div>
                                        <div className="flex justify-between gap-4">
                                            <span className="text-muted">Статус</span>
                                            <span
                                                className={
                                                    order.isPaid
                                                        ? 'font-medium text-success'
                                                        : 'font-medium text-accent'
                                                }
                                            >
                                                {order.isPaid ? 'Оплачено' : 'Ожидает оплаты'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='border-t border-border px-5 py-4'>
                                <p className='text-sm text-muted'>
                                    {order.items.length}{" "}
                                    {order.items.length === 1 ? "товар" : "товаров"} в этом заказе
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </Container>
    );
}
