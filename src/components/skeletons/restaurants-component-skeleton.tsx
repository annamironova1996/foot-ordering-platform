import { PAGE_SIZE_ADMIN } from '@/constants/pagination';
import { PaginationSkeleton } from './pagination-skeleton';

export function RestaurantsComponentSkeleton() {
    return (
        <div className="space-y-5 animate-pulse">
            <div className="hidden overflow-hidden rounded-xl border border-border bg-white lg:block">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-border bg-gray-100">
                                {[
                                    'Ресторан',
                                    'Кухня',
                                    'Рейтинг',
                                    'Доставка',
                                    'Стоимость',
                                    'Статус',
                                    'Действие',
                                ].map((item) => (
                                    <th key={item} className="px-5 py-4">
                                        <div className="h-3 w-16 rounded bg-gray-200" />
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-border">
                            {Array.from({ length: PAGE_SIZE_ADMIN }).map((_, index) => (
                                <tr key={index}>
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-12 w-12 shrink-0 rounded-lg bg-gray-200" />

                                            <div className="space-y-2">
                                                <div className="h-4 w-28 rounded bg-gray-200" />
                                                <div className="h-3 w-36 rounded bg-gray-100" />
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="h-4 w-24 rounded bg-gray-200" />
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="h-4 w-10 rounded bg-gray-200" />
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="h-4 w-20 rounded bg-gray-200" />
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="h-4 w-16 rounded bg-gray-200" />
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="h-6 w-20 rounded-full bg-gray-200" />
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="ml-auto h-8 w-8 rounded-lg bg-gray-200" />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:hidden">
                {Array.from({ length: 1 }).map((_, index) => (
                    <div key={index} className="rounded-xl border border-border bg-white p-4">
                        <div className="flex gap-4">
                            <div className="h-20 w-20 shrink-0 rounded-lg bg-gray-200" />

                            <div className="min-w-0 flex-1">
                                <div className="flex items-start justify-between gap-3">
                                    <div className="space-y-2">
                                        <div className="h-4 w-28 rounded bg-gray-200" />
                                        <div className="h-3 w-24 rounded bg-gray-100" />
                                    </div>

                                    <div className="h-6 w-16 shrink-0 rounded-full bg-gray-200" />
                                </div>

                                <div className="mt-4 flex flex-wrap items-center gap-4">
                                    <div className="h-3 w-8 rounded bg-gray-200" />
                                    <div className="h-3 w-16 rounded bg-gray-200" />
                                    <div className="h-3 w-24 rounded bg-gray-200" />
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4">
                            <div className="h-3 w-36 max-w-full rounded bg-gray-100" />
                            <div className="h-8 w-8 shrink-0 rounded-lg bg-gray-200" />
                        </div>
                    </div>
                ))}
            </div>

            <PaginationSkeleton />
        </div>
    );
}
