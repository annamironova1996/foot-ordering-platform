'use client';

import { useAuthModal } from '@/store/auth-modal-store';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

export function LoginRedirectHandler() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const { openLogin } = useAuthModal();

    useEffect(() => {
        if (searchParams.get('login') === 'true') {
            openLogin();

            router.replace(pathname);
        }
    }, [searchParams, router, openLogin, pathname]);

    return null;
}
