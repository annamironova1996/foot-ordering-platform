export function DashboardStatsSkeleton() {
    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
                <div
                    key={index}
                    className="rounded-xl border border-border bg-white p-5 animate-pulse"
                >
                    <div className="h-11 w-11 rounded-lg bg-gray-100" />

                    <div className="mt-5 space-y-2">
                        <div className="h-4 w-36 rounded bg-gray-100" />

                        <div className="h-7 w-20 rounded bg-gray-100" />
                    </div>
                </div>
            ))}
        </div>
    );
}
