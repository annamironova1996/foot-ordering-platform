'use client';

import Link from 'next/link';
import Image from 'next/image';
import { GoPlus } from 'react-icons/go';
import { useCartStore } from '@/store/cart-store';
import toast from 'react-hot-toast';

export type DishCardProps = {
    id: string;
    slug: string;
    image: string;
    name: string;
    description: string;
    price: number;
    restaurantId: string;
};

export function DishCard({
    id,
    slug,
    image,
    name,
    description,
    price,
    restaurantId,
}: DishCardProps) {
    const addToCart = useCartStore((state) => state.addToCart);

    const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        e.stopPropagation();

        const success = addToCart({
            id,
            name,
            price,
            image,
            restaurantId,
        });

        if (!success) {
            toast.error('Не получилось добавить товар: все блюда должны быть из одного ресторана!');
            return;
        }

        toast.success(`${name} добавлен в корзину!`);
    };
    return (
        <Link
            key={id}
            href={`/menu/${slug.toLocaleLowerCase().replaceAll(' ', '-')}`}
            className="group overflow-hidden rounded-xl border border-border bg-white transition hover:-translate-y-1 hover:shadow-lg"
        >
            <div className="relative aspect-4/3 overflow-hidden">
                <Image
                    src={image}
                    alt={name}
                    className="object-cover transition duration-300 group-hover:scale-105"
                    fill
                />
            </div>
            <div className="p-4">
                <h3 className="text-base font-semibold text-text transition group-hover:text-primary">
                    {name}
                </h3>
                <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-muted">
                    {description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">
                        {price.toLocaleString('ru-RU', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                        })}{' '}
                        ₽
                    </span>
                    <button
                        type="button"
                        onClick={handleAddToCart}
                        className="cursor-pointer flex h-8 w-8 items-center justify-center rounded-full bg-primary text-lg text-white transition group-hover:bg-primary-hover"
                    >
                        <GoPlus size={18} />
                    </button>
                </div>
            </div>
        </Link>
    );
}
