"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { FiBox, FiGrid, FiHome, FiMenu, FiShoppingBag, FiShoppingCart, FiX } from 'react-icons/fi';

const menuItems = [
    {
        name: 'Панель администратора',
        href: '/admin',
        icon: FiGrid,
    },
    {
        name: 'Меню',
        href: '/admin/menu',
        icon: FiBox,
    },
    {
        name: 'Заказы',
        href: '/admin/orders',
        icon: FiShoppingCart,
    },
    {
        name: 'Рестораны',
        href: '/admin/restaurants',
        icon: FiHome,
    },
];

export function AdminSidebar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-white px-5 lg:hidden">
                <Link href="/admin" className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
                        <FiShoppingBag size={20} />
                    </div>
                    <span className="text-lg font-bold text-text">
                        ЕДА<span className="text-primary">рядом</span>
                    </span>
                </Link>

                <button
                    type="button"
                    onClick={() => setIsOpen((prev) => !prev)}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-text transition hover:bg-background"
                    aria-label="Открыть/закрыть меню администратора"
                >
                    {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                </button>
            </div>

            {isOpen && (
                <div
                    onClick={() => setIsOpen(false)}
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                />
            )}

            <aside
                className={` fixed left-0 top-0 z-50 h-screen w-64 border-r border-border bg-white transition-transform duration-300 lg:sticky lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
            >
                <div className="flex h-20 items-center border-b border-border px-6">
                    <Link href="/admin" className="flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
                            <FiShoppingBag size={22} />
                        </div>

                        <span className="text-xl font-bold text-text">
                            ЕДА<span className="text-primary">рядом</span>
                        </span>
                    </Link>
                </div>

                <nav className="space-y-2 p-4">
                    <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-muted">
                        Меню
                    </p>

                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        const isActive =
                            item.href === '/admin'
                                ? pathname === '/admin'
                                : pathname.startsWith(item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className={`flex items-center gap-3 rounded-lg px-3 py-4 text-sm font-medium transition ${isActive ? 'bg-primary text-white' : 'text-muted hover:bg-background hover:text-primary'}`}
                            >
                                <Icon size={19} />
                                <span>{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="absolute bottom-0 left-0 right-0 border-t border-border p-4">
                    <div className="rounded-lg bg-background p-4">
                        <p className="text-sm font-medium text-text">Администратор</p>

                        <p className="mt-1 text-xs text-muted">
                            Управляйте своей платформой заказа еды
                        </p>
                    </div>
                </div>
            </aside>
        </>
    );
}
