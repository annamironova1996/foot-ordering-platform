'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FiSearch } from 'react-icons/fi';

export function InputSearch() {
    const router = useRouter();
    const [query, setQuery] = useState('');

    useEffect(() => {
        const search = query.trim();

        if (!search) return;

        const timeout = setTimeout(() => {
            router.push(`/search?q=${encodeURIComponent(search)}`);
        }, 1000);

        return () => clearTimeout(timeout);
    }, [query, router]);
    return (
        <>
            <FiSearch className="text-muted" size={16} />
            <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="text"
                placeholder="Поиск..."
                className="w-36 bg-transparent py-2 text-sm outline-none placeholder:text-muted"
            />
        </>
    );
}
