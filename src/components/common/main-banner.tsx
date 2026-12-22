import Image from 'next/image';
import Link from 'next/link';

export function MainBanner() {
    return (
        <div className="relative overflow-hidden h-full rounded-lg bg-primary">
            {/* Фоновое изображение (комп версия)*/}
            <Image
                src="/images/main-banner-bg.jpeg"
                alt="Баннер"
                width={2000}
                height={700}
                className="hidden h-auto w-full md:block"
            />

            {/* Фоновое изображение (моб версия) */}
            <Image
                src="/images/main-banner-bg-sm.jpeg"
                alt="Баннер"
                width={1000}
                height={1200}
                className="block h-auto w-full md:hidden"
            />

            <div className="absolute inset-0 flex flex-col items-center justify-end w-full px-5 pb-8 text-center sm:px-8 md:items-start md:justify-center md:px-14 md:pb-0 md:text-left lg:px-20">
                <h1 className="max-w-70 text-3xl font-bold text-white sm:max-w-xl md:text-5xl lg:text-6xl">
                    Вкусная еда. <br />
                    Доставка прямо к&nbsp;Вашей двери.
                </h1>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75 sm:mt-4 sm:text-base">
                    Выбирайте любимые блюда в ресторанах вашего города и&nbsp;получайте их с быстрой
                    доставкой прямо к двери.
                </p>
                <Link
                    href="/restaurants"
                    className="mt-4 cursor-pointer rounded-md bg-white px-7 py-3 text-sm font-semibold text-zinc-700 transition sm:mt-6"
                >
                    Закажи сейчас
                </Link>
            </div>
        </div>
    );
}
