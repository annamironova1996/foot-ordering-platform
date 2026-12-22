import Link from 'next/link';
import { navigationLinks } from '@/constants/navigation-links';

export function Footer() {
    return (
        <footer className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="border-t border-border py-10">
                <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
                    <div className="max-w-md">
                        <Link href="/" className="inline-flex items-center">
                            <span className="text-2xl font-bold tracking-tight text-text">
                                ЕДА<span className="text-primary">рядом</span>
                            </span>
                        </Link>

                        <p className="mt-3 text-sm leading-6 text-text/70">
                            Любимые блюда из ресторанов вашего города — быстро, удобно и прямо к
                            вашей двери.
                        </p>
                    </div>

                    <nav aria-label="Навигация в подвале">
                        <p className="mb-4 text-sm font-semibold text-text">Навигация</p>

                        <ul className="flex flex-wrap gap-x-6 gap-y-3">
                            {navigationLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-text/70 transition-colors hover:text-primary"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                <div className="mt-10 flex flex-col gap-2 border-t border-border pt-5 text-xs text-text/60 sm:flex-row sm:items-center sm:justify-between">
                    <p>© {new Date().getFullYear()} ЕДАрядом</p>
                    <p>Вкусная еда ближе, чем кажется.</p>
                </div>
            </div>
        </footer>
    );
}
