import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export function PaginationSkeleton() {
    return (
        <div className="flex items-center justify-center  px-5 py-4">
            <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border">
                    <FiChevronLeft className="text-gray-100" size={18} />
                </div>

                {Array.from({ length: 4 }).map((_, index) => (
                    <div
                        key={index}
                        className="h-9 w-9 rounded-lg border border-border bg-gray-100"
                    />
                ))}

                <div className="h-9 w-9 rounded-lg bg-gray-100" />

                <div className="h-9 w-9 rounded-lg border border-border bg-gray-100" />

                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border">
                    <FiChevronRight className="text-gray-100" size={18} />
                </div>
            </div>
        </div>
    );
}
