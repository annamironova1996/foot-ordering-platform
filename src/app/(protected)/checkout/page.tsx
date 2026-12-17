import { CheckoutComponents } from '@/components/common/checkout-components';
import { getUserAddress } from '@/server-actions/checkout/get-user-address';

export default async function CheckoutPage() {
    const result = await getUserAddress();

    return (
        <CheckoutComponents address={result.success ? result.address : null} email={result.email} />
    );
}
