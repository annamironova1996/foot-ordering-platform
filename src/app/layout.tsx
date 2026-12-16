import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import './globals.css';
import CartHydration from '@/components/providers/cart-hydration';

const manrope = Manrope({
    variable: '--font-manrope',
    subsets: ['latin', 'cyrillic'],
    weight: ['300', '400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
    title: 'Платформа для заказа еды',
    description:
        'Удобный онлайн-сервис, который позволяет быстро находить рестораны и кафе, выбирать блюда из меню и оформлять заказы с доставкой или самовывозом. Интуитивный интерфейс, широкий выбор заведений и простой процесс оформления делают заказ еды комфортным и быстрым.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang="ru" className={`${manrope.variable} h-full antialiased`}>
            <body className="min-h-full flex flex-col">
                {children}
                <Toaster />
                <CartHydration />
            </body>
        </html>
    );
}
