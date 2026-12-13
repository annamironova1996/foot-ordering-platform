import { LoginModal } from '../modals/login-modal';
import { RegisterModal } from '../modals/register-modal';
import { Footer } from './footer';
import { Header } from './header';
import { cn } from 'cn';

export function Container({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <>
            <Header />
            <main className={cn(`mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8`, className)}>
                {children}
            </main>
            <Footer />
            <RegisterModal />
            <LoginModal />
        </>
    );
}
