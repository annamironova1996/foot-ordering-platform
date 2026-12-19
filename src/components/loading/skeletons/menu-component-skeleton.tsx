import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const skeletonItems = Array.from({ length: 10 });

export function MenuComponentSkeleton() {
    return (
        <div className="animate-pulse">
            <div className="mt-7 overflow-hidden rounded-xl border border-border bg-white">
                <div className="flex items-center justify-between border-b border-border px-5 py-4">
                    <div className="h-5 w-28 rounded bg-gray-100" />
                </div>

                <div className="hidden overflow-x-auto md:block">
                    <table className="w-full min-w-max text-sm">
                        <thead>
                            <tr className="border-b border-border bg-gray-100/50">
                                {[
                                    'Блюдо',
                                    'Ресторан',
                                    'Категория',
                                    'Цена',
                                    'Наличие',
                                    'Действия',
                                ].map((item) => (
                                    <th key={item} className="px-5 py-3">
                                        <div className="h-4 w-20 rounded bg-gray-100" />
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody>
                            {skeletonItems.map((_, index) => (
                                <tr key={index} className="border-b border-border last:border-0">
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-12 w-12 shrink-0 rounded-lg bg-gray-100" />
                                            <div className="h-4 w-36 rounded bg-gray-100" />
                                        </div>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="h-4 w-28 rounded bg-gray-100" />
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="h-4 w-24 rounded bg-gray-100" />
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="h-4 w-16 rounded bg-gray-100" />
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="h-4 w-24 rounded bg-gray-100" />
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="ml-auto h-9 w-9 rounded-lg bg-gray-100" />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="divide-y divide-border md:hidden">
                    {skeletonItems.slice(0, 5).map((_, index) => (
                        <div key={index} className="p-4">
                            <div className="flex items-start gap-3">
                                <div className="h-16 w-16 shrink-0 rounded-lg bg-gray-100" />

                                <div className="min-w-0 flex-1 space-y-2">
                                    <div className="h-4 w-3/4 rounded bg-gray-100" />
                                    <div className="h-3 w-1/2 rounded bg-gray-100" />
                                    <div className="h-3 w-1/3 rounded bg-gray-100" />

                                    <div className="flex items-center gap-3 pt-1">
                                        <div className="h-4 w-16 rounded bg-gray-100" />
                                        <div className="h-4 w-24 rounded bg-gray-100" />
                                    </div>
                                </div>
                            </div>

                            <div className="mt-3 h-9 w-28 rounded-lg bg-gray-100" />
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex items-center justify-between border-t border-border px-5 py-4">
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

                    <div className="h-4 w-5 rounded bg-gray-100" />

                    <div className="h-9 w-9 rounded-lg border border-border bg-gray-100" />

                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border">
                        <FiChevronRight className="text-gray-100" size={18} />
                    </div>
                </div>
            </div>
        </div>
    );
}
