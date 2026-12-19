import { OrderDetails } from '@/components/admin/order-details';
import { OrderDetailsSkeleton } from '@/components/loading/skeletons/order-details-skeleton';
import { Suspense } from 'react';

type OrderPageProps = {
    params: Promise<{ orderNumber: string }>;
};

export default async function OrderPages({ params }: OrderPageProps) {
    const { orderNumber } = await params;

    return (
        <Suspense fallback={<OrderDetailsSkeleton />}>
            <OrderDetails orderNumber={orderNumber} />
        </Suspense>
    );
}
