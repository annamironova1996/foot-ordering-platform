import Link from 'next/link';
import Image from 'next/image';
import { FiClock, FiMapPin, FiStar } from 'react-icons/fi';

type RestaurantCardProps = {
    id: string;
    slug: string;
    name: string;
    image: string;
    cuisine: string;
    rating: number;
    deliveryTime: string;
    deliveryFee: number;
    location: string;
    isOpen: boolean;
};

export function RestaurantCard({
    id,
    slug,
    name,
    image,
    cuisine,
    rating,
    deliveryTime,
    deliveryFee,
    location,
    isOpen,
}: RestaurantCardProps) {
    return (
        <Link
            key={id}
            href={`/restaurants/${slug.toLocaleLowerCase().replaceAll(' ', '-')}`}
            className="group relative overflow-hidden rounded-xl border border-border bg-white transition hover:-translate-y-1 hover:shadow-lg"
        >
            <div className="relative aspect-16/10 overflow-hidden bg-background">
                <Image
                    src={image}
                    alt={name}
                    className="object-cover transition duration-300 group-hover:scale-105"
                    fill
                />
            </div>

            <div className="absolute left-3 top-3 z-1">
                <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                        isOpen ? 'bg-white text-green-600' : 'bg-black/70 text-white'
                    }`}
                >
                    {isOpen ? 'Открыто' : 'Закрыто'}
                </span>
            </div>

            <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <h3 className="font-semibold text-text transition group-hover:text-primary">
                            {name}
                        </h3>
                        <p className="mt-1 text-sm text-muted">{cuisine}</p>

                        <div className="flex shrink-0 items-center gap-1 rounded-md bg-orange-50 px-2 py-1 text-sm font-medium text-orange-600">
                            <FiStar size={12} className="fill-current" />
                            {rating.toLocaleString('en-US', {
                                minimumFractionDigits: 1,
                                maximumFractionDigits: 1,
                            })}
                        </div>
                    </div>
                </div>
                <div className="mt-4 flex flex-col items-start gap-y-2 text-xs text-muted">
                    <div className="flex items-center gap-1.5">
                        <FiClock size={14} />
                        {deliveryTime}
                    </div>
                    <div className="flex items-center gap-1.5">
                        <FiMapPin size={14} />
                        {location}
                    </div>
                </div>
                <div className="mt-3 border-t border-border pt-3 text-xs text-muted">
                    Стоимость доставки{' '}
                    <span className="font-medium text-text">
                        {deliveryFee.toLocaleString('ru-RU', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                        })}{' '}
                        ₽
                    </span>
                </div>
            </div>
        </Link>
    );
}
