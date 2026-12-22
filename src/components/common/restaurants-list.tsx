import { RestaurantCard } from '@/components/common/restaraunt-card';
import { getPublicRestaurants } from '@/server-actions/restaurants/get-public-restaurants';
import { PaginationComponent } from './pagination-component';

type RestaurantsListProps = {
    currentPage: number;
};
export async function RestaurantsList({ currentPage }: RestaurantsListProps) {
    const { restaurants, pagination } = await getPublicRestaurants(currentPage, 'shop');

    return (
        <>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {restaurants.map((restaraunt) => (
                    <RestaurantCard
                        key={restaraunt.id}
                        id={restaraunt.id}
                        slug={restaraunt.slug}
                        name={restaraunt.name}
                        image={restaraunt.image}
                        cuisine={restaraunt.cuisine}
                        rating={restaraunt.rating}
                        deliveryTime={restaraunt.deliveryTime}
                        deliveryFee={restaraunt.deliveryFee}
                        location={restaraunt.location}
                        isOpen={restaraunt.isOpen}
                    />
                ))}
            </div>
            <PaginationComponent currentPage={pagination.currentPage} totalPages={pagination.totalPages} linkUrl={'/restaurants'} />
        </>
    );
}
