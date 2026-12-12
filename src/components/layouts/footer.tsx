import Link from 'next/link';

export function Footer() {
    return (
        <footer className="relative my-10 z-40 bg-white mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
            <div className="py-10 border-y border-border flex flex-col lg:flex-row gap-8 items-start justify-between">
                <div>
                    <Link href="/" className="flex items-center gap-2">
                        <span className="text-xl font-bold tracking-tight text-text">
                            ЕДА<span className="text-primary">рядом</span>
                        </span>
                    </Link>
                    <p className="mt-1 max-w-md text-sm font-light text-text/80 sm:text-base">
                        Выбирайте любимые блюда в ресторанах вашего города и получайте их с быстрой
                        доставкой прямо к двери.
                    </p>
                </div>
                <nav>
                    <ul>
                        <ul className="flex items-center gap-2 lg:gap-8">
                            <li>
                                <Link
                                    href="/"
                                    className="text-sm font-medium text-text/80 transition hover:text-primary"
                                >
                                    Главная
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/restaurants"
                                    className="text-sm font-medium text-text/80 transition hover:text-primary"
                                >
                                    Рестораны
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/menu"
                                    className="text-sm font-medium text-text/80 transition hover:text-primary"
                                >
                                    Меню
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/orders"
                                    className="text-sm font-medium text-text/80 transition hover:text-primary"
                                >
                                    Мои заказы
                                </Link>
                            </li>
                        </ul>
                    </ul>
                </nav>
            </div>
            <p className="mt-3 text-xs text-center font-light text-text/80 sm:text-base">
                © 2026 ЕДАрядом. Все права защищены.
            </p>
        </footer>
    );
}
