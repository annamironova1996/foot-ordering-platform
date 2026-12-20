import Link from 'next/link';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

type PaginationComponentProps = {
    currentPage: number;
    totalPages: number;
    linkUrl: string;
    category?: string;
};

export function PaginationComponent({
    currentPage,
    totalPages,
    linkUrl,
    category,
}: PaginationComponentProps) {
    if (totalPages <= 1) return null;

    const getHref = (page: number) => {
        const params = new URLSearchParams();

        if (category) {
            params.set('category', category);
        }

        params.set('page', String(page));

        return `${linkUrl}?${params.toString()}`;
    };

    const getPages = () => {
        if (totalPages <= 5) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }

        if (currentPage <= 3) {
            return [1, 2, 3, 4, '...', totalPages] as const;
        }

        if (currentPage >= totalPages - 2) {
            return [1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages] as const;
        }

        return [
            1,
            '...',
            currentPage - 1,
            currentPage,
            currentPage + 1,
            '...',
            totalPages,
        ] as const;
    };

    const pages = getPages();

    return (
        <div className="flex items-center justify-center px-5 py-4">
            <div className="flex items-center gap-2">
                {currentPage > 1 ? (
                    <Link
                        href={getHref(currentPage - 1)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-text transition hover:bg-background"
                        aria-label="Предыдущая страница"
                    >
                        <FiChevronLeft size={18} />
                    </Link>
                ) : (
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-muted opacity-50">
                        <FiChevronLeft size={18} />
                    </span>
                )}

                {pages.map((page, index) =>
                    page === '...' ? (
                        <span
                            key={`dots-${index}`}
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-sm text-muted"
                        >
                            ...
                        </span>
                    ) : (
                        <Link
                            key={page}
                            href={getHref(page)}
                            className={`flex h-9 w-9 items-center justify-center rounded-lg border text-sm transition ${
                                currentPage === page
                                    ? 'border-primary bg-primary text-white'
                                    : 'border-border bg-white text-text hover:bg-background'
                            }`}
                            aria-current={currentPage === page ? 'page' : undefined}
                        >
                            {page}
                        </Link>
                    )
                )}

                {currentPage < totalPages ? (
                    <Link
                        href={getHref(currentPage + 1)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-text transition hover:bg-background"
                        aria-label="Следующая страница"
                    >
                        <FiChevronRight size={18} />
                    </Link>
                ) : (
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-muted opacity-50">
                        <FiChevronRight size={18} />
                    </span>
                )}
            </div>
        </div>
    );
}
