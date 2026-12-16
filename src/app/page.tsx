import { MainBanner } from '@/components/common/main-banner';
import { FoodCategories } from '@/components/common/food-categories';
import { Container } from '@/components/layouts/container';
import { TopDishes } from '@/components/common/top-dishes';
import { LoginRedirectHandler } from '@/components/auth/login-redirect-handler';

export const dynamic = 'force-dynamic';

export default function Home() {
    return (
        <Container className="md:mt-8">
            <MainBanner />
            <FoodCategories />
            <TopDishes />
            <LoginRedirectHandler />
        </Container>
    );
}
