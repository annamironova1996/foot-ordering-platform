'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FiMenu, FiSearch, FiShoppingBag, FiX } from 'react-icons/fi';
import { CartSidebar } from '../common/cart-sidebar';
import { useAuthModal } from '@/store/authModalStore';
import { authClient } from '@/lib/auth-client';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export function Header() {
    const router = useRouter();
    const { data: session } = authClient.useSession();
    const [isOpenMenu, setIsOpenMenu] = useState(false);
    const [isOpenCart, setIsOpenCart] = useState(false);
    const { openLogin } = useAuthModal();

    const handleLogout = async () => {
        const { error } = await authClient.signOut();

        if (error) {
            return toast.error('Не удалось выйти из системы!');
        }

        router.refresh();
    };

    return (
        <header className="relative z-40 bg-white">
            <div className="flex items-center justify-between px-6 py-4 md:px-8 lg:px-16 xl:px-24">
                <Link href="/" className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
                        <FiShoppingBag size={21} />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-text">
                        ЕДА<span className="text-primary">рядом</span>
                    </span>
                </Link>

                <div className="hidden sm:flex justify-end items-center gap-6 lg:gap-10">
                    <nav>
                        <ul className="flex items-center gap-2 lg:gap-8">
                            <li>
                                <Link
                                    href="/"
                                    className="text-sm font-medium text-text transition hover:text-primary"
                                >
                                    Главная
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/restaurants"
                                    className="text-sm font-medium text-text transition hover:text-primary"
                                >
                                    Рестораны
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/menu"
                                    className="text-sm font-medium text-text transition hover:text-primary"
                                >
                                    Меню
                                </Link>
                            </li>
                            {session && (
                                <li>
                                    <Link
                                        href="/orders"
                                        className="text-sm font-medium text-text transition hover:text-primary"
                                    >
                                        Мои заказы
                                    </Link>
                                </li>
                            )}
                        </ul>
                    </nav>

                    <div className="hidden xl:flex items-center gap-2 rounded-full border border-border bg-background px-3">
                        <FiSearch className="text-muted" size={16} />
                        <input
                            type="text"
                            placeholder="Поиск..."
                            className="w-36 bg-transparent py-2 text-sm outline-none placeholder:text-muted"
                        />
                    </div>

                    <button
                        type="button"
                        className="relative cursor-pointer"
                        onClick={() => setIsOpenCart(true)}
                    >
                        <FiShoppingBag
                            size="23"
                            className="text-muted transition hover:text-primary"
                        />
                        <span className="absolute -right-3 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-medium text-white">
                            3
                        </span>
                    </button>

                    {session ? (
                        <button
                            className="cursor-pointer rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
                            onClick={handleLogout}
                        >
                            Выйти
                        </button>
                    ) : (
                        <button
                            className="cursor-pointer rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
                            onClick={openLogin}
                        >
                            Войти
                        </button>
                    )}
                </div>

                <button
                    type="button"
                    className="rounded-lg p-2 text-muted transition hover:bg-background hover:text-primary sm:hidden"
                    onClick={() => setIsOpenMenu((prev) => !prev)}
                >
                    {isOpenMenu ? <FiX size={23} /> : <FiMenu size={23} />}
                </button>

                <div
                    className={`absolute left-0 top-full w-full flex-col gap-5 border-b border-border bg-white px-6 py-6 shadow-md sm:hidden ${
                        isOpenMenu ? 'flex' : 'hidden'
                    }`}
                >
                    <nav>
                        <ul className="flex flex-col gap-3">
                            <li>
                                <Link
                                    href="/"
                                    className="text-sm font-medium text-text transition hover:text-primary"
                                    onClick={() => setIsOpenMenu(false)}
                                >
                                    Главная
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/restaurants"
                                    className="text-sm font-medium text-text transition hover:text-primary"
                                    onClick={() => setIsOpenMenu(false)}
                                >
                                    Рестораны
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/menu"
                                    className="text-sm font-medium text-text transition hover:text-primary"
                                    onClick={() => setIsOpenMenu(false)}
                                >
                                    Меню
                                </Link>
                            </li>
                            {session && (
                                <li>
                                    <Link
                                        href="/orders"
                                        className="text-sm font-medium text-text transition hover:text-primary"
                                        onClick={() => setIsOpenMenu(false)}
                                    >
                                        Мои заказы
                                    </Link>
                                </li>
                            )}
                        </ul>
                    </nav>

                    <div className="flex items-center gap-2 rounded-full border border-border bg-background px-3">
                        <FiSearch className="text-muted" size={16} />
                        <input
                            type="text"
                            placeholder="Поиск..."
                            className="w-36 bg-transparent py-2 text-sm outline-none placeholder:text-muted"
                        />
                    </div>

                    <button
                        type="button"
                        className="flex items-center gap-4 text-sm font-medium cursor-pointer"
                    >
                        <div className="relative max-w-max">
                            <FiShoppingBag
                                size="23"
                                className="text-muted transition hover:text-primary"
                            />
                            <span className="absolute -right-3 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-medium text-white">
                                3
                            </span>
                        </div>
                        Корзина
                    </button>

                    {session ? (
                        <button
                            className="cursor-pointer rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
                            onClick={handleLogout}
                        >
                            Выйти
                        </button>
                    ) : (
                        <button
                            className="cursor-pointer rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
                            onClick={openLogin}
                        >
                            Войти
                        </button>
                    )}
                </div>
            </div>
            <CartSidebar open={isOpenCart} onClose={() => setIsOpenCart(false)} />
        </header>
    );
}
