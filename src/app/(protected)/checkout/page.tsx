import Image from 'next/image';
import { Container } from '@/components/layouts/container';
import { FaMapMarkedAlt, FaMinus, FaMoneyBillWave, FaPlus, FaTrash } from 'react-icons/fa';

const cartItems = [
    {
        id: 1,
        name: 'Паста Карбонара',
        image: '/images/pizza.jpg',
        price: 850,
        quantity: 1,
        restaraunt: 'Tomato',
    },
    {
        id: 2,
        name: 'Бургер с говядиной',
        image: '/images/pizza.jpg',
        price: 650,
        quantity: 2,
        restaraunt: 'Burger House',
    },
    {
        id: 3,
        name: 'Пицца Маргарита',
        image: '/images/pizza.jpg',
        price: 900,
        quantity: 1,
        restaraunt: 'Pizza Time',
    },
    {
        id: 4,
        name: 'Картофель фри',
        image: '/images/pizza.jpg',
        price: 250,
        quantity: 2,
        restaraunt: 'Burger House',
    },
    {
        id: 5,
        name: 'Тирамису',
        image: '/images/pizza.jpg',
        price: 400,
        quantity: 1,
        restaraunt: 'Tomato',
    },
];

export default function CheckoutPage() {
    const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

    const deliveryFee = 0;
    const tax = subtotal * 0.02;
    const total = subtotal + deliveryFee + tax;

    return (
        <Container className="min-h-screen pb-16">
            <section className="mx-auto mt-8 grid grid-cols-1 gap-6 md:px-16 lg:grid-cols-[1fr_380px]">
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
                                    id="lastName"
                                    type="text"
                                    placeholder="Иванов"
                                    className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="text-sm font-medium text-text">
                                    E-mail
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="ivanov@mail.ru"
                                    className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                                />
                            </div>
                            <div>
                                <label htmlFor="phone" className="text-sm font-medium text-text">
                                    Номер телефона
                                </label>
                                <input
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
                                        <p className="mt-1 text-xs text-muted">{item.restaraunt}</p>
                                        <div className="mt-3 flex items-center gap-2">
                                            <button
                                                type="button"
                                                className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-muted transition hover:border-primary hover:text-primary"
                                                aria-label="Уменьшить количество"
                                            >
                                                <FaMinus size={10} />
                                            </button>
                                            <span className="w-5 text-center text-sm font-medium text-text">
                                                1
                                            </span>
                                            <button
                                                type="button"
                                                className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-muted transition hover:border-primary hover:text-primary"
                                                aria-label="Увеличить количество"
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
                                        >
                                            <FaTrash size={13} />
                                        </button>
                                        <p className="font-semibold text-text">
                                            {(item.price * item.quantity).toFixed(2)} ₽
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
                            <span>{subtotal.toFixed(2)} ₽</span>
                        </div>
                        <div className="flex justify-between text-sm text-muted">
                            <span>Стоимость доставки</span>
                            <span>{deliveryFee.toFixed(2)} ₽</span>
                        </div>
                        <div className="flex justify-between text-sm text-muted">
                            <span>Налог (2%)</span>
                            <span>{tax.toFixed(2)} ₽</span>
                        </div>
                        <div className="border-t border-border" />
                        <div className="flex items-center justify-between">
                            <span className="font-semibold text-text">Итого</span>
                            <span className="text-xl font-bold text-primary">
                                {total.toFixed(2)} ₽
                            </span>
                        </div>
                        <div className="rounded-lg bg-background p-3">
                            <div className="flex items-start gap-2">
                                <FaMoneyBillWave
                                    size={15}
                                    className="mt-0.5 shrink-0 text-primary"
                                />
                                <p className="text-xs leading-relaxed text-muted">
                                    Вы оплатите{' '}
                                    <span className="font-semibold text-text">
                                        {total.toFixed(2)} ₽
                                    </span>{' '}
                                    наличными при получении заказа
                                </p>
                            </div>
                        </div>
                        <button
                            type="submit"
                            className="w-full rounded-lg bg-primary py-3 text-sm font-semibold text-white transition hover:bg-primary-hover"
                        >
                            Оформить заказ
                        </button>
                    </div>
                </div>
            </section>
        </Container>
    );
}
