import Image from 'next/image';
import { DeleteRestaurantButton } from '@/components/ui/delete-restaurant-button';
import { PaginationComponent } from '../common/pagination-component';
import { FaStar } from 'react-icons/fa';
import { getAllRestaurants } from '@/server-actions/restaurants/get-all-restaurants';

type RestaurantsComponentProps = {
    currentPage: number;
};
export async function RestaurantsComponent({ currentPage }: RestaurantsComponentProps) {
    const { restaurants, pagination } = await getAllRestaurants(currentPage);

    return (
        <>
            <div className="hidden overflow-hidden rounded-xl border border-border bg-card lg:block">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-border bg-background text-left text-xs font-medium uppercase tracking-wide text-muted">
                                <th className="whitespace-nowrap px-5 py-4">Ресторан</th>
                                <th className="whitespace-nowrap px-5 py-4">Кухня</th>
                                <th className="whitespace-nowrap px-5 py-4">Рейтинг</th>
                                <th className="whitespace-nowrap px-5 py-4">Доставка</th>
                                <th className="whitespace-nowrap px-5 py-4">Стоимость</th>
                                <th className="whitespace-nowrap px-5 py-4">Статус</th>
                                <th className="whitespace-nowrap px-5 py-4 text-right">Действие</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-border">
                            {restaurants.map((restaurant) => (
                                <tr
                                    key={restaurant.id}
                                    className="transition hover:bg-background/60"
                                >
                                    <td className="whitespace-nowrap px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-background">
                                                <Image
                                                    src={restaurant.image}
                                                    alt={restaurant.name}
                                                    fill
                                                    className="object-cover"
                                                    sizes="48px"
                                                />
                                            </div>

                                            <div>
                                                <p className="font-medium text-text">
                                                    {restaurant.name}
                                                </p>

                                                <p className="mt-1 text-xs text-muted">
                                                    {restaurant.location}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="whitespace-nowrap px-5 py-4 text-sm text-muted">
                                        {restaurant.cuisine}
                                    </td>

                                    <td className="whitespace-nowrap px-5 py-4">
                                        <div className="flex items-center gap-1 text-sm font-medium text-text">
                                            <FaStar size={13} className="text-accent" />
                                            {restaurant.rating}
                                        </div>
                                    </td>

                                    <td className="whitespace-nowrap px-5 py-4 text-sm text-muted">
                                        {restaurant.deliveryTime}
                                    </td>

                                    <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-text">
                                        {restaurant.deliveryFee.toLocaleString('ru-RU', {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        })}{' '}
                                        ₽
                                    </td>

                                    <td className="whitespace-nowrap px-5 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-medium ${
                                                restaurant.isOpen
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-gray-100 text-gray-600'
                                            }`}
                                        >
                                            {restaurant.isOpen ? 'Открыто' : 'Закрыто'}
                                        </span>
                                    </td>

                                    <td className="whitespace-nowrap px-5 py-4 text-right">
                                        <DeleteRestaurantButton
                                            restaurantId={restaurant.id}
                                            restaurantName={restaurant.name}
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:hidden">
                {restaurants.map((restaurant) => (
                    <div
                        key={restaurant.id}
                        className="rounded-xl border border-border bg-card p-4"
                    >
                        <div className="flex gap-4">
                            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-background">
                                <Image
                                    src={restaurant.image}
                                    alt={restaurant.name}
                                    fill
                                    className="object-cover"
                                    sizes="80px"
                                />
                            </div>

                            <div className="min-w-0 flex-1">
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <h2 className="font-semibold text-text">
                                            {restaurant.name}
                                        </h2>

                                        <p className="mt-1 text-sm text-muted">
                                            {restaurant.cuisine}
                                        </p>
                                    </div>

                                    <span
                                        className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
                                            restaurant.isOpen
                                                ? 'bg-green-100 text-green-700'
                                                : 'bg-gray-100 text-gray-600'
                                        }`}
                                    >
                                        {restaurant.isOpen ? 'Открыто' : 'Закрыто'}
                                    </span>
                                </div>

                                <div className="mt-3 flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-4 text-xs text-muted">
                                    <span className="flex items-center gap-1">
                                        <FaStar size={12} className="text-accent" />
                                        {restaurant.rating}
                                    </span>

                                    <span>{restaurant.deliveryTime}</span>

                                    <span>Доставка: {restaurant.deliveryFee.toFixed(2)} ₽</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                            <p className="text-xs text-muted">{restaurant.location}</p>

                            <DeleteRestaurantButton
                                restaurantId={restaurant.id}
                                restaurantName={restaurant.name}
                            />
                        </div>
                    </div>
                ))}
            </div>
            <PaginationComponent
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                linkUrl={'/admin/restaurants'}
            />
        </>
    );
}
